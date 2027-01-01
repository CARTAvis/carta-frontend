import type {CARTA} from "carta-protobuf";

/** The places on some axes of an image, by the number of the axis. Both count from 0, and the axes are in the order of the file. */
export type AxisPositions = ReadonlyMap<number, number>;

/** The axes with more than one place that an image neither shows nor steps through, by their number, such as the time of a cube with the axes RA, DEC, FREQ and TIME */
export type PlaceAxes = ReadonlyMap<number, CARTA.ImageAxis.$Properties>;

export function placeAxesOf(description: CARTA.ImageDescription.$Properties | null | undefined): PlaceAxes {
    const selected = description?.selectedAxes;
    if (!selected) {
        return new Map();
    }
    const used = [selected.x ?? 0, selected.y ?? 0, selected.channel, selected.stokes];
    return new Map((description.axes ?? []).map((axis, index) => [index, axis] as const).filter(([index, {length}]) => (length ?? 0) > 1 && !used.includes(index)));
}

/** Returns the places that an image was opened at. */
export function openedPositionsOf(description: CARTA.ImageDescription.$Properties | null | undefined): AxisPositions {
    const opened = new Map((description?.selectedAxes?.positions ?? []).map(({axis, index}) => [axis ?? 0, index ?? 0]));
    return new Map(Array.from(placeAxesOf(description).keys(), axis => [axis, opened.get(axis) ?? 0]));
}

/** @throws an error when an axis or a place does not exist */
export function checkPositions(positions: AxisPositions, axes: PlaceAxes) {
    positions.forEach((index, axis) => {
        const length = axes.get(axis)?.length;
        if (!length) {
            throw new Error(`Axis ${axis} of the image has no other places to choose`);
        }
        if (!Number.isInteger(index) || index < 0 || index >= length) {
            throw new Error(`Axis ${axis} of the image has the places 0 to ${length - 1}, but not ${index}`);
        }
    });
}

export function axisPositionMessagesOf(positions: AxisPositions): CARTA.AxisPosition.$Properties[] {
    return Array.from(positions, ([axis, index]) => ({axis, index}));
}
