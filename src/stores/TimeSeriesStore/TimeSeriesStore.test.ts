import {rs} from "@rstest/core";

const MOCK_APP_STORE = rs.hoisted(() => ({
    activeImage: null as any,
    setActiveImageById: rs.fn(),
    setAxisPositions: rs.fn(),
    updateChannels: rs.fn(),
    animatorStore: {stopAnimation: rs.fn()},
    logStore: {addError: rs.fn()},
    imageViewConfigStore: {visibleFrames: [] as unknown[]},
    tileService: {isPlaneShown: rs.fn(() => true), frameStream: {subscribe: rs.fn()}}
}));

rs.mock("stores", () => ({
    AppStore: {Instance: MOCK_APP_STORE}
}));
rs.mock("components/Shared", () => ({AppToaster: {show: rs.fn()}, ErrorToast: (message: string) => message}));
rs.mock("utilities", () => ({formatMjdUtcAsIso: rs.fn(() => "")}));

import {AppToaster} from "components/Shared";
import {ImageType} from "enums";

import {TimeSeriesStore} from "./TimeSeriesStore";

interface MockFrameOptions {
    isPreview?: boolean;
}

const MakeMockFrame = (id: number, obsTimeMjdUtc: number | undefined, options: MockFrameOptions = {}) => {
    return {
        id,
        isPreview: options.isPreview ?? false,
        obsTimeMjdUtc,
        setChannel: rs.fn()
    };
};

/** A cube with a time axis. Its times count from `start`, one day each, or have no date without it. */
const MakeTimeCube = (id: number, start: number | undefined, {length = 3, isChannelAxis = false, unit = "d", hasValues = true} = {}) => {
    const frame = {
        ...MakeMockFrame(id, 1),
        filename: `cube${id}.fits`,
        frameInfo: {fileId: id},
        spectralSiblings: [],
        channel: 0,
        requiredChannel: 0,
        axisPlaces: {isMoving: false},
        timeAxis: {axis: 4, isChannelAxis, unit, times: Array.from({length}, (_, i) => ({value: hasValues ? i * 0.1 * 3 : undefined, mjdUtc: start === undefined ? undefined : start + i}))},
        requiredTimeIndex: 0
    };
    frame.setChannel.mockImplementation((channel: number) => (frame.requiredTimeIndex = frame.requiredChannel = channel));
    return frame;
};

describe("TimeSeriesStore", () => {
    const store = TimeSeriesStore.Instance;

    const mockMembers = (frames: any[], activeFrame: any = null) => {
        store.clearMembers();
        frames.forEach(frame => store.setMember(frame, true));
        MOCK_APP_STORE.activeImage = activeFrame ? {type: ImageType.FRAME, store: activeFrame} : null;
    };

    beforeEach(() => {
        store.clearMembers();
        MOCK_APP_STORE.activeImage = null;
        MOCK_APP_STORE.setActiveImageById.mockClear();
        MOCK_APP_STORE.imageViewConfigStore.visibleFrames = [];
        for (const mock of [MOCK_APP_STORE.setAxisPositions, MOCK_APP_STORE.updateChannels, MOCK_APP_STORE.animatorStore.stopAnimation]) {
            mock.mockReset();
        }
    });

    describe("elements", () => {
        test("returns an empty list without members", () => {
            expect(store.elements).toEqual([]);
        });

        test("sorts member images by ascending observation time", () => {
            const late = MakeMockFrame(0, 59200);
            const early = MakeMockFrame(1, 58800);
            const middle = MakeMockFrame(2, 59000);
            mockMembers([late, early, middle], late);

            expect(store.elements.map(element => element.frame.id)).toEqual([1, 2, 0]);
            expect(store.elements.map(element => element.mjdUtc)).toEqual([58800, 59000, 59200]);
        });

        test("breaks ties deterministically by image id", () => {
            const laterId = MakeMockFrame(5, 59000);
            const other = MakeMockFrame(3, 59000);
            mockMembers([laterId, other], other);

            expect(store.elements.map(element => element.frame.id)).toEqual([3, 5]);
        });

        test("rejects images without a valid time and preview images", () => {
            const valid = MakeMockFrame(0, 59000);
            const noTime = MakeMockFrame(1, undefined);
            const preview = MakeMockFrame(2, 59100, {isPreview: true});

            expect(store.setMember(valid as any, true)).toBe(true);
            expect(store.setMember(noTime as any, true)).toBe(false);
            expect(store.setMember(preview as any, true)).toBe(false);
            expect(store.seriesElements.map(element => element.frame.id)).toEqual([0]);
        });

        test("has each time of a cube as an element, between the times of the other images", () => {
            const [first, second] = [MakeTimeCube(0, 59000), MakeTimeCube(3, 59001)];
            const image = MakeMockFrame(5, 59001);
            mockMembers([image, second, first], image);

            expect(store.elements.map(({frame, timeIndex}) => [frame.id, timeIndex])).toEqual([
                [0, 0],
                [0, 1],
                [3, 0],
                [5, undefined],
                [0, 2],
                [3, 1],
                [3, 2]
            ]);
        });

        test("are those of the active image: the series for a member, its own times for a cube, and none for other images", () => {
            const [member, cube, image, preview] = [MakeMockFrame(0, 59000), MakeTimeCube(1, undefined, {unit: "s"}), MakeMockFrame(2, 59001), {...MakeTimeCube(3, 59000), isPreview: true}];
            const channelCube = MakeTimeCube(4, 59000, {isChannelAxis: true});
            const sources = [member, cube, image, preview, channelCube].map(active => {
                mockMembers([member], active);
                return [store.source, store.elements.length];
            });
            expect(sources).toEqual([
                ["series", 1],
                [cube, 3],
                [undefined, 0],
                [undefined, 0],
                [undefined, 0]
            ]);

            mockMembers([member], cube);
            expect(store.elements.map(({label}) => label)).toEqual(["0 s", "0.3 s", "0.6 s"]);
            mockMembers([], MakeTimeCube(1, undefined, {hasValues: false}));
            expect(store.elements.map(({label}) => label)).toEqual(["0", "1", "2"]);
        });
    });

    describe("membership", () => {
        test("adds, toggles, and removes members independently of spatial matching", () => {
            const frame = MakeMockFrame(0, 59000);

            expect(store.setMember(frame as any, true)).toBe(true);
            expect(store.isMember(frame as any)).toBe(true);
            expect(store.toggleMember(frame as any)).toBe(true);
            expect(store.isMember(frame as any)).toBe(false);
        });

        test("updates eligible members in a single batch", () => {
            const first = MakeMockFrame(0, 59000);
            const second = MakeMockFrame(1, 59001);
            const noTime = MakeMockFrame(2, undefined);

            expect(store.setMembers([first, second, noTime] as any[], true)).toBe(2);
            expect(store.members).toEqual([first, second]);
            expect(store.setMembers([first, second] as any[], false)).toBe(2);
            expect(store.members).toEqual([]);
        });
    });

    test("tells why an image cannot be a member", () => {
        const problems = [MakeMockFrame(0, 59000), MakeMockFrame(1, undefined), MakeTimeCube(2, 59000), MakeTimeCube(3, undefined)].map(frame => store.memberProblemOf(frame as any));
        expect(problems).toEqual([undefined, "A valid DATE-OBS or MJD-OBS is required", undefined, "The file does not say on which date its times begin"]);
        expect(store.setMember(MakeTimeCube(3, undefined) as any, true)).toBe(false);
    });

    describe("times of a cube", () => {
        test("go to the place that the user chose, and the slider follows that place", () => {
            const cube = MakeTimeCube(1, undefined);
            mockMembers([], cube);
            MOCK_APP_STORE.setAxisPositions.mockResolvedValue(undefined);
            store.setIndex(2);
            expect(MOCK_APP_STORE.setAxisPositions).toHaveBeenCalledWith(cube, new Map([[4, 2]]));
            expect(MOCK_APP_STORE.setActiveImageById).not.toHaveBeenCalled();
            cube.requiredTimeIndex = 2;
            expect(store.currentIndex).toBe(2);
            store.setIndex(2);
            expect(MOCK_APP_STORE.setAxisPositions).toHaveBeenCalledTimes(1);
        });

        test("are the channels of a member that has time as its channel axis", () => {
            const [cube, image] = [MakeTimeCube(1, 59000, {isChannelAxis: true}), MakeMockFrame(2, 58000)];
            mockMembers([image, cube], image);
            MOCK_APP_STORE.updateChannels.mockImplementation(() => (cube.channel = cube.requiredChannel));
            store.setIndex(2);
            expect(MOCK_APP_STORE.setActiveImageById).toHaveBeenCalledWith(ImageType.FRAME, 1);
            expect(MOCK_APP_STORE.updateChannels).toHaveBeenCalledWith([expect.objectContaining({frame: cube, channel: 1})]);
            expect(MOCK_APP_STORE.setAxisPositions).not.toHaveBeenCalled();
        });

        test("of an image that is not on the screen come first, and then the image", () => {
            const [cube, image] = [MakeTimeCube(1, 59000), MakeMockFrame(2, 58000)];
            mockMembers([image, cube], image);
            const unsubscribe = rs.fn();
            let complete = () => {};
            MOCK_APP_STORE.tileService.frameStream.subscribe.mockImplementation((listener: () => void) => {
                complete = listener;
                return {unsubscribe};
            });
            MOCK_APP_STORE.setAxisPositions.mockImplementation(async () => {
                cube.requiredTimeIndex = 2;
                cube.axisPlaces.isMoving = true;
            });
            store.setIndex(3);
            expect([store.currentIndex, store.isCurrentShown]).toEqual([3, false]);
            complete();
            expect(MOCK_APP_STORE.setActiveImageById).not.toHaveBeenCalled();
            cube.axisPlaces.isMoving = false;
            complete();
            expect(MOCK_APP_STORE.setActiveImageById.mock.calls).toEqual([[ImageType.FRAME, 1]]);
            expect(unsubscribe).toHaveBeenCalledTimes(1);

            // The user goes to another image in the meantime.
            cube.axisPlaces.isMoving = true;
            store.setIndex(2);
            MOCK_APP_STORE.activeImage = {type: ImageType.FRAME, store: MakeMockFrame(7, 58500)};
            expect(store.currentIndex).toBe(-1);
            cube.axisPlaces.isMoving = false;
            complete();
            expect(MOCK_APP_STORE.setActiveImageById).toHaveBeenCalledTimes(1);

            // An image on the screen becomes active at once. It keeps its old time on the screen until the new one is there.
            mockMembers([image, cube], image);
            cube.axisPlaces.isMoving = true;
            MOCK_APP_STORE.imageViewConfigStore.visibleFrames = [cube];
            store.setIndex(1);
            expect(MOCK_APP_STORE.setActiveImageById).toHaveBeenCalledTimes(2);
        });

        test("stop the playback when the backend refuses one, and say why", async () => {
            mockMembers([], MakeTimeCube(1, 59000));
            MOCK_APP_STORE.setAxisPositions.mockRejectedValue(new Error("the file is gone"));
            store.setIndex(1);
            await new Promise(resolve => setTimeout(resolve));
            expect(MOCK_APP_STORE.animatorStore.stopAnimation).toHaveBeenCalledTimes(1);
            expect(AppToaster.show).toHaveBeenCalledWith("Could not go to another time of cube1.fits: the file is gone");
        });

        test("are shown when the image has the place, the channel and the tiles", () => {
            const cube = MakeTimeCube(1, 59000);
            mockMembers([], cube);
            expect(store.isCurrentShown).toBe(true);
            cube.axisPlaces.isMoving = true;
            expect(store.isCurrentShown).toBe(false);
            cube.axisPlaces.isMoving = false;
            MOCK_APP_STORE.tileService.isPlaneShown.mockReturnValueOnce(false);
            expect(store.isCurrentShown).toBe(false);
            cube.requiredChannel = 1;
            expect(store.isCurrentShown).toBe(false);
        });
    });

    describe("currentIndex", () => {
        test("returns the index of the active image", () => {
            const reference = MakeMockFrame(0, 59200);
            const other = MakeMockFrame(1, 58800);
            mockMembers([reference, other], reference);

            expect(store.currentIndex).toBe(1);
        });

        test("returns -1 when the active image is not in the series", () => {
            const reference = MakeMockFrame(0, 59000);
            const unmatched = MakeMockFrame(9, 59100);
            mockMembers([reference], unmatched);

            expect(store.currentIndex).toBe(-1);
        });

        test.each([ImageType.PV_PREVIEW, ImageType.COLOR_BLENDING])("returns -1 when the active image type is %s", type => {
            const reference = MakeMockFrame(0, 59000);
            mockMembers([reference]);
            MOCK_APP_STORE.activeImage = {type, store: type === ImageType.COLOR_BLENDING ? {baseFrame: reference} : reference};

            expect(store.currentIndex).toBe(-1);
        });
    });

    describe("setIndex", () => {
        test("switches the active image without changing its channel", () => {
            const reference = MakeMockFrame(0, 58800);
            const other = MakeMockFrame(1, 59000);
            mockMembers([reference, other], reference);

            store.setIndex(1);
            expect(MOCK_APP_STORE.setActiveImageById).toHaveBeenCalledWith(expect.anything(), 1);
            expect(other.setChannel).not.toHaveBeenCalled();
        });

        test("ignores out-of-range indexes", () => {
            const only = MakeMockFrame(0, 59000);
            mockMembers([only], only);
            store.setIndex(5);
            expect(MOCK_APP_STORE.setActiveImageById).not.toHaveBeenCalled();
        });
    });

    describe("next and prev", () => {
        test("wraps around the series", () => {
            const reference = MakeMockFrame(0, 59200);
            const other = MakeMockFrame(1, 58800);

            // Active image is the last element; next wraps to the first
            mockMembers([reference, other], reference);
            store.next();
            expect(MOCK_APP_STORE.setActiveImageById).toHaveBeenLastCalledWith(expect.anything(), 1);

            // Active image is the first element; prev wraps to the last
            mockMembers([reference, other], other);
            store.prev();
            expect(MOCK_APP_STORE.setActiveImageById).toHaveBeenLastCalledWith(expect.anything(), 0);
        });
    });

    describe("ensureActiveElement", () => {
        test("selects the first time-series image when the active image is outside the series", () => {
            const reference = MakeMockFrame(0, 59200);
            const first = MakeMockFrame(1, 58800);
            const unmatched = MakeMockFrame(9, 59100);
            mockMembers([reference, first], unmatched);

            store.ensureActiveElement();
            expect(MOCK_APP_STORE.setActiveImageById).toHaveBeenCalledWith(expect.anything(), 1);
        });

        test("keeps the current image when it is already in the time series", () => {
            const reference = MakeMockFrame(0, 59200);
            const first = MakeMockFrame(1, 58800);
            mockMembers([reference, first], reference);

            store.ensureActiveElement();
            expect(MOCK_APP_STORE.setActiveImageById).not.toHaveBeenCalled();
        });
    });
});
