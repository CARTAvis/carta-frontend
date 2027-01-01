import {type Mock, rs} from "@rstest/core";
import * as AST from "ast_wrapper";

import {CatalogSystemType, SystemType} from "../../enums";

import {ASTSettingsString, setAstCatalogSystem, setAstStringSystem, setAstSystem, type SkySystem} from "./ast";

function astOut(sky: SkySystem) {
    const s = new ASTSettingsString();
    setAstStringSystem(s, sky);
    return s.toString();
}

rs.mock("ast_wrapper", () => ({
    __esModule: true,
    set: rs.fn(),
    setColor: rs.fn(),
    getString: rs.fn().mockReturnValue(""),
    fonts: []
}));

// Mock heavy modules to avoid initializing MobX decorators and React trees in tests.
rs.mock("../../stores", () => ({
    __esModule: true,
    SystemType: {
        Auto: "AUTO",
        Ecliptic: "ECLIPTIC",
        FK4: "FK4",
        FK5: "FK5",
        Galactic: "GALACTIC",
        ICRS: "ICRS",
        Image: "CARTESIAN"
    }
}));

rs.mock("../../models", () => ({
    __esModule: true,
    CatalogSystemType: {
        Ecliptic: "ECLIPTIC",
        FK4: "FK4",
        FK5: "FK5",
        Galactic: "GALACTIC",
        ICRS: "ICRS",
        Pixel0: "Pixel0",
        Pixel1: "Pixel1"
    }
}));

describe("ASTSettingsString", () => {
    test("adds values and converts booleans to numeric flags", () => {
        const astString = new ASTSettingsString();
        astString.add("DrawTitle", true);
        astString.add("NumLab", false);
        astString.add("Size(NumLab)", 5);

        expect(astString.toString()).toBe("DrawTitle=1, NumLab=0, Size(NumLab)=5");
    });

    test("skips undefined values and optional entries", () => {
        const astString = new ASTSettingsString();
        astString.add("ShouldSkip", undefined);
        astString.add("DrawTitle", "title", false);
        astString.add("TextGapType", "plot");

        expect(astString.toString()).toBe("TextGapType=plot");
    });

    test("adds section entries and omits empty segments", () => {
        const astSection = new ASTSettingsString();
        astSection.add("DrawTitle", true);
        astSection.add("Font(Title)", "title_font");

        const astString = new ASTSettingsString();
        astString.addSection(astSection.toString());
        astString.add("TextLab", true);
        astString.add("Font(TextLab)", "textlab_font");

        expect(astString.toString()).toBe("DrawTitle=1, Font(Title)=title_font, TextLab=1, Font(TextLab)=textlab_font");
    });

    test("addSection(undefined) does nothing and toString remains unchanged", () => {
        const astString = new ASTSettingsString();
        astString.add("Size(NumLab)", 5);
        astString.addSection(undefined as any);
        expect(astString.toString()).toBe("Size(NumLab)=5");
    });

    test('addSection("") is omitted by toString filter', () => {
        const astString = new ASTSettingsString();
        astString.add("Size(NumLab)", 5);
        astString.addSection("");
        expect(astString.toString()).toBe("Size(NumLab)=5");
    });
});

describe("setAstStringSystem", () => {
    test.each([
        [SystemType.FK4, "System=FK4, Equinox=B1950.0, Epoch=B1950.0", "System=FK4, Equinox=1975.0, Epoch=1982.5"],
        [SystemType.FK5, "System=FK5, Equinox=J2000.0, Epoch=J2000.0", "System=FK5, Equinox=1975.0, Epoch=J2000.0"],
        [SystemType.Ecliptic, "System=ECLIPTIC, Equinox=J2000.0, Epoch=J2000.0", "System=ECLIPTIC, Equinox=1975.0, Epoch=J2000.0"],
        [SystemType.ICRS, "System=ICRS, Equinox=J2000.0, Epoch=J2000.0", "System=ICRS, Equinox=J2000.0, Epoch=J2000.0"],
        [SystemType.Galactic, "System=GALACTIC, Equinox=J2000.0, Epoch=J2000.0", "System=GALACTIC, Equinox=J2000.0, Epoch=J2000.0"],
        [SystemType.Image, "System=CARTESIAN", "System=CARTESIAN"],
        [CatalogSystemType.Pixel0, "System=Pixel0", "System=Pixel0"],
        [CatalogSystemType.Pixel1, "System=Pixel1", "System=Pixel1"]
    ])("gives %s the standard equinox and epoch, or those of a file that count for it", (system, standard, ofFile) => {
        expect(astOut({system})).toBe(standard);
        expect(astOut({system, equinox: "1975.0", epoch: "1982.5"})).toBe(ofFile);
    });
});

test("setAstSystem sets the system with its equinox and epoch", () => {
    (AST.set as Mock).mockClear();
    const frameSet = {} as AST.FrameSet;
    setAstSystem(frameSet, {system: SystemType.FK5, equinox: "1975.0"});
    expect(AST.set).toHaveBeenCalledTimes(1);
    expect(AST.set).toHaveBeenCalledWith(frameSet, "System=FK5, Equinox=1975.0, Epoch=J2000.0");
});

describe("setAstCatalogSystem", () => {
    beforeEach(() => {
        (AST.set as Mock).mockClear();
    });

    test("uses an ecliptic catalog's FK4 equinox and epoch", () => {
        const frameSet = {} as AST.FrameSet;

        setAstCatalogSystem(frameSet, {
            system: CatalogSystemType.Ecliptic,
            equinox: "B1950.0",
            epoch: "B1950.0"
        });

        expect(AST.set).toHaveBeenCalledWith(frameSet, "System=ECLIPTIC, Equinox=B1950.0, Epoch=B1950.0");
    });

    test("falls back when a catalog supplies invalid equinox or epoch values", () => {
        const frameSet = {} as AST.FrameSet;

        setAstCatalogSystem(frameSet, {
            system: CatalogSystemType.ICRS,
            equinox: "not-an-equinox",
            epoch: "J2000 nonsense"
        });

        expect(AST.set).toHaveBeenCalledWith(frameSet, "System=ICRS, Equinox=J2000.0, Epoch=J2000.0");
    });
});
