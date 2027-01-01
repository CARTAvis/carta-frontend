import {CARTA} from "carta-protobuf";

import {TileCoordinate} from "models";

const ICD_VERSION = 100;
const HEADER_LENGTH = 8;
/** So many frames of an animation the backend sends ahead of the answers. */
const ANIMATION_WINDOW = 3;

/** Returns numbers from 0 to 1 that are the same for the same seed. */
export function randomNumbers(seed: number): () => number {
    let state = seed;
    return () => {
        state = (state + 0x6d2b79f5) | 0;
        let value = Math.imul(state ^ (state >>> 15), 1 | state);
        value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value;
        return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
    };
}

/** Every value that the backend sends is a number that stands for a text. The text says what the value was calculated from. */
export class SimulatedValues {
    private readonly numbers = new Map<string, number>();
    private readonly texts: string[] = ["nothing"];

    numberOf(text: string): number {
        let number = this.numbers.get(text);
        if (number === undefined) {
            number = this.texts.length;
            this.texts.push(text);
            this.numbers.set(text, number);
        }
        return number;
    }

    textOf(number: number | null | undefined): string | undefined {
        return number == null ? undefined : (this.texts[number] ?? `unknown ${number}`);
    }
}

export interface SimulatedShape {
    width: number;
    height: number;
    depth: number;
    stokes: number;
    times: number;
}

export interface SimulationSettings {
    random: () => number;
    values: SimulatedValues;
    shape: SimulatedShape;
    /** How much longer each message takes, in ms */
    extraLatency?: number;
    /** How often a job fails, from 0 to 1 */
    failureRate: number;
    /** The coordinates of each file as the backend sends them. Without it, the images have none. */
    frameSetOf?: (file: string) => string;
    /** The version of the file on the disk. It changes when another program writes the file. */
    fileVersion: number;
}

interface Plane {
    channel: number;
    stokes: number;
}

interface TileGroup {
    frameId: number;
    requestId: number;
    plane: Plane;
    tiles: number[];
    quality: number;
    isStep: boolean;
}

interface LiveJob {
    requestId: number;
    message: CARTA.RegionAnalysis;
    isDone: boolean;
}

interface MapView {
    /** The last request with a view */
    requestId: number;
    channels: number[];
    tiles: number[];
    owed: Map<number, {tile: number; requestId: number; quality: number}[]>;
}

interface Contours {
    levels: number[];
    /** How many parts have been sent of the plane, of all levels together */
    sentCount: number;
    /** In how many parts each level comes */
    partCount: number;
}

interface OpenFile {
    fileId: number;
    name: string;
    /** What the backend knows about the version of the file. The user hears only once that it has changed. */
    disk: {openedVersion: number; knowsChange: boolean};
    plane: Plane;
    /** The version that the shown plane was read from. It stays in the memory, and is not read again. */
    planeVersion: number;
    place: number;
    masks: string;
    /** Changes whenever the frames of the image lose their tiles */
    view: number;
    groups: TileGroup[];
    hasHistogram: boolean;
    map?: MapView;
    live: Map<number, LiveJob>;
    contours?: Contours;
}

interface FramePart {
    fileId: number;
    plane: Plane;
    tileCount: number;
    shouldHaveHistogram: boolean;
    view: number;
    failure?: CARTA.Outcome.$Properties;
}

interface OpenFrame {
    id: number;
    requestId: number;
    isStep: boolean;
    parts: FramePart[];
}

interface Animation {
    requestId: number;
    fileId: number;
    channels: number[];
    stokes: number;
    next: number;
    view?: {tiles: number[]; quality: number};
    unconfirmed: number[];
    /** The channels of the matched images, for each of `channels` */
    matched: Map<number, number[]>;
    matchedViews: Map<number, {tiles: number[]; quality: number}>;
    /** The step that the lines belong to, also after its end */
    frameId: number;
}

/**
 * One session of a backend. It keeps the rules of the real one about frames, tiles and live analyses, but its pixels are only numbers.
 * `work` does one piece of what is still to do, chosen at random, so results come in any order that the real one can have too.
 */
class SimulatedSession {
    private readonly files = new Map<number, OpenFile>();
    private frames: OpenFrame[] = [];
    private animation: Animation | undefined;
    private readonly singleJobs: {requestId: number; fileId: number; send: () => void}[] = [];
    private frameCount = 0;

    constructor(
        private readonly settings: SimulationSettings,
        private readonly send: (type: CARTA.EventType, requestId: number, message: {finish: () => Uint8Array}) => void
    ) {}

    receive(type: CARTA.EventType, requestId: number, payload: Uint8Array) {
        const types = CARTA.EventType;
        switch (type) {
            case types.REGISTER_VIEWER:
                this.send(types.REGISTER_VIEWER_ACK, requestId, CARTA.RegisterViewerAck.encode({success: true, sessionId: 1}));
                break;
            case types.OPEN_FILE:
                this.openFile(requestId, CARTA.OpenFile.decode(payload));
                break;
            case types.CLOSE_FILE: {
                const {fileId} = CARTA.CloseFile.decode(payload);
                (fileId === -1 ? Array.from(this.files.keys()) : [fileId]).forEach(id => this.closeFile(id));
                break;
            }
            case types.SET_IMAGE_VIEW:
                this.setImageView(requestId, CARTA.SetImageView.decode(payload));
                break;
            case types.SET_CHANNEL_MAP_VIEW:
                this.setMapView(requestId, CARTA.SetChannelMapView.decode(payload));
                break;
            case types.SET_IMAGE_MASK: {
                const {fileId, ranges} = CARTA.SetImageMask.decode(payload);
                this.setPixels(fileId, {masks: ranges.map(range => `${range.stokes?.index}:${range.min}`).join()});
                this.send(types.SET_IMAGE_MASK_ACK, requestId, CARTA.SetImageMaskAck.encode({outcome: this.outcomeFor(fileId)}));
                this.showHistogramAgain(fileId, requestId);
                break;
            }
            case types.SET_AXIS_POSITIONS: {
                const {fileId, positions} = CARTA.SetAxisPositions.decode(payload);
                this.setPixels(fileId, positions.length ? {place: positions[0].index ?? 0} : {});
                this.send(types.SET_AXIS_POSITIONS_ACK, requestId, CARTA.SetAxisPositionsAck.encode({outcome: this.outcomeFor(fileId), beamTable: this.beamsOf(this.files.get(fileId))}));
                this.showHistogramAgain(fileId, requestId);
                break;
            }
            case types.SET_CONTOUR_PARAMETERS: {
                const {fileId, levels} = CARTA.SetContourParameters.decode(payload);
                const file = this.files.get(fileId);
                if (file) {
                    file.contours = levels.length ? {levels, sentCount: 0, partCount: this.partCount()} : undefined;
                } else {
                    this.refuse(requestId, "contours");
                }
                break;
            }
            case types.START_ANIMATION:
                this.startAnimation(requestId, CARTA.StartAnimation.decode(payload));
                break;
            case types.STOP_ANIMATION:
                this.stopAnimation();
                break;
            case types.FRAME_RECEIVED: {
                const {frameId} = CARTA.FrameReceived.decode(payload);
                if (this.animation?.unconfirmed.includes(frameId)) {
                    this.animation.unconfirmed = this.animation.unconfirmed.filter(id => id > frameId);
                }
                break;
            }
            case types.REGION_ANALYSIS:
                this.analyse(requestId, CARTA.RegionAnalysis.decode(payload));
                break;
            case types.CANCEL_REQUEST: {
                const cancelled = CARTA.CancelRequest.decode(payload).requestId;
                this.files.forEach(({live}) => live.forEach((job, id) => job.requestId === cancelled && live.delete(id)));
                const index = this.singleJobs.findIndex(job => job.requestId === cancelled);
                if (index >= 0) {
                    this.singleJobs.splice(index, 1);
                }
                break;
            }
            default:
                throw new Error(`The simulated backend does not know ${CARTA.EventType[type]}`);
        }
        this.updateFrames();
    }

    /** The versions of an open file that its tiles and its other results can be of */
    versionsOf(fileId: number): {opened: number; shown: number} {
        const file = this.files.get(fileId);
        return {opened: file?.disk.openedVersion ?? NaN, shown: file?.planeVersion ?? NaN};
    }

    /** Reads the file, and returns the version that it has now. */
    private read({fileId, disk}: OpenFile): number {
        const {fileVersion} = this.settings;
        if (fileVersion !== disk.openedVersion && !disk.knowsChange) {
            disk.knowsChange = true;
            const message = {severity: CARTA.ErrorSeverity.WARNING, tags: ["image", "file_changed"], message: "Another program has changed this file", data: String(fileId)};
            this.send(CARTA.EventType.ERROR_DATA, 0, CARTA.ErrorData.encode(message));
        }
        return fileVersion;
    }

    /** Whether something is still to do, not counting an animation, which has no end */
    get isBusy(): boolean {
        return this.jobs().length > 0 || this.frames.length > 0;
    }

    /** Does one of the things that are to do. */
    work() {
        const jobs = this.jobs();
        const step = this.animationStep();
        if (step) {
            jobs.push(step);
        }
        if (jobs.length) {
            jobs[Math.floor(this.settings.random() * jobs.length)]();
            this.updateFrames();
        }
    }

    private jobs(): (() => void)[] {
        const jobs: (() => void)[] = [];
        for (const file of this.files.values()) {
            file.groups.forEach(group => jobs.push(() => this.sendTile(file, group)));
            if (!file.hasHistogram && this.partsOf(file).some(({shouldHaveHistogram}) => shouldHaveHistogram)) {
                jobs.push(() => this.makeHistogram(file));
            }
            const channel = file.map?.channels.find(shown => file.map?.owed.has(shown));
            if (channel !== undefined && !this.animation) {
                jobs.push(() => this.sendMapChannel(file, channel));
            }
            file.live.forEach(job => !job.isDone && jobs.push(() => this.sendAnalysis(file, job)));
            const {contours} = file;
            if (contours && contours.sentCount < contours.levels.length * contours.partCount) {
                jobs.push(() => this.sendContours(file, contours));
            }
        }
        this.singleJobs.forEach(job =>
            jobs.push(() => {
                this.singleJobs.splice(this.singleJobs.indexOf(job), 1);
                job.send();
            })
        );
        return jobs;
    }

    private get isFailing(): boolean {
        return this.settings.random() < this.settings.failureRate;
    }

    private textOf(file: OpenFile, {channel, stokes}: Plane, what: string): string {
        const {name, masks, place, plane} = file;
        const version = channel === plane.channel && stokes === plane.stokes ? file.planeVersion : this.read(file);
        return `${what} in ${name} of version ${version}, mask ${masks || "none"}, time ${place}, Stokes ${stokes}, channel ${channel}`;
    }

    private valueOf(file: OpenFile, plane: Plane, what: string): number {
        return this.settings.values.numberOf(this.textOf(file, plane, what));
    }

    private planeMessage(fileId: number, {channel, stokes}: Plane): CARTA.ImagePlane.$Properties {
        return {fileId, channel, stokes: {index: stokes}};
    }

    private outcomeFor(fileId: number): CARTA.Outcome.$Properties {
        return this.files.has(fileId) ? {} : {code: CARTA.ErrorCode.ERROR_NOT_FOUND, message: "The image is not open"};
    }

    private beamsOf(file: OpenFile | undefined): CARTA.Beam.$Properties[] {
        return [{channel: -1, stokes: -1, majorAxis: 1 + (file?.place ?? 0), minorAxis: 1, pa: 0}];
    }

    private histogramOf(value: number): CARTA.LargeHistogram.$Properties {
        return {binWidth: 1, firstBinCenter: value, bins: [1, 2], statistics: {validPixelCount: 1, sum: value, squares: value * value, min: value, max: value}, median: value, q1: value - 0.5};
    }

    /** What the real backend answers about an image that is not open */
    private refuse(requestId: number, tag: string) {
        this.send(CARTA.EventType.ERROR_DATA, requestId, CARTA.ErrorData.encode({severity: CARTA.ErrorSeverity.ERROR, tags: [tag], message: "The image is not open"}));
    }

    private closeFile(fileId: number) {
        this.files.delete(fileId);
        this.frames.forEach(frame => (frame.parts = frame.parts.filter(part => part.fileId !== fileId)));
        this.frames = this.frames.filter(({parts}) => parts.length);
        this.singleJobs.filter(job => job.fileId === fileId).forEach(job => this.singleJobs.splice(this.singleJobs.indexOf(job), 1));
        if (this.animation?.fileId === fileId) {
            this.stopAnimation();
        }
        this.animation?.matched.delete(fileId);
    }

    private openFile(requestId: number, {fileId, file, axes}: CARTA.OpenFile) {
        const {shape, fileVersion} = this.settings;
        const place = axes?.positions?.[0]?.index ?? 0;
        const disk = {openedVersion: fileVersion, knowsChange: false};
        const opened: OpenFile = {fileId, name: file, disk, plane: {channel: 0, stokes: 0}, planeVersion: fileVersion, place, masks: "", view: 0, groups: [], hasHistogram: false, live: new Map()};
        this.files.set(fileId, opened);
        const kinds = CARTA.AxisKind;
        const {width, height, depth, stokes, times} = shape;
        const axisOf = (kind: CARTA.AxisKind, type: string, unit: string, length: number) => ({kind, type, unit, length, referencePixel: 0, referenceValue: 1, increment: 1});
        const message: CARTA.OpenFileAck.$Properties = {
            success: true,
            fileId,
            fileInfo: {name: file, size: 1000, date: fileVersion, type: CARTA.FileType.FITS},
            fileInfoExtended: {
                dimensions: 5,
                astFrameSet: this.settings.frameSetOf?.(file),
                width,
                height,
                depth,
                stokes,
                axesNumbers: {spatialX: 1, spatialY: 2, spectral: 3, stokes: 4, depth: 3},
                description: {
                    axes: [
                        axisOf(kinds.AXIS_LONGITUDE, "RA---SIN", "deg", width),
                        axisOf(kinds.AXIS_LATITUDE, "DEC--SIN", "deg", height),
                        axisOf(kinds.AXIS_SPECTRAL, "FREQ", "Hz", depth),
                        axisOf(kinds.AXIS_STOKES, "STOKES", "", stokes),
                        axisOf(kinds.AXIS_TIME, "TIME", "s", times)
                    ],
                    unit: "Jy/beam",
                    stokesTypes: [CARTA.PolarizationType.I, CARTA.PolarizationType.Q].slice(0, stokes),
                    selectedAxes: {x: 0, y: 1, channel: 2, stokes: 3, positions: [{axis: 4, index: place}]}
                }
            },
            beamTable: this.beamsOf(opened),
            outcome: {}
        };
        this.send(CARTA.EventType.OPEN_FILE_ACK, requestId, CARTA.OpenFileAck.encode(message));
    }

    private setImageView(requestId: number, {fileId, newPlane, newTiles, visibleTiles, compression}: CARTA.SetImageView) {
        const file = this.files.get(fileId);
        if (!file) {
            this.refuse(requestId, "channels");
            return;
        }
        const quality = compression?.quality ?? 0;
        if (this.animation?.fileId === fileId) {
            this.animation.view = {tiles: visibleTiles, quality};
            return;
        }
        if (this.animation?.matched.has(fileId)) {
            this.animation.matchedViews.set(fileId, {tiles: visibleTiles, quality});
            return;
        }
        if (newPlane) {
            this.show(file, {channel: newPlane.channel ?? 0, stokes: newPlane.stokes?.index ?? 0});
        } else {
            file.groups.forEach(group => {
                this.giveToMap(file, {...group, tiles: group.tiles.filter(tile => !visibleTiles.includes(tile))});
                group.tiles = group.tiles.filter(tile => visibleTiles.includes(tile));
            });
            file.groups = file.groups.filter(({tiles}) => tiles.length);
        }
        // The end of the earlier frames comes before the start of this one.
        this.updateFrames();
        if (newPlane || newTiles.length) {
            this.startFrame(requestId, file, newTiles, quality, !!newPlane);
        }
    }

    /** The image does not send these tiles any more. The map sends those that it shows. */
    private giveToMap({map, plane: {stokes}}: OpenFile, {plane, tiles, quality, isStep}: TileGroup) {
        if (!isStep && map?.channels.includes(plane.channel) && plane.stokes === stokes) {
            const taken = tiles.filter(tile => map.tiles.includes(tile)).map(tile => ({tile, requestId: map.requestId, quality}));
            const others = (map.owed.get(plane.channel) ?? []).filter(({tile}) => !taken.some(other => other.tile === tile));
            if (others.length + taken.length) {
                map.owed.set(plane.channel, [...others, ...taken]);
            }
        }
    }

    /** Goes to a plane, also to the same one again. */
    private show(file: OpenFile, plane: Plane) {
        const hasMoved = plane.channel !== file.plane.channel || plane.stokes !== file.plane.stokes;
        const isOtherStokes = plane.stokes !== file.plane.stokes;
        file.view++;
        file.groups.forEach(group => this.giveToMap(file, group));
        file.groups = [];
        file.plane = plane;
        if (hasMoved) {
            file.planeVersion = this.read(file);
            file.hasHistogram = false;
            file.live.forEach(job => (job.isDone = false));
            this.restartContours(file);
        }
        if (isOtherStokes) {
            file.map?.owed.clear();
        }
    }

    private startFrame(requestId: number, file: OpenFile, tiles: number[], quality: number, shouldHaveHistogram: boolean): number {
        return this.startFrameOf(requestId, [{file, tiles, quality, shouldHaveHistogram}], false);
    }

    private startFrameOf(requestId: number, images: {file: OpenFile; tiles: number[]; quality: number; shouldHaveHistogram: boolean}[], isStep: boolean): number {
        const id = ++this.frameCount;
        const parts = images.map(({file, tiles, shouldHaveHistogram}) => ({fileId: file.fileId, plane: file.plane, tileCount: tiles.length, shouldHaveHistogram, view: file.view}));
        for (const {file, tiles, quality} of images) {
            if (tiles.length) {
                file.groups.push({frameId: id, requestId, plane: file.plane, tiles: [...tiles], quality, isStep});
            }
        }
        const frame: OpenFrame = {id, requestId, isStep, parts};
        this.sendSync(frame);
        this.frames.push(frame);
        return id;
    }

    private sendSync({id, requestId, parts}: Omit<OpenFrame, "isStep">, outcomeOf?: (part: FramePart) => CARTA.Outcome.$Properties) {
        const planes = parts.map(part => ({plane: this.planeMessage(part.fileId, part.plane), tileCount: part.tileCount, outcome: outcomeOf?.(part)}));
        this.send(CARTA.EventType.FRAME_SYNC, requestId, CARTA.FrameSync.encode({frameId: id, planes, isEnd: !!outcomeOf}));
    }

    /** The parts of open frames that still belong to what an image shows */
    private partsOf(file: OpenFile): FramePart[] {
        return this.frames.flatMap(({parts}) => parts).filter(part => part.fileId === file.fileId && part.view === file.view);
    }

    /** Sends the histograms that are ready, and the end of each frame that is complete or that has lost its tiles. */
    private updateFrames() {
        this.frames = this.frames.filter(frame => {
            const isDropped = (part: FramePart) => this.files.get(part.fileId)?.view !== part.view;
            for (const part of frame.parts) {
                const file = this.files.get(part.fileId);
                if (part.shouldHaveHistogram && file?.hasHistogram && !isDropped(part)) {
                    part.shouldHaveHistogram = false;
                    const histogram = this.histogramOf(this.valueOf(file, part.plane, "histogram"));
                    this.send(CARTA.EventType.PLANE_HISTOGRAM, frame.requestId, CARTA.PlaneHistogram.encode({frameId: frame.id, plane: this.planeMessage(part.fileId, part.plane), histogram}));
                }
            }
            const isComplete = (part: FramePart) => !part.shouldHaveHistogram && !this.files.get(part.fileId)?.groups.some(({frameId}) => frameId === frame.id);
            if (!frame.parts.every(part => isDropped(part) || isComplete(part))) {
                return true;
            }
            this.sendSync(frame, part => part.failure ?? (isDropped(part) ? {code: CARTA.ErrorCode.ERROR_CANCELLED, message: "dropped"} : {}));
            return false;
        });
    }

    private sendTiles(file: OpenFile, frameId: number, requestId: number, plane: Plane, tiles: number[], quality: number) {
        for (const code of tiles) {
            const {x, y, layer} = TileCoordinate.decode(code);
            const imageData = new Uint8Array(new Float32Array([this.valueOf(file, plane, `tile ${layer},${x},${y}`)]).buffer);
            const message = {frameId, plane: this.planeMessage(file.fileId, plane), compressionType: CARTA.CompressionType.ZFP, compressionQuality: quality, tiles: [{x, y, layer, width: 1, height: 1, imageData}]};
            this.send(CARTA.EventType.RASTER_TILE_DATA, requestId, CARTA.RasterTileData.encode(message));
        }
    }

    private sendTile(file: OpenFile, group: TileGroup) {
        const {frameId, requestId, plane, tiles, quality} = group;
        if (this.isFailing) {
            const part = this.frames.find(({id}) => id === frameId)?.parts.find(({fileId}) => fileId === file.fileId);
            if (part) {
                part.failure = {code: CARTA.ErrorCode.ERROR_OUT_OF_MEMORY, message: "Some tiles failed: no memory"};
            }
            tiles.length = 0;
        } else {
            this.sendTiles(file, frameId, requestId, plane, [tiles.shift()!], quality);
        }
        file.groups = file.groups.filter(other => other.tiles.length);
    }

    private makeHistogram(file: OpenFile) {
        if (!this.isFailing) {
            file.hasHistogram = true;
            return;
        }
        // The plane cannot be read.
        const failure = {code: CARTA.ErrorCode.ERROR_INTERNAL, message: "The disk failed"};
        this.partsOf(file).forEach(part => Object.assign(part, {failure, shouldHaveHistogram: false}));
        file.groups = [];
    }

    /** The image has other pixels from now on. The client has forgotten all tiles too. */
    private setPixels(fileId: number, pixels: Partial<Pick<OpenFile, "masks" | "place">>) {
        const file = this.files.get(fileId);
        if (file) {
            Object.assign(file, pixels, {planeVersion: this.read(file), view: file.view + 1, groups: [], hasHistogram: false});
            file.map?.owed.clear();
            file.live.forEach(job => (job.isDone = false));
            this.restartContours(file);
            this.updateFrames();
        }
    }

    /** The client asks only for tiles, so the histogram has a frame of its own. */
    private showHistogramAgain(fileId: number, requestId: number) {
        const file = this.files.get(fileId);
        if (file) {
            this.startFrame(requestId, file, [], 0, true);
        }
    }

    // ---------- Contours ----------

    private partCount(): number {
        return 1 + Math.floor(this.settings.random() * 3);
    }

    private restartContours({contours}: OpenFile) {
        if (contours) {
            Object.assign(contours, {sentCount: 0, partCount: this.partCount()});
        }
    }

    /** Sends the next part of one level. In an animation, the lines belong to the last step. */
    private sendContours(file: OpenFile, contours: Contours) {
        const {levels, partCount} = contours;
        const level = levels[Math.floor(contours.sentCount / partCount)];
        const part = contours.sentCount % partCount;
        const isStep = !!this.animation && (this.animation.fileId === file.fileId || this.animation.matched.has(file.fileId));
        const hasFailed = this.isFailing;
        const isLast = hasFailed || part === partCount - 1;
        contours.sentCount += hasFailed ? partCount - part : 1;
        const value = this.valueOf(file, file.plane, `contours ${level}`);
        const message: CARTA.ContourImageData.$Properties = {
            fileId: file.fileId,
            referenceFileId: file.fileId,
            channel: file.plane.channel,
            stokes: file.plane.stokes,
            contourSets: [
                {
                    level,
                    ...(hasFailed ? {} : {rawCoordinates: new Uint8Array(new Float32Array([value, part, value, part + 1]).buffer), rawStartIndices: new Uint8Array(4)}),
                    part: {
                        plane: this.planeMessage(file.fileId, file.plane),
                        part,
                        isLast,
                        frameId: isStep ? this.animation?.frameId : 0,
                        outcome: hasFailed ? {code: CARTA.ErrorCode.ERROR_INTERNAL, message: "The disk failed"} : {}
                    }
                }
            ],
            progress: isLast ? 1 : (part + 1) / partCount
        };
        this.send(CARTA.EventType.CONTOUR_IMAGE_DATA, isStep ? this.animation!.requestId : 0, CARTA.ContourImageData.encode(message));
    }

    // ---------- Channel map ----------

    private setMapView(requestId: number, {fileId, isShown, visibleChannels, visibleTiles, newChannels, newTiles, compression}: CARTA.SetChannelMapView) {
        const file = this.files.get(fileId);
        if (!file) {
            return;
        }
        if (!isShown) {
            file.map = undefined;
            return;
        }
        const channels = visibleChannels.filter(channel => channel >= 0);
        const owed: MapView["owed"] = file.map?.owed ?? new Map();
        for (const [channel, tiles] of owed) {
            const kept = tiles.filter(({tile}) => visibleTiles.includes(tile));
            if (channels.includes(channel) && kept.length) {
                owed.set(channel, kept);
            } else {
                owed.delete(channel);
            }
        }
        for (const channel of newChannels.filter(added => channels.includes(added))) {
            const isWaitedFor = (tile: number) => file.groups.some(({plane, tiles, isStep}) => !isStep && plane.channel === channel && plane.stokes === file.plane.stokes && tiles.includes(tile));
            const added = newTiles.filter(tile => visibleTiles.includes(tile) && !isWaitedFor(tile)).map(tile => ({tile, requestId, quality: compression?.quality ?? 0}));
            const others = (owed.get(channel) ?? []).filter(({tile}) => !added.some(other => other.tile === tile));
            if (others.length + added.length) {
                owed.set(channel, [...others, ...added]);
            }
        }
        file.map = {requestId, channels, tiles: visibleTiles, owed};
    }

    /** Sends all tiles of one channel, with a frame for each request that asked for some. */
    private sendMapChannel(file: OpenFile, channel: number) {
        const owed = file.map?.owed.get(channel) ?? [];
        file.map?.owed.delete(channel);
        const plane = {channel, stokes: file.plane.stokes};
        for (const requestId of new Set(owed.map(tile => tile.requestId))) {
            const tiles = owed.filter(tile => tile.requestId === requestId);
            const id = ++this.frameCount;
            const parts = [{fileId: file.fileId, plane, tileCount: tiles.length, shouldHaveHistogram: false, view: 0}];
            const hasFailed = this.isFailing;
            this.sendSync({id, requestId, parts});
            if (!hasFailed) {
                tiles.forEach(({tile, quality}) => this.sendTiles(file, id, requestId, plane, [tile], quality));
            }
            this.sendSync({id, requestId, parts}, () => (hasFailed ? {code: CARTA.ErrorCode.ERROR_INTERNAL, message: "The disk failed"} : {}));
        }
    }

    // ---------- Animation ----------

    private startAnimation(requestId: number, {fileId, firstFrame, startFrame, lastFrame, visibleTiles, compression, matchedFrames}: CARTA.StartAnimation) {
        this.stopAnimation();
        const first = firstFrame?.channel ?? 0;
        const channels = Array.from({length: (lastFrame?.channel ?? 0) - first + 1}, (_, index) => first + index);
        this.send(CARTA.EventType.START_ANIMATION_ACK, requestId, CARTA.StartAnimationAck.encode({success: true, animationId: requestId, outcome: {}}));
        this.animation = {
            requestId,
            fileId,
            channels,
            stokes: startFrame?.stokes ?? 0,
            next: channels.indexOf(startFrame?.channel ?? first),
            view: {tiles: visibleTiles, quality: compression?.quality ?? 0},
            unconfirmed: [],
            matched: new Map(Object.entries(matchedFrames).map(([id, {frameNumbers}]) => [Number(id), frameNumbers ?? []])),
            matchedViews: new Map(),
            frameId: 0
        };
    }

    private stopAnimation() {
        const steps = this.frames.filter(({isStep}) => isStep);
        this.frames = this.frames.filter(({isStep}) => !isStep);
        steps.forEach(step => this.sendSync(step, () => ({code: CARTA.ErrorCode.ERROR_CANCELLED, message: "stopped"})));
        this.files.forEach(file => (file.groups = file.groups.filter(({isStep}) => !isStep)));
        this.animation = undefined;
    }

    /** Returns the next step, if the last one is complete and the client is not too far behind. */
    private animationStep(): (() => void) | undefined {
        const {animation} = this;
        const file = animation && this.files.get(animation.fileId);
        const images = [file, ...Array.from(animation?.matched.keys() ?? [], id => this.files.get(id))].filter(image => !!image);
        // The next step waits for the lines of this one too.
        const isUnfinished = ({groups, contours}: OpenFile) => groups.length > 0 || (!!contours && contours.sentCount < contours.levels.length * contours.partCount);
        if (!animation || !file || this.frames.some(({isStep}) => isStep) || images.some(isUnfinished) || animation.unconfirmed.length > ANIMATION_WINDOW) {
            return undefined;
        }
        return () => {
            const {next, requestId, stokes} = animation;
            const parts = images.map(image => {
                const channels = image === file ? animation.channels : animation.matched.get(image.fileId);
                const channel = channels?.[next] ?? image.plane.channel;
                const hasMoved = channel !== image.plane.channel || (image === file && stokes !== image.plane.stokes);
                this.show(image, {channel, stokes: image === file ? stokes : image.plane.stokes});
                const view = image === file ? animation.view : animation.matchedViews.get(image.fileId);
                // A matched image that stays at its channel has its histogram.
                return {file: image, tiles: view?.tiles ?? [], quality: view?.quality ?? 0, shouldHaveHistogram: image === file || hasMoved};
            });
            this.updateFrames();
            animation.next = (next + 1) % animation.channels.length;
            animation.frameId = this.startFrameOf(requestId, parts, true);
            animation.unconfirmed.push(animation.frameId);
        };
    }

    // ---------- Analyses ----------

    private analyse(requestId: number, message: CARTA.RegionAnalysis) {
        const file = this.files.get(message.plane?.fileId ?? 0);
        if (!file) {
            this.send(CARTA.EventType.REGION_ANALYSIS_DATA, requestId, CARTA.RegionAnalysisData.encode({plane: message.plane, progress: 1, outcome: {code: CARTA.ErrorCode.ERROR_NOT_FOUND, message: "The image is not open"}}));
            return;
        }
        if (message.isLive) {
            // A newer request replaces the one with the same ID.
            file.live.set(message.analysisId, {requestId, message, isDone: false});
        } else {
            // The calculation keeps the pixels that it began with.
            const pixels = {...file};
            const plane = {channel: message.plane?.channel ?? 0, stokes: message.plane?.stokes?.index ?? 0};
            this.singleJobs.push({requestId, fileId: file.fileId, send: () => this.sendResult(pixels, requestId, message, plane)});
        }
    }

    private sendAnalysis(file: OpenFile, job: LiveJob) {
        job.isDone = true;
        const {message, requestId} = job;
        this.sendResult(file, requestId, message, {channel: file.plane.channel, stokes: message.isFollowingStokes ? file.plane.stokes : (message.plane?.stokes?.index ?? 0)});
    }

    private sendResult(file: OpenFile, requestId: number, {region, statistics, quantiles, histogram, point}: CARTA.RegionAnalysis, plane: Plane) {
        const shape = region?.controlPoints?.map(({x, y}) => `${x},${y}`).join(" ") ?? "all";
        const kind = statistics ? "statistics" : quantiles ? "quantiles" : histogram ? "histogram" : "point";
        const value = this.valueOf(file, plane, `${kind} (${shape})`);
        const [cursor] = region?.controlPoints ?? [];
        const result: CARTA.RegionAnalysisData.$Properties = this.isFailing
            ? {outcome: {code: CARTA.ErrorCode.ERROR_INTERNAL, message: "The disk failed"}}
            : {
                  outcome: {},
                  ...(statistics ? {statistics: {validPixelCount: 1, sum: value, squares: value * value, min: value, max: value}} : {}),
                  ...(quantiles ? {quantiles: {median: value, q1: value - 0.5, q3: value + 0.5}} : {}),
                  ...(histogram ? {histogram: this.histogramOf(value)} : {}),
                  ...(point ? {point: {x: cursor?.x, y: cursor?.y, value, profiles: []}} : {})
              };
        this.send(CARTA.EventType.REGION_ANALYSIS_DATA, requestId, CARTA.RegionAnalysisData.encode({plane: this.planeMessage(file.fileId, plane), progress: 1, ...result}));
    }
}

/** A server that a `WebSocket` can connect to. Its messages take different times, but they keep their order. */
export class SimulatedServer {
    private session: SimulatedSession | undefined;
    private socket: SimulatedSocket | undefined;
    private arrivals = [0, 0];
    /** What is on its way in each direction. A timer can fire too early by a part of a millisecond, so it takes the oldest. */
    private readonly onTheWay: (() => void)[][] = [[], []];
    private messageCount = 0;
    private timer: ReturnType<typeof setTimeout> | undefined;

    constructor(readonly settings: SimulationSettings) {}

    connect(socket: SimulatedSocket) {
        this.stop();
        this.messageCount = 0;
        this.socket = socket;
        this.session = new SimulatedSession(this.settings, (type, requestId, message) => {
            const payload = message.finish();
            const data = new Uint8Array(HEADER_LENGTH + payload.length);
            new Uint16Array(data.buffer, 0, 2).set([type, ICD_VERSION]);
            new Uint32Array(data.buffer, 4, 1).set([requestId]);
            data.set(payload, HEADER_LENGTH);
            this.deliver(1, socket, () => socket.onmessage?.({data: data.buffer} as MessageEvent));
        });
        this.work();
    }

    receive(socket: SimulatedSocket, data: Uint8Array) {
        const [type] = new Uint16Array(data.buffer, 0, 1);
        const [requestId] = new Uint32Array(data.buffer, 4, 1);
        this.deliver(0, socket, () => this.session?.receive(type, requestId, data.slice(HEADER_LENGTH)));
    }

    /** Whether nothing is on its way, and nothing is to do */
    get isQuiet(): boolean {
        return !this.messageCount && !this.session?.isBusy;
    }

    /** Another program writes the files. */
    changeFiles() {
        this.settings.fileVersion++;
    }

    versionsOf(fileId: number): {opened: number; shown: number} {
        return this.session?.versionsOf(fileId) ?? {opened: NaN, shown: NaN};
    }

    loseConnection() {
        const {socket} = this;
        this.stop();
        this.messageCount = 0;
        socket?.close();
        socket?.onclose?.({} as CloseEvent);
    }

    /** Ends the work, also for a socket that the client has closed itself. */
    stop() {
        clearTimeout(this.timer);
        this.socket = undefined;
        this.session = undefined;
    }

    private deliver(direction: 0 | 1, socket: SimulatedSocket, arrive: () => void) {
        this.messageCount++;
        this.arrivals[direction] = Math.max(this.arrivals[direction], performance.now() + Math.round(this.settings.random() ** 3 * 60) + (this.settings.extraLatency ?? 0));
        this.onTheWay[direction].push(() => {
            if (this.socket === socket) {
                this.messageCount--;
                arrive();
            }
        });
        setTimeout(() => this.onTheWay[direction].shift()?.(), this.arrivals[direction] - performance.now());
    }

    private work = () => {
        this.session?.work();
        this.timer = setTimeout(this.work, Math.round(this.settings.random() ** 2 * 25));
    };
}

/** Stands for the `WebSocket` of the browser. */
export class SimulatedSocket {
    static readonly OPEN = 1;
    static server: SimulatedServer;
    readyState = 0;
    onopen: (() => void) | null = null;
    onmessage: ((event: MessageEvent) => void) | null = null;
    onclose: ((event: CloseEvent) => void) | null = null;
    onerror: ((event: Event) => void) | null = null;

    constructor() {
        setTimeout(() => {
            this.readyState = SimulatedSocket.OPEN;
            SimulatedSocket.server.connect(this);
            this.onopen?.();
        }, 5);
    }

    send(data: Uint8Array | string) {
        if (typeof data !== "string") {
            SimulatedSocket.server.receive(this, data);
        }
    }

    close() {
        this.readyState = 3;
    }
}
