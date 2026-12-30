import {hasDrive, withServerSlashes} from "./path";

describe("paths of Windows", () => {
    test.each([
        ["C:\\data\\a.fits", "C:/data/a.fits"],
        ["c:/data/", "C:/data"],
        ["/C:/data/a.fits", "C:/data/a.fits"],
        ["D:\\", "D:"],
        ["D:", "D:"],
        ["C:\\my data\\測試 1.fits", "C:/my data/測試 1.fits"]
    ])("%s has the slashes of the backend", (path, expected) => {
        expect(withServerSlashes(path)).toBe(expected);
        expect(hasDrive(path)).toBe(true);
    });

    test.each(["", "/", "$BASE", "data/a.fits", "/data/a\\b.fits", "\\\\server\\share\\a.fits", "a:b.fits", "C:a.fits"])("%s stays as it is", path => {
        expect(withServerSlashes(path)).toBe(path);
        expect(hasDrive(path)).toBe(false);
    });
});
