import {distinctRanges, shortenName} from "./shortenName";

function shorten(name: string, others: string[], length: number): string {
    return shortenName(name, distinctRanges(name, others), text => text.length <= length);
}

describe("shortenName", () => {
    const nameOf = (band: string, robust = "0.5") => `member.uid___A001_X1284_X1a3.J0423-0120.${band}.cube.I.selfcal.robust${robust}.pbcor.fits`;

    test("a name that fits stays as it is", () => {
        expect(shorten("a.fits", ["b.fits"], 10)).toBe("a.fits");
    });

    test("a name without similar names keeps its start and its end", () => {
        const text = shorten(nameOf("band3"), ["M51.fits"], 20);
        expect(text).toMatch(/^member\..*….*fits$/);
        expect(text.length).toBeLessThanOrEqual(20);
    });

    test.each([12, 20, 30, 50])("the part that differs is in %i characters", length => {
        const bands = ["band3", "band6", "band7"];
        const names = bands.map(band => nameOf(band));
        names.forEach((name, i) => {
            const text = shorten(name, names, length);
            expect(text).toContain(bands[i]);
            expect(text.length).toBeLessThanOrEqual(length);
        });
    });

    test("a number has the word before it", () => {
        const names = [3, 6].map(band => nameOf(`band_${band}`));
        expect(shorten(names[0], names, 12)).toContain("band_3");
    });

    test("several parts that differ are kept, also with a decimal number", () => {
        const names = [nameOf("band3"), nameOf("band3", "2.0"), nameOf("band6")];
        const text = shorten(names[1], names, 30);
        expect(text).toContain("band3");
        expect(text).toContain("robust2.0");
    });

    test("the part that tells a name from more names is kept first", () => {
        const names = [nameOf("band3"), nameOf("band6"), nameOf("band7"), nameOf("band3", "2.0")];
        expect(shorten(names[0], names, 9)).toContain("band3");
    });

    test("a part that only one name has does not disturb the others", () => {
        const [name, other] = [nameOf("band3"), nameOf("band3").replace(".pbcor", "")];
        expect(shorten(name, [name, other], 20)).toContain("pbcor");
        expect(shorten(other, [name, other], 20)).toMatch(/^member/);
    });

    test("the same name twice has no part that differs", () => {
        expect(distinctRanges(nameOf("band3"), [nameOf("band3"), nameOf("band3")])).toEqual([]);
    });

    test("the shortest text is one sign", () => {
        expect(shorten(nameOf("band3"), [nameOf("band6")], 1)).toBe("…");
    });
});
