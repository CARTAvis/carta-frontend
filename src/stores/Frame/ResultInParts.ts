import {CARTA} from "carta-protobuf";

import {planeKeyOf, planeOf} from "services/PlaneFrames";

/** What to do with a part of the contours of a level, or of the vectors. */
export enum PartAction {
    /** The first part of new data. The old data goes. */
    Replace,
    Append,
    /** The calculation failed. All parts go. */
    Clear,
    /** A part of data whose first part is not here, or the end of a cancelled calculation that newer data replaced. */
    Skip
}

/** Puts together a result that comes in parts. The parts of one plane belong together. */
export class ResultInParts {
    private planeKey: string | undefined;

    accept({plane, part, outcome}: CARTA.PartOfResult.$Properties): PartAction {
        const key = planeKeyOf(planeOf(plane));
        if (outcome?.code === CARTA.ErrorCode.ERROR_CANCELLED && this.planeKey !== undefined && key !== this.planeKey) {
            return PartAction.Skip;
        }
        if (outcome?.code) {
            this.planeKey = undefined;
            return PartAction.Clear;
        }
        if (!part) {
            this.planeKey = key;
            return PartAction.Replace;
        }
        return key === this.planeKey ? PartAction.Append : PartAction.Skip;
    }
}

/** Returns the progress for the user. The last part completes a result, also a failed one, because nothing more comes. */
export function progressOfPart({isLast, outcome}: CARTA.PartOfResult.$Properties, progress: number | null | undefined): number {
    // 1 means complete, so an earlier part never has it.
    return isLast || outcome?.code ? 1 : Math.min(progress ?? 0, 0.99);
}
