import {simbadObjectPosition, simbadObjectQuery} from "./simbadObject";

describe("SIMBAD object lookup", () => {
    test("escape the quotes of a name", () => {
        expect(simbadObjectQuery("Barnard's star")).toContain("WHERE id = 'Barnard''s star'");
    });

    test("read the position of the first object", () => {
        const metadata = [{name: "ra"}, {name: "main_id"}, {name: "dec"}];
        expect(simbadObjectPosition({metadata, data: [[10.68, "M 31", 41.27]]})).toEqual({x: 10.68, y: 41.27});
    });

    test("give no position without an object or without its columns", () => {
        expect(simbadObjectPosition({metadata: [{name: "ra"}, {name: "dec"}], data: []})).toBeUndefined();
        expect(simbadObjectPosition({metadata: [{name: "ra"}], data: [[1]]})).toBeUndefined();
        expect(simbadObjectPosition(undefined)).toBeUndefined();
    });
});
