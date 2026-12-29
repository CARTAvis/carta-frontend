import {rs} from "@rstest/core";

import {AppStore} from "stores";

import {CursorInfoSpace} from "./CursorInfoSpace";

describe("CursorInfoSpace", () => {
    afterEach(() => {
        rs.restoreAllMocks();
    });

    test("keeps the largest height of a width, so that the overlays do not jump with the text", () => {
        const space = new CursorInfoSpace();
        expect(space.inPanel()).toBe(0);
        space.setSize(300, 20);
        space.setSize(300, 40);
        space.setSize(300, 20);
        expect(space.inPanel()).toBe(40);

        space.setSize(600, 20);
        expect(space.inPanel()).toBe(20);
        space.setSize(0, 0);
        expect(space.inPanel()).toBe(0);
    });

    test("gives each row of a channel map its part", () => {
        const space = new CursorInfoSpace();
        space.setSize(300, 60);
        expect([0, 45, 90].map(offset => space.inPanel(offset))).toEqual([60, 15, 0]);
    });

    test("is empty during an export", () => {
        const space = new CursorInfoSpace();
        space.setSize(300, 20);
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({isExportingImage: true} as AppStore);
        expect(space.inPanel()).toBe(0);
    });
});
