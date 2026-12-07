export enum LabelType {
    Interior = "Interior",
    Exterior = "Exterior"
}

export enum SystemType {
    Auto = "AUTO",
    Ecliptic = "ECLIPTIC",
    FK4 = "FK4",
    FK5 = "FK5",
    Galactic = "GALACTIC",
    ICRS = "ICRS",
    Image = "CARTESIAN"
}

export enum NumberFormatType {
    HMS = "hms",
    DMS = "dms",
    Degrees = "d"
}

export enum AstColorsIndex {
    GLOBAL = 0,
    TITLE = 1,
    GRID = 2,
    BORDER = 3,
    TICK = 4,
    AXIS = 5,
    NUMBER = 6,
    LABEL = 7,
    DISTANCE_MEASURE = 8
}

export enum LegacyASTColor {
    black = 0,
    white = 1,
    red = 2,
    forest = 3,
    blue = 4,
    turquoise = 5,
    violet = 6,
    gold = 7,
    gray = 8
}

export enum BeamType {
    Open = "open",
    Solid = "solid"
}

export enum BeamOverlayMode {
    BottomLeft = "bottom-left",
    AllPanels = "all-panels"
}

export enum ScaleBarCorner {
    BottomRight = "bottom-right",
    BottomLeft = "bottom-left",
    TopRight = "top-right",
    TopLeft = "top-left"
}

export enum ScaleBarLengthMode {
    Auto = "auto",
    Fixed = "fixed"
}

export enum ScaleBarUnit {
    Milliarcsec = "mas",
    Arcsec = "arcsec",
    Arcmin = "arcmin",
    Degree = "deg",
    AU = "au",
    Parsec = "pc",
    Kiloparsec = "kpc"
}

export enum DistanceUnit {
    Parsec = "pc",
    Kiloparsec = "kpc",
    Megaparsec = "Mpc"
}
