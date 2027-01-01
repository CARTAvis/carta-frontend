import {rs} from "@rstest/core";
import {type CARTA} from "carta-protobuf";

import {Deferred} from "services";

import type {AxisPositions} from "../AxisPlaces/axisPositions";

import {withPlanes} from "./planes.fixture";

describe("the pixels of an image", () => {
    let frame: ReturnType<typeof withPlanes>;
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
    const goTo = (index: number, axis = 5) => {
        frame.pixelChanges.choose({axisPositions: new Map([...frame.chosen.pixels.axisPositions, [axis, index]])});
        return frame.pixelChanges.send(mover);
    };
    /** The place on the axis 5 that the user chose, that the backend was told last, and that it has */
    const places = () => [frame.chosen.pixels, frame.requested.pixels, frame.backendPixels].map(({axisPositions}) => axisPositions.get(5));

    beforeEach(() => {
        frame = withPlanes(
            {},
            {
                axisPositions: new Map([
                    [5, 2],
                    [6, 0]
                ])
            }
        );
        sent = [];
        isAvailable = true;
        show.mockClear();
    });

    test("go to the last place that is chosen during a request, and only the axes that change are sent", async () => {
        const moves = [3, 4, 5].map(index => goTo(index));
        expect(places()).toEqual([5, 3, 2]);
        expect(frame.isChangingPixels).toBe(true);
        expect(sent.map(({positions}) => positions)).toEqual([[[5, 3]]]);

        sent[0].answer.resolve({});
        await flush();
        expect(places()).toEqual([5, 5, 3]);
        expect(sent.map(({positions}) => positions)).toEqual([[[5, 3]], [[5, 5]]]);
        sent[1].answer.resolve({beamTable: []});
        await Promise.all(moves);
        expect([places(), frame.isChangingPixels, show.mock.calls]).toEqual([[5, 5, 5], false, [[{}], [{beamTable: []}]]]);
    });

    test("go back when the backend refuses a place, unless another one is chosen already", async () => {
        const refused = goTo(3);
        sent[0].answer.reject(new Error("no such file"));
        await expect(refused).rejects.toThrow("no such file");
        expect([places(), frame.isChangingPixels]).toEqual([[2, 2, 2], false]);

        const moved = goTo(3);
        void goTo(4);
        sent[1].answer.reject(new Error("no such file"));
        await flush();
        sent[2].answer.resolve({});
        await moved;
        expect(places()).toEqual([4, 4, 4]);
    });

    test("stay the chosen ones when the connection ends, for when the image is opened again", async () => {
        const moved = goTo(3);
        isAvailable = false;
        sent[0].answer.reject(new Error("The connection to the server was lost"));
        await moved;
        await goTo(1, 6);
        expect(sent).toHaveLength(1);
        expect(Array.from(frame.chosen.pixels.axisPositions)).toEqual([
            [5, 3],
            [6, 1]
        ]);
        frame.pixelChanges.confirm(frame.chosen.pixels);
        expect([frame.isChangingPixels, places()]).toEqual([false, [3, 3, 3]]);
    });

    test("are others when the file can be another one, also during a request", async () => {
        const before = frame.backendPixels;
        const moved = goTo(3);
        frame.pixelChanges.forgetFile();
        expect(frame.backendPixels).not.toBe(before);
        expect([places(), frame.isChangingPixels]).toEqual([[3, 3, 2], true]);
        sent[0].answer.resolve({});
        await moved;
        expect([places(), frame.isChangingPixels, sent.length]).toEqual([[3, 3, 3], false, 1]);
    });
});
