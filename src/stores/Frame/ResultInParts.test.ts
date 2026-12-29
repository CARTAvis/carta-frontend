import {CARTA} from "carta-protobuf";
import {autorun} from "mobx";

import "stores";

import {PartAction, ResultInParts} from "./ResultInParts";

describe("ResultInParts", () => {
    const partOf = (channel: number, part: number, code?: CARTA.ErrorCode) => ({plane: {fileId: 0, channel, stokes: {index: 0}}, part, outcome: code === undefined ? undefined : {code}});

    test.each([
        [
            "adds the parts of a plane, and starts anew with the first part of another one",
            [partOf(1, 0), partOf(1, 1), partOf(2, 0), partOf(1, 2), partOf(2, 1)],
            [PartAction.Replace, PartAction.Append, PartAction.Replace, PartAction.Skip, PartAction.Append]
        ],
        [
            "keeps the new data when the cancel of the earlier plane comes late",
            [partOf(1, 0), partOf(2, 0), partOf(1, 1, CARTA.ErrorCode.ERROR_CANCELLED), partOf(2, 1)],
            [PartAction.Replace, PartAction.Replace, PartAction.Skip, PartAction.Append]
        ],
        ["clears the data when its own calculation is cancelled or fails", [partOf(1, 0), partOf(1, 1, CARTA.ErrorCode.ERROR_CANCELLED), partOf(1, 2)], [PartAction.Replace, PartAction.Clear, PartAction.Skip]],
        ["clears the data of the earlier plane when the new one fails at once", [partOf(1, 0), partOf(2, 0, CARTA.ErrorCode.ERROR_OUT_OF_MEMORY)], [PartAction.Replace, PartAction.Clear]]
    ])("%s", (_name, parts, actions) => {
        const result = new ResultInParts();
        expect(parts.map(part => result.accept(part))).toEqual(actions);
    });

    test("is answered by the first part or a failure of what was asked for last, not by a cancel", () => {
        const plane = {fileId: 0, channel: 1, stokes: 0};
        const result = new ResultInParts();
        expect(result.isAnswered(plane)).toBe(false);
        result.accept(partOf(1, 0));
        expect([result.isAnswered(plane), result.isAnswered({...plane, channel: 2})]).toEqual([true, false]);

        result.expectNew();
        // What still comes of the earlier calculation
        result.accept(partOf(1, 1));
        expect(result.isAnswered(plane)).toBe(false);
        result.accept(partOf(1, 2, CARTA.ErrorCode.ERROR_CANCELLED));
        expect(result.isAnswered(plane)).toBe(false);
        result.accept(partOf(1, 0, CARTA.ErrorCode.ERROR_OUT_OF_MEMORY));
        expect(result.isAnswered(plane)).toBe(true);
    });

    test("tells its observers when the data has come", () => {
        const plane = {fileId: 0, channel: 1, stokes: 0};
        const result = new ResultInParts();
        const seen: boolean[] = [];
        const dispose = autorun(() => seen.push(result.isAnswered(plane)));
        result.accept(partOf(1, 0));
        result.expectNew();
        result.accept(partOf(1, 0));
        dispose();
        expect(seen).toEqual([false, true, false, true]);
    });
});
