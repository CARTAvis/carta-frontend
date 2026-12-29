import type {CARTA} from "carta-protobuf";
import {isEqual} from "lodash";
import {action, computed, makeObservable, observable, runInAction} from "mobx";

/** The places on some axes of an image, by the number of the axis. Both count from 0, and the axes are in the order of the file. */
export type AxisPositions = ReadonlyMap<number, number>;

/** What `AxisPlaces.move` needs from the image */
interface Mover {
    /** Tells the backend the places on the axes that change. */
    send: (positions: AxisPositions) => Promise<CARTA.SetAxisPositionsAck.$Properties>;
    /** Shows the image at the places that `shown` has now. */
    show: (answer: CARTA.SetAxisPositionsAck.$Properties) => void;
    /** Whether the backend has the image. After a lost connection, the image is opened again with the places that the user chose. */
    isAvailable: () => boolean;
}

/** Whether there is anything to choose on the axes that an image neither shows nor steps through. */
function fixedAxesOf(description: CARTA.ImageDescription.$Properties | null | undefined): Map<number, CARTA.ImageAxis.$Properties> {
    const selected = description?.selectedAxes;
    if (!selected) {
        return new Map();
    }
    const used = [selected.x ?? 0, selected.y ?? 0, selected.channel, selected.stokes];
    return new Map((description.axes ?? []).map((axis, index) => [index, axis] as const).filter(([index, {length}]) => (length ?? 0) > 1 && !used.includes(index)));
}

/** The places of an image on the axes that it neither shows nor steps through, such as the time of a cube with the axes RA, DEC, FREQ and TIME. */
export class AxisPlaces {
    /** The places that the user chose. They change at once. */
    @observable.ref required: AxisPositions;
    /** The places of the pixels that the image has. They change with the answer of the backend. */
    @observable.ref shown: AxisPositions;
    /** The places that the backend was told last. A calculation that starts now is of these. */
    sent: AxisPositions;
    private moving: Promise<void> | undefined;

    constructor(private readonly getDescription: () => CARTA.ImageDescription.$Properties | null | undefined) {
        const saved = new Map((getDescription()?.selectedAxes?.positions ?? []).map(({axis, index}) => [axis ?? 0, index ?? 0]));
        this.required = this.shown = this.sent = new Map(Array.from(fixedAxesOf(getDescription()).keys(), axis => [axis, saved.get(axis) ?? 0]));
        makeObservable(this);
    }

    /** The axes with more than one place, by their number */
    @computed get axes(): ReadonlyMap<number, CARTA.ImageAxis.$Properties> {
        return fixedAxesOf(this.getDescription());
    }

    /** Whether the backend does not have the chosen places yet. */
    @computed get isMoving(): boolean {
        return !isEqual(this.required, this.shown);
    }

    /** The shown places as a text, to tell the pixels of one place from those of another */
    @computed get placeKey(): string {
        return Array.from(this.shown, ([axis, index]) => `${axis}:${index}`).join();
    }

    /** What the axes are used for, with the chosen places, to open the image again. Undefined if the backend does not say it. */
    get selection(): CARTA.ImageAxesSelection.$Properties | undefined {
        const selected = this.getDescription()?.selectedAxes;
        return selected ? {...selected, positions: axisPositionMessagesOf(this.required)} : undefined;
    }

    /**
     * Goes to other places. An axis that is left out stays where it is. Only one request runs at a time. Places that are chosen
     * meanwhile wait, and only the last ones are sent.
     *
     * @returns a promise that ends when the image has the last chosen places. It fails with the error of the backend, and then the image
     * goes back to the places that it has.
     * @throws an error when an axis or a place does not exist. Then nothing has changed.
     */
    @action move(positions: AxisPositions, mover: Mover): Promise<void> {
        positions.forEach((index, axis) => {
            const length = this.axes.get(axis)?.length;
            if (!length) {
                throw new Error(`Axis ${axis} of the image has no other places to choose`);
            }
            if (!Number.isInteger(index) || index < 0 || index >= length) {
                throw new Error(`Axis ${axis} of the image has the places 0 to ${length - 1}, but not ${index}`);
            }
        });
        this.required = new Map([...this.required, ...positions]);
        this.moving ??= this.sendUntilThere(mover).finally(() => (this.moving = undefined));
        return this.moving;
    }

    /** The backend has opened the image again with these places. */
    @action confirm(positions: AxisPositions) {
        this.shown = this.sent = positions;
    }

    private async sendUntilThere({send, show, isAvailable}: Mover): Promise<void> {
        while (this.isMoving && isAvailable()) {
            const target = this.required;
            this.sent = target;
            try {
                const answer = await send(new Map([...target].filter(([axis, index]) => this.shown.get(axis) !== index)));
                // In one step, so that nothing asks for the pixels of the new place before `show` does
                runInAction(() => {
                    this.shown = target;
                    if (isAvailable()) {
                        show(answer);
                    }
                });
            } catch (error) {
                if (!isAvailable()) {
                    return;
                }
                this.sent = this.shown;
                if (this.required === target) {
                    this.goBack();
                    throw error;
                }
            }
        }
    }

    @action private goBack() {
        this.required = this.shown;
    }
}

export function axisPositionMessagesOf(positions: AxisPositions): CARTA.AxisPosition.$Properties[] {
    return Array.from(positions, ([axis, index]) => ({axis, index}));
}
