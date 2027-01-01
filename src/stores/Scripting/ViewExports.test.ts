import {observable, runInAction} from "mobx";

import {ConnectionStatus, ImageType} from "enums";
import {Deferred} from "services";
import {type AppStore} from "stores";

import {ViewExports} from "./ViewExports";

describe("the export of the view for scripts", () => {
    function createView() {
        const makeFrame = (fileId: number, settings: object = {}) =>
            observable(
                {
                    frameInfo: {fileId},
                    id: fileId,
                    numChannels: 5,
                    requiredChannel: 2,
                    requiredStokes: 0,
                    requestedChannel: 2,
                    get isPlaneDue(): boolean {
                        return this.requiredChannel !== this.requestedChannel;
                    },
                    get spectralGroup(): any[] {
                        return [this];
                    },
                    isAxisZoomable: false,
                    center: {x: 5, y: 5},
                    effectiveZoomLevel: {x: 2, y: 2},
                    // The margins for the labels take 100 pixels.
                    get renderWidth(): number {
                        return appStore.fullViewWidth - 100;
                    },
                    get renderHeight(): number {
                        return appStore.fullViewHeight - 100;
                    },
                    setChannel(channel: number) {
                        runInAction(() => (this.requiredChannel = channel));
                    },
                    setZoom(zoom: number) {
                        this.effectiveZoomLevel = {x: zoom, y: zoom};
                    },
                    setAxisZoom(x: number, y: number) {
                        this.effectiveZoomLevel = {x, y};
                    },
                    ...settings
                } as Record<string, any>,
                {},
                {deep: false, autoBind: true}
            );
        const drawn: {waits: Deferred<string[]>[]; seen: unknown[]; requested: unknown[]; failure?: Error} = {waits: [], seen: [], requested: []};
        const appStore = observable(
            {
                isExportingImage: false,
                imageRatio: 1,
                fullViewWidth: 500,
                fullViewHeight: 300,
                get pixelRatio(): number {
                    return 2 * this.imageRatio;
                },
                frames: [] as any[],
                activeImage: null as any,
                get activeFrame(): any {
                    return this.activeImage?.store;
                },
                get imageViewConfigStore() {
                    return {visibleFrames: [this.activeFrame]};
                },
                animatorStore: {isAnimationActive: false},
                backendService: {connectionStatus: ConnectionStatus.ACTIVE},
                isLoadingWorkspace: false,
                isImageAvailable: () => true,
                planeRequests: {sendNow: (frames: any[]) => drawn.requested.push(...frames.map(({id, requiredChannel}) => [id, requiredChannel]))},
                setIsExportingImage(isExporting: boolean) {
                    this.isExportingImage = isExporting;
                },
                setImageRatio(ratio: number) {
                    this.imageRatio = Math.min(ratio, 4);
                },
                setImageViewDimensions(width: number, height: number) {
                    Object.assign(this, {fullViewWidth: width, fullViewHeight: height});
                },
                setActiveImageById(type: ImageType, id: number) {
                    this.activeImage = {type, store: this.frames.find(frame => frame.id === id)};
                },
                waitForImageData(_timeoutMs: number, signal: AbortSignal) {
                    const wait = new Deferred<string[]>();
                    drawn.waits.push(wait);
                    signal.addEventListener("abort", () => wait.resolve([]));
                    return wait.promise;
                },
                getImageDataUrl(): string | null {
                    if (drawn.failure) {
                        throw drawn.failure;
                    }
                    drawn.seen.push(stateOf());
                    return "data:image/png;base64,AA==";
                }
            },
            {},
            {deep: false, autoBind: true}
        );
        const [first, second] = [makeFrame(0), makeFrame(1, {isAxisZoomable: true, effectiveZoomLevel: {x: 1, y: 3}})];
        runInAction(() => {
            appStore.frames = [first, second];
            appStore.activeImage = {type: ImageType.FRAME, store: first};
        });
        const stateOf = () => ({
            active: appStore.activeFrame.id,
            channels: [first.requiredChannel, second.requiredChannel],
            size: [appStore.fullViewWidth, appStore.fullViewHeight],
            zooms: [first, second].map(({effectiveZoomLevel: {x, y}}) => [x, y]),
            ratio: appStore.imageRatio,
            isExporting: appStore.isExportingImage
        });
        const stopper = new AbortController();
        const exports = new ViewExports(appStore as unknown as AppStore, execute => execute());
        const start = async (settings: object) => {
            const result = exports.add(settings, stopper.signal);
            result.catch(() => {});
            await settle();
            return {result};
        };
        return {appStore, first, second, drawn, stateOf, stopper, start};
    }

    const settle = () => new Promise(resolve => setTimeout(resolve));
    const before = {
        active: 0,
        channels: [2, 2],
        size: [500, 300],
        zooms: [
            [2, 2],
            [1, 3]
        ],
        ratio: 1,
        isExporting: false
    };
    const settings = {fileId: 1, channel: 4, width: 1800, scale: 1};

    test("shows the image, the channel and the field in the wanted size, and then the view from before", async () => {
        const {drawn, stateOf, start} = createView();
        const {result} = await start(settings);
        expect(drawn.requested).toEqual([[1, 4]]);
        drawn.waits[0].resolve(["canvas"]);
        expect(await result).toEqual({data: "data:image/png;base64,AA==", pixelRatio: 2, scale: 1, pending: ["canvas"]});
        // The drawn area grows from 400 x 200 to 800 x 440, and the field stays visible on both axes.
        expect(drawn.seen).toEqual([
            {
                active: 1,
                channels: [2, 4],
                size: [900, 540],
                zooms: [
                    [4, 4],
                    [2, 6]
                ],
                ratio: 1,
                isExporting: true
            }
        ]);
        expect(stateOf()).toEqual(before);
    });

    test("gives the view back after a stop, after an error, and when the user changes what is shown", async () => {
        const {second, drawn, stateOf, stopper, start} = createView();
        const changed = await start(settings);
        second.setChannel(3);
        drawn.waits[0].resolve([]);
        await expect(changed.result).rejects.toMatchObject({reason: "view_changed"});
        expect(drawn.seen).toEqual([]);
        // The channel is the one that the user chose.
        expect(stateOf()).toEqual({...before, channels: [2, 3]});
        second.setChannel(2);

        const failed = await start(settings);
        drawn.failure = new Error("too large");
        drawn.waits[1].resolve([]);
        await expect(failed.result).rejects.toThrow("too large");
        expect(stateOf()).toEqual(before);

        const stopped = await start({...settings, scale: 2});
        expect(stateOf().isExporting).toBe(true);
        stopper.abort(new Error("stopped"));
        await expect(stopped.result).rejects.toThrow("stopped");
        expect(stateOf()).toEqual(before);
    });

    test("makes one picture after the other, and waits for an export of the user", async () => {
        const {appStore, drawn, start} = createView();
        runInAction(() => appStore.setIsExportingImage(true));
        const first = await start({});
        const second = await start({fileId: 1});
        expect(drawn.waits).toHaveLength(0);
        runInAction(() => appStore.setIsExportingImage(false));
        await settle();
        expect(drawn.waits).toHaveLength(1);
        drawn.waits[0].resolve([]);
        await first.result;
        await settle();
        drawn.waits[1].resolve([]);
        await second.result;
        expect(drawn.seen).toMatchObject([{active: 0}, {active: 1}]);
    });

    test("refuses what cannot be exported, and leaves the view as it is", async () => {
        const {stateOf, start} = createView();
        for (const [wrong, reason] of [
            [{fileId: 9}, "image_not_open"],
            [{fileId: 1, channel: 5}, "invalid_settings"],
            [{format: "gif"}, "invalid_settings"],
            [{scale: 0}, "invalid_settings"],
            [{width: 1, scale: 4}, "invalid_settings"],
            [{width: 200, height: 200}, "invalid_settings"]
        ] as const) {
            await expect((await start(wrong)).result).rejects.toMatchObject({reason});
            expect(stateOf()).toEqual(before);
        }
    });

    test("says which scale was possible", async () => {
        const {drawn, start} = createView();
        const {result} = await start({scale: 8});
        drawn.waits[0].resolve([]);
        expect(await result).toMatchObject({scale: 4, pixelRatio: 2});
    });
});
