import {CARTA} from "carta-protobuf";

const CTYPE_SPATIAL = ["RA", "DEC", "GLON", "GLAT", "ELON", "ELAT", "OFFSET", "DISTANCE"];
const CTYPE_SPECTRAL = ["VRAD", "VOPT", "FREQ", "WAVE", "AWAV", "CHANNEL", "NATIVE", "ENER", "WAVN", "ZOPT", "VELO", "BETA"];
const CTYPE_TIME = ["TIME", "EPOCH"];
const CTYPE_STOKES = ["STOKES"];
const CTYPE_RM = ["RM"]; // Rotation Measure

export const DetermineCtypeAbbr = (ctype: string): {abbr: string; rank: number} => {
    const normalizedStr = ctype.toUpperCase();

    for (let i = 0; i < CTYPE_SPATIAL.length; i++) {
        if (normalizedStr.includes(CTYPE_SPATIAL[i])) {
            return {abbr: "XY", rank: 0};
        }
    }

    if (CTYPE_SPECTRAL.includes(normalizedStr)) {
        return {abbr: "Z", rank: 1};
    }

    if (CTYPE_STOKES.includes(normalizedStr)) {
        return {abbr: "P", rank: 2};
    }

    if (CTYPE_TIME.includes(normalizedStr)) {
        return {abbr: "T", rank: 3};
    }

    if (CTYPE_RM.includes(normalizedStr)) {
        return {abbr: "RM", rank: 4};
    }

    return {abbr: normalizedStr, rank: 5};
};

export const CTYPE_NAME = new Map<string, string>([
    ["XY", "Spatial"],
    ["Z", "Spectral"],
    ["P", "Stokes"],
    ["T", "Time"],
    ["RM", "Rotation Measure"]
]);

export const CtypeAbbrToName = (ctypes: string): string => {
    const ctypeName: string[] = [];

    ctypes.split(",").forEach(ctype => {
        ctypeName.push(CTYPE_NAME.has(ctype) ? (CTYPE_NAME.get(ctype) as string) : ctype);
    });

    return ctypeName.join(", ");
};

const AxisCtypeAbbr = (axis: CARTA.ImageAxis.$Properties): {abbr: string; rank: number} => {
    switch (axis.kind) {
        case CARTA.AxisKind.AXIS_LONGITUDE:
        case CARTA.AxisKind.AXIS_LATITUDE:
            return {abbr: "XY", rank: 0};
        case CARTA.AxisKind.AXIS_SPECTRAL:
            return {abbr: "Z", rank: 1};
        case CARTA.AxisKind.AXIS_STOKES:
            return {abbr: "P", rank: 2};
        case CARTA.AxisKind.AXIS_TIME:
            return {abbr: "T", rank: 3};
        default:
            return DetermineCtypeAbbr(axis.type ?? "");
    }
};

export const FileCtypeInfo = (description: CARTA.ImageDescription.$Properties | null | undefined): {ctype: string; rank: number} => {
    const axes = description?.axes?.filter(axis => axis.type) ?? [];
    if (axes.length === 0) {
        console.debug("no axes with a type");
        return {ctype: "", rank: 0};
    }

    // skip axes with size = 1
    let ctypes = axes.filter(axis => axis.length !== 1).map(AxisCtypeAbbr);

    // if all axes have size = 1, use the last dimension ctype
    if (ctypes.length === 0) {
        const {abbr, rank} = AxisCtypeAbbr(axes[axes.length - 1]);
        return {ctype: `SinglePixel${abbr}`, rank};
    }

    // sort CTYPE
    const stokesIndex = ctypes.findIndex(item => item.abbr === "P"); // extract STOCKS since we don't use it in XY
    if (stokesIndex !== -1) {
        ctypes.splice(stokesIndex, 1);
    }
    const showedXY = ctypes.splice(0, 2); // if showed XY is not first two dimensions, modify here
    showedXY.sort((a, b) => a.rank - b.rank);
    if (stokesIndex !== -1) {
        ctypes = [...ctypes, {abbr: "P", rank: 2}]; // add STOKES back
    }
    ctypes.sort((a, b) => a.rank - b.rank);

    const sortedCtype = ctypes.length > 0 ? [showedXY.map(item => item.abbr), ctypes.map(item => item.abbr)] : [showedXY.map(item => item.abbr)];
    const ctypeString = sortedCtype.join(",");
    const ctypeRank = ctypes.length > 0 ? ctypes[ctypes.length - 1].rank : showedXY[showedXY.length - 1].rank;

    return {ctype: ctypeString, rank: ctypeRank};
};

export const HyperCubeCtypeTransform = (ctypes: {ctype: string[]; rank: number[]}): {ctype: string[]; rank: number[]} => {
    const ctypeString = ctypes.ctype.map(ctype => {
        return ctype + ",P";
    });
    const ctypeRank = ctypes.rank.map(rank => {
        return Math.max(rank, 2);
    });

    return {ctype: ctypeString, rank: ctypeRank};
};
