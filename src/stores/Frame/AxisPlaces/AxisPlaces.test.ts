import {rs} from "@rstest/core";
import {type CARTA} from "carta-protobuf";

import {Deferred} from "services";

import {AxisPlaces, type AxisPositions} from "./AxisPlaces";

describe("AxisPlaces", () => {
    // RA, DEC, FREQ, STOKES, an axis with one pixel, TIME and BEAM
    const description = {axes: [9, 8, 5, 4, 1, 10, 3].map(length => ({length})), selectedAxes: {x: 0, y: 1, channel: 2, stokes: 3, positions: [{axis: 5, index: 2}]}};
    let sent: {positions: [number, number][]; answer: Deferred<CARTA.SetAxisPositionsAck.$Properties>}[];
    let isAvailable: boolean;
    const show = rs.fn();
    const mover = {
        send: (positions: AxisPositions) => {
            const answer = new Deferred<CARTA.SetAxisPositionsAck.$Properties>();
            sent.push({positions: Array.from(positions), answer});
            return answer.promise;
        },
        show,
        isAvailable: () => isAvailable
    };
    const flush = () => new Promise(resolve => setTimeout(resolve));

    beforeEach(() => {
        sent = [];
        isAvailable = true;
        show.mockClear();
    });

    test("has the axes with more than one place that have no other use, at the places of the backend", () => {
        const places = new AxisPlaces(() => description);
        expect(Array.from(places.shown)).toEqual([
            [5, 2],
            [6, 0]
        ]);
        expect(places.placeKey).toBe("5:2,6:0");
        expect(places.selection).toEqual({
            ...description.selectedAxes,
            positions: [
                {axis: 5, index: 2},
                {axis: 6, index: 0}
            ]
        });
        // The uses of the axes also matter without a place, such as for the sky of a turned cube.
        const {x, y, channel, stokes} = description.selectedAxes;
        for (const [other, selection] of [
            [undefined, undefined],
            [{axes: description.axes}, undefined],
            [
                {axes: description.axes.slice(0, 4), selectedAxes: {x, y, channel, stokes}},
                {x, y, channel, stokes, positions: []}
            ]
        ] as const) {
            const none = new AxisPlaces(() => other as CARTA.ImageDescription.$Properties | undefined);
            expect([none.axes.size, none.placeKey, none.selection]).toEqual([0, "", selection]);
        }
    });

    test("sends only the last of the places that are chosen during a request, and only the axes that change", async () => {
        const places = new AxisPlaces(() => description);
        const moves = [3, 4, 5].map(index => places.move(new Map([[5, index]]), mover));
        expect(places.required.get(5)).toBe(5);
        expect([places.shown.get(5), places.isMoving]).toEqual([2, true]);
        expect(sent.map(({positions}) => positions)).toEqual([[[5, 3]]]);

        sent[0].answer.resolve({});
        await flush();
        expect(places.shown.get(5)).toBe(3);
        expect(sent.map(({positions}) => positions)).toEqual([[[5, 3]], [[5, 5]]]);
        sent[1].answer.resolve({beamTable: []});
        await Promise.all(moves);
        expect([places.shown.get(5), places.isMoving, show.mock.calls]).toEqual([5, false, [[{}], [{beamTable: []}]]]);
    });

    test("goes back when the backend refuses a place, unless another one is chosen already", async () => {
        const places = new AxisPlaces(() => description);
        const refused = places.move(new Map([[5, 3]]), mover);
        sent[0].answer.reject(new Error("no such file"));
        await expect(refused).rejects.toThrow("no such file");
        expect([places.required.get(5), places.sent.get(5), places.isMoving]).toEqual([2, 2, false]);

        const moved = places.move(new Map([[5, 3]]), mover);
        void places.move(new Map([[5, 4]]), mover);
        sent[1].answer.reject(new Error("no such file"));
        await flush();
        sent[2].answer.resolve({});
        await moved;
        expect(places.shown.get(5)).toBe(4);
    });

    test("keeps the chosen place when the connection ends, for when the image is opened again", async () => {
        const places = new AxisPlaces(() => description);
        const moved = places.move(new Map([[5, 3]]), mover);
        isAvailable = false;
        sent[0].answer.reject(new Error("The connection to the server was lost"));
        await moved;
        await places.move(new Map([[6, 1]]), mover);
        expect(sent).toHaveLength(1);
        expect(places.selection?.positions).toEqual([
            {axis: 5, index: 3},
            {axis: 6, index: 1}
        ]);
        places.confirm(places.required);
        expect([places.isMoving, places.placeKey]).toEqual([false, "5:3,6:1"]);
    });

    test.each([
        [2, 1, "Axis 2 of the image has no other places"],
        [9, 0, "Axis 9 of the image has no other places"],
        [5, 10, "Axis 5 of the image has the places 0 to 9, but not 10"],
        [5, 1.5, "but not 1.5"]
    ])("refuses axis %d at %d", (axis, index, message) => {
        const places = new AxisPlaces(() => description);
        expect(() => places.move(new Map([[axis, index]]), mover)).toThrow(message);
        expect([places.isMoving, sent]).toEqual([false, []]);
    });
});
