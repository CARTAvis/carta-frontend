import {rs} from "@rstest/core";

import {AppToaster} from "components/Shared";

import {type DesktopUpdate, DesktopUpdateStore} from "./DesktopUpdateStore";

describe("DesktopUpdateStore", () => {
    afterEach(() => {
        rs.restoreAllMocks();
    });

    test("offers nothing in a browser", () => {
        const store = new DesktopUpdateStore(undefined);
        expect([store.isSupported, store.version, store.isButtonShown]).toEqual([false, undefined, false]);
    });

    test("shows the button until the user closes it, and keeps the version for the menu", () => {
        const show = rs.spyOn(AppToaster, "show").mockResolvedValue("");
        let send: (update: DesktopUpdate | undefined) => void = () => {};
        const bridge = {onChange: rs.fn(listener => (send = listener)), install: rs.fn(), dismiss: rs.fn(() => send({version: "7.0.1", isDismissed: true}))};
        const store = new DesktopUpdateStore(bridge);
        expect([store.isSupported, store.version, store.isButtonShown]).toEqual([true, undefined, false]);

        send({version: "7.0.1", isDismissed: false});
        expect([store.version, store.isButtonShown]).toEqual(["7.0.1", true]);
        store.install();
        expect(bridge.install).toHaveBeenCalledTimes(1);

        store.dismiss();
        expect([store.version, store.isButtonShown]).toEqual(["7.0.1", false]);
        expect(show).toHaveBeenCalledTimes(1);

        send({version: "7.0.2", isDismissed: false});
        expect(store.isButtonShown).toBe(true);
        send(undefined);
        expect([store.version, store.isButtonShown]).toEqual([undefined, false]);
    });
});
