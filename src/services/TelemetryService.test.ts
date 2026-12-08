import {rs} from "@rstest/core";
import {CARTA} from "carta-protobuf";

import {TelemetryAction} from "enums";

rs.mock("models", () => ({CARTA_INFO: {version: "test"}}));
rs.mock("stores", () => ({PreferenceStore: {Instance: {}}}));
rs.mock("utilities", () => ({getUnixTimestamp: rs.fn()}));

import {TelemetryService} from "./TelemetryService";

test.each([CARTA.RegionType.ELLIPSE, CARTA.RegionType.ANNULUS])("records spectral profile telemetry for region type %s", regionType => {
    const addTelemetryEntry = rs.fn();
    const instance = rs.spyOn(TelemetryService, "Instance", "get").mockReturnValue({addTelemetryEntry} as unknown as TelemetryService);
    try {
        const service = Object.create(TelemetryService.prototype) as TelemetryService;
        service.addSpectralProfileEntry(100, regionType, 7, 6, 3, 100);
        expect(addTelemetryEntry).toHaveBeenCalledWith(TelemetryAction.SpectralProfileGeneration, {profileLength: 100, regionId: 7, regionType, semi_major: 6, semi_minor: 3, depth: 100});
    } finally {
        instance.mockRestore();
    }
});
