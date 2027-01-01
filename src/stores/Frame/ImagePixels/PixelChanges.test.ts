import {rs} from "@rstest/core";
import {type CARTA} from "carta-protobuf";

import {Deferred} from "services";

import type {AxisPositions} from "../AxisPlaces/axisPositions";

import {withPlanes} from "./planes.fixture";

describe("the pixels of an image", () => {
    let frame: ReturnType<typeof withPlanes>;
    let sent: {place: number | undefined; answer: Deferred<CARTA.SetAxisPositionsAck.$Properties>}[];
    let isAvailable: boolean;
    const show = rs.fn();
    const sender = {
        send: (wanted: AxisPositions) => {
            const answer = new Deferred<CARTA.SetAxisPositionsAck.$Properties>();
            sent.push({place: wanted.get(5), answer});
            return answer.promise;
        },
        show,
        isAvailable: () => isAvailable
    };
    const flush = () => new Promise(resolve => setTimeout(resolve));
    const goTo = (index: number, axis = 5) => {
        frame.pixelChanges.choose({axisPositions: new Map([...frame.chosen.pixels.axisPositions, [axis, index]])});
        return frame.pixelChanges.send("axisPositions", sender);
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

    test("go to the last place that is chosen during a request", async () => {
        const moves = [3, 4, 5].map(index => goTo(index));
        expect(places()).toEqual([5, 3, 2]);
        expect(frame.isChangingPixels).toBe(true);
        expect(sent.map(({place}) => place)).toEqual([3]);

        sent[0].answer.resolve({});
        await flush();
        expect(places()).toEqual([5, 5, 3]);
        expect(sent.map(({place}) => place)).toEqual([3, 5]);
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

    test("have masks that change on their own, next to a place, and only then is the request for them noted", async () => {
        const masks = [{stokes: 0, min: 1, isInsideHidden: false}];
        const moved = goTo(3);
        frame.pixelChanges.choose({masks});
        const masksAtSending: unknown[] = [];
        const isSet = new Deferred<number>();
        const masked = frame.pixelChanges.send("masks", {
            send: () => {
                masksAtSending.push(frame.requested.pixels.masks);
                return isSet.promise;
            },
            show,
            isAvailable: () => true
        });
        expect([masksAtSending, frame.requested.pixels.masks]).toEqual([[[]], masks]);
        isSet.reject(new Error("no memory"));
        await expect(masked).rejects.toThrow("no memory");
        expect([frame.chosen.pixels.masks, frame.requested.pixels.masks, places()]).toEqual([[], [], [3, 3, 2]]);
        sent[0].answer.resolve({});
        await moved;
        expect(places()).toEqual([3, 3, 3]);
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
        frame.pixelChanges.renew();
        expect(frame.backendPixels).not.toBe(before);
        expect([places(), frame.isChangingPixels]).toEqual([[3, 3, 2], true]);
        sent[0].answer.resolve({});
        await moved;
        expect([places(), frame.isChangingPixels, sent.length]).toEqual([[3, 3, 3], false, 1]);
    });
});
