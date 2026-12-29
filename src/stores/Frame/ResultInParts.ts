import {CARTA} from "carta-protobuf";
import {action, makeObservable, observable} from "mobx";

import {planeKeyOf, planeOf, type PlaneOfImage} from "services/PlaneFrames";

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
    /** The plane whose data is here or on its way, or that failed. */
    @observable private answeredPlaneKey: string | undefined = undefined;
    /** Why the last calculation failed, until its successor begins. */
    @observable.ref failure: CARTA.Outcome.$Properties | undefined = undefined;

    constructor() {
        makeObservable(this);
    }

    /** Marks that new data was asked for, such as with other settings. The data that is here stays until the new data comes. */
    @action expectNew() {
        this.answeredPlaneKey = undefined;
    }

    /** Whether the first part of the data that was asked for last has come for this plane, or why it cannot come. */
    isAnswered(plane: PlaneOfImage): boolean {
        return this.answeredPlaneKey === planeKeyOf(plane);
    }

    @action accept({plane, part, outcome}: CARTA.PartOfResult.$Properties): PartAction {
        const key = planeKeyOf(planeOf(plane));
        if (outcome?.code === CARTA.ErrorCode.ERROR_CANCELLED && this.planeKey !== undefined && key !== this.planeKey) {
            return PartAction.Skip;
        }
        if (outcome?.code) {
            this.planeKey = undefined;
            // Newer data follows a cancelled calculation.
            const isCancelled = outcome.code === CARTA.ErrorCode.ERROR_CANCELLED;
            this.answeredPlaneKey = isCancelled ? undefined : key;
            this.failure = isCancelled ? undefined : outcome;
            return PartAction.Clear;
        }
        if (!part) {
            this.planeKey = key;
            this.answeredPlaneKey = key;
            this.failure = undefined;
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
