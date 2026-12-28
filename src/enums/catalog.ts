export enum CatalogType {
    VIZIER,
    SIMBAD,
    FILE
}

export enum CatalogDatabase {
    SIMBAD = "SIMBAD",
    VIZIER = "VizieR"
}

export enum SimbadMirror {
    STRASBOURG = "simbad.u-strasbg.fr",
    CFA_HARVARD = "simbad.cfa.harvard.edu",
    IDIA = "simbad.idia.ac.za"
}

export enum VizierMirror {
    CDS = "vizier.cds.unistra.fr",
    ADAC = "vizier.nao.ac.jp",
    IUCAA = "vizier.iucaa.in",
    INASAN = "vizier.inasan.ru",
    NAOC = "vizier.china-vo.org",
    CFA_HARVARD = "vizier.cfa.harvard.edu",
    IDIA = "vizier.idia.ac.za"
}

export enum DataType {
    CHAR = "CHAR",
    SHORT = "SHORT",
    FLOAT = "FLOAT",
    LONG = "LONG",
    INT = "INT",
    DOUBLE = "DOUBLE",
    UNSIGNEDBYTE = "UNSIGNEDBYTE"
}

export enum CatalogSystemType {
    Ecliptic = "ECLIPTIC",
    FK4 = "FK4",
    FK5 = "FK5",
    Galactic = "GALACTIC",
    ICRS = "ICRS",
    Pixel0 = "Pixel0",
    Pixel1 = "Pixel1"
}

/** Which rows of a catalog an export writes. */
export enum CatalogExportRows {
    All = "all",
    Filtered = "filtered",
    Selected = "selected"
}

export enum CatalogOverlay {
    X = "X",
    Y = "Y",
    NONE = "None",
    RA = "RA",
    DEC = "DEC",
    GLAT = "GLAT",
    GLON = "GLON",
    ELON = "ELON",
    ELAT = "ELAT",
    X0 = "X0",
    Y0 = "Y0",
    X1 = "X1",
    Y1 = "Y1"
}

export enum CatalogTextureType {
    Position,
    Size,
    Color,
    Orientation,
    SelectedSource,
    SizeMinor
}

// defined to be consistent with the enum in carta_computation.cc
export enum CatalogMapType {
    SIZE_DIAMETER = 0,
    SIZE_AREA = 1,
    COLOR = 2,
    ORIENTATION = 3,
    SIZE_DIAMETER_ANGULAR = 4
}

export enum CatalogUpdateMode {
    TableUpdate = "TableUpdate",
    ViewUpdate = "ViewUpdate",
    PlotsUpdate = "PlotsUpdate"
}

export enum CatalogPlotType {
    ImageOverlay = "Image overlay",
    Histogram = "Histogram",
    D2Scatter = "2D scatter"
}

export enum CatalogOverlayShape {
    BOX_LINED = 1,
    CIRCLE_FILLED = 2,
    CIRCLE_LINED = 3,
    HEXAGON_LINED = 5,
    RHOMB_LINED = 7,
    TRIANGLE_LINED_UP = 9,
    ELLIPSE_LINED = 11,
    TRIANGLE_LINED_DOWN = 13,
    HEXAGON_LINED_2 = 15,
    CROSS_FILLED = 16,
    CROSS_LINED = 17,
    X_FILLED = 18,
    X_LINED = 19,
    LineSegment_FILLED = 20
}

/** Display catalog sources with single or mapped sizes (Canvas) or their angular sizes (World) */
export enum CatalogDisplayMode {
    CANVAS = "Custom",
    WORLD = "Angular size"
}

/** Whether an authored angular size is the source's radius or its full diameter. */
export type CatalogSourceRadiusMode = "diameter" | "radius";

export enum CatalogSizeUnits {
    SCREENPIXEL = "screen px",
    IMAGEPIXEL = "image px",
    MILLIARCSEC = "milliarcsec",
    ARCSEC = "arcsec",
    ARCMIN = "arcmin",
    DEG = "deg"
}

export enum ValueClip {
    SIZE_MIN = "size-min",
    SIZE_MAX = "size-max",
    ANGLE_MIN = "angle-min",
    ANGLE_MAX = "angle-max"
}

export enum HeaderTableColumnName {
    Name = "Name",
    Unit = "Unit",
    Type = "Type",
    Display = "Display",
    Description = "Description"
}
