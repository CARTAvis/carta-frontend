import {CARTA} from "carta-protobuf";
import {configure} from "mobx";

import {AppStore} from "stores";
import {type FrameStore, type Pixels} from "stores/Frame";
import {type MomentImageRequest} from "stores/ImageGeneration/ImageGenerationRequests";

configure({safeDescriptors: false});

describe("AppStore flows for a nonlinear spectral axis", () => {
    const appStore = AppStore.Instance;
    const nonlinearFrame = {isSpectralAxisNonlinear: true, frameInfo: {fileId: 5}} as unknown as FrameStore;

    afterEach(() => {
        rs.restoreAllMocks();
    });

    test("requestMoment rejects a coordinate-dependent moment without contacting the backend", async () => {
        const requestMoment = rs.spyOn(appStore.backendService, "requestMoment").mockResolvedValue({} as CARTA.MomentCalculationAck.$Properties);
        await expect(appStore.requestMoment({moments: [CARTA.Moment.INTEGRATED_OF_THE_SPECTRUM]} as MomentImageRequest, nonlinearFrame)).rejects.toThrow("Not available for nonlinear spectral axes");
        expect(requestMoment).not.toHaveBeenCalled();
    });

    test("requestPV and requestPreviewPV reject without contacting the backend", async () => {
        const requestPV = rs.spyOn(appStore.backendService, "requestPV").mockResolvedValue({} as CARTA.PvCalculationAck.$Properties);
        await expect(appStore.requestPV({fileId: 5, regionId: 1, width: 3, reverse: false, keep: false}, nonlinearFrame, false)).rejects.toThrow("Not available for nonlinear spectral axes");
        await expect(appStore.requestPreviewPV({previewId: 1}, {frame: nonlinearFrame} as Pixels, "pv-generator-0-1", 1)).rejects.toThrow("Not available for nonlinear spectral axes");
        expect(requestPV).not.toHaveBeenCalled();
    });

    test("saveFile rejects without contacting the backend", async () => {
        rs.spyOn(appStore, "activeFrame", "get").mockReturnValue(nonlinearFrame);
        const saveFile = rs.spyOn(appStore.backendService, "saveFile").mockResolvedValue({} as CARTA.SaveFileAck.$Properties);
        await expect(appStore.saveFile("/tmp", "out.fits", CARTA.FileType.FITS)).rejects.toThrow("Not available for nonlinear spectral axes");
        expect(saveFile).not.toHaveBeenCalled();
    });
});
