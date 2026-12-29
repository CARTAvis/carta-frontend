export enum ImageViewLayer {
    RegionCreating = "regionCreating",
    Catalog = "catalog",
    RegionMoving = "regionMoving"
}

export enum ImagePanelMode {
    None = "none",
    Dynamic = "dynamic",
    Fixed = "fixed"
}

export enum ImageType {
    FRAME,
    COLOR_BLENDING,
    PV_PREVIEW
}

/**
 * @privateRemarks the enum element should be a power of 2 value
 */
export enum WCSMatchingType {
    NONE = 0,
    SPATIAL = 1,
    SPECTRAL = 2,
    RASTER = 4
}

/** The rules that choose the scaling and the clip range of an image */
export enum ClipRule {
    AUTO = "auto",
    ZSCALE = "zscale"
}

export enum FrameScaling {
    LINEAR = 0,
    LOG = 1,
    SQRT = 2,
    SQUARE = 3,
    POWER = 4,
    GAMMA = 5,
    EXP = 6,
    CUSTOM = 7,
    SINH = 8,
    ASINH = 9
}

export enum CoordinateMode {
    Image = "Image",
    World = "World"
}

export enum SkyRefIs {
    Origin = 0,
    Pole = 1
}
