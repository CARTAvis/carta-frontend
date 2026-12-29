import {rs} from "@rstest/core";

// The services and the stores import each other. The stores have to load first.
import "stores";

import {BackendService} from "./BackendService";
import {TelemetryService} from "./TelemetryService";

// Chromium blocks unload listeners and logs an error for each one. The timers of the services end with the page.
describe.each([
    ["BackendService", BackendService, "pingIntervalHandle"],
    ["TelemetryService", TelemetryService, "telemetrySubmissionHandle"]
])("%s", (_name, Service, timerKey) => {
    afterEach(() => {
        rs.restoreAllMocks();
    });

    test("does not listen to the unload event", () => {
        const addEventListener = rs.spyOn(window, "addEventListener");

        const service = new (Service as any)();

        expect(addEventListener.mock.calls.map(([type]) => type)).not.toContain("unload");
        service.dispose();
    });

    test("stops its timer when it is disposed", () => {
        const service = new (Service as any)();
        service[timerKey] = 123;
        const clear = rs.spyOn(globalThis, "clearInterval");

        service.dispose();

        expect(clear).toHaveBeenCalledWith(123);
        expect(service[timerKey]).toBeUndefined();
    });
});
