// load the stores first: importing this module alone reaches the stores through a circular import
import "stores";

import {numericFiltering} from "./table";

describe("numericFiltering", () => {
    const filter = (data: any[], filterString: string) =>
        numericFiltering(
            data,
            data.map((_value, index) => index),
            filterString
        ).map(index => data[index]);

    test("leaves out the limits of '..' and keeps those of '...', as the backend does", () => {
        expect(filter([0, 1, 2, 3, 4], "1..3")).toEqual([2]);
        expect(filter([0, 1, 2, 3, 4], "1...3")).toEqual([1, 2, 3]);
        expect(filter([0, 1, 2, 3, 4], "3...1")).toEqual([1, 2, 3]);
    });

    test.each(["< 5", "== 0", "!= 5", "-1...5"])("leaves out missing values for '%s'", filterString => {
        expect(filter([null, 0, undefined, NaN, 7], filterString)).toEqual(filterString === "!= 5" ? [0, 7] : [0]);
    });

    test.each(["< 5", "== 0", "!= 5", "-1...5"])("leaves out blank string and NaN values for '%s'", filterString => {
        expect(filter(["", "  ", "0", NaN, "7"], filterString)).toEqual(filterString === "!= 5" ? ["0", "7"] : ["0"]);
    });
});
