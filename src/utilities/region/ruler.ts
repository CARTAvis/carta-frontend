import * as AST from "ast_wrapper";

import {type Point2D} from "models";
import {isAstBad} from "utilities";

export function getRulerDistanceText(wcsInfo: AST.FrameSet, start: Point2D, finish: Point2D, decimals: number): string {
    const distanceArcsec = AST.geodesicDistance(wcsInfo, start.x, start.y, finish.x, finish.y);
    // AST scales its bad value to -Infinity for an end outside the sky
    if (isAstBad(distanceArcsec)) return "";
    const distance = ((distanceArcsec / 3600) * Math.PI) / 180;
    const unit = AST.getString(wcsInfo, "Unit(1)");
    if (unit.includes("degree") || unit.includes("hh:mm:s")) {
        if (distance < Math.PI / 180 / 60) return `${(((distance * 180) / Math.PI) * 3600).toFixed(decimals)}"`;
        if (distance < Math.PI / 180) return `${(((distance * 180) / Math.PI) * 60).toFixed(decimals)}'`;
        return `${((distance * 180) / Math.PI).toFixed(decimals)}°`;
    }
    return `${distance.toFixed(decimals)}${!unit || unit[0] === "\0" || unit.trim() === "" ? "pix" : ""}`;
}
