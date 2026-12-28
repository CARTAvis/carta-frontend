import {rs} from "@rstest/core";
import {CARTA} from "carta-protobuf";

import {BackendService} from "services";

import {FileBrowserStore} from "./FileBrowserStore";

describe("FileBrowserStore polarization type from the file name", () => {
    afterEach(() => {
        rs.restoreAllMocks();
    });

    test.each([
        ["image.I.2.fits", CARTA.PolarizationType.I],
        ["cube_Q_1.fits", CARTA.PolarizationType.Q],
        ["cube.u.fits", CARTA.PolarizationType.U],
        ["cube_2.fits", CARTA.PolarizationType.POLARIZATION_TYPE_NONE]
    ])("finds the type of %s", async (name, polarizationType) => {
        rs.spyOn(BackendService, "Instance", "get").mockReturnValue({
            getFileInfo: () => Promise.resolve({fileInfo: {name}, fileInfoExtended: {"0": {}}})
        } as unknown as BackendService);

        const stokesFile = await FileBrowserStore.Instance.getStokesFile("", name, "0");

        expect(stokesFile?.polarizationType).toBe(polarizationType);
    });

    test("prefers the type in the description of the image", async () => {
        rs.spyOn(BackendService, "Instance", "get").mockReturnValue({
            getFileInfo: () => Promise.resolve({fileInfo: {name: "cube_Q.fits"}, fileInfoExtended: {"0": {description: {stokesTypes: [CARTA.PolarizationType.RR]}}}})
        } as unknown as BackendService);

        const stokesFile = await FileBrowserStore.Instance.getStokesFile("", "cube_Q.fits", "0");

        expect(stokesFile?.polarizationType).toBe(CARTA.PolarizationType.RR);
    });
});
