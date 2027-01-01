import type {CARTA} from "carta-protobuf";
import {action, makeObservable, runInAction} from "mobx";

import type {AxisPositions} from "../AxisPlaces/axisPositions";
import type {FrameStore} from "../FrameStore";

import {type Pixels, PixelsOfImage, type PixelState} from "./imagePixels";

/** What `PixelChanges.send` needs from the session */
interface PixelMover {
    /** Tells the backend the places on the axes that change. */
    send: (positions: AxisPositions) => Promise<CARTA.SetAxisPositionsAck.$Properties>;
    /** Shows the image with the pixels that the backend has now. */
    show: (answer: CARTA.SetAxisPositionsAck.$Properties) => void;
    /** Whether the backend has the image. After a lost connection, the image is opened again with the pixels that the user chose. */
    isAvailable: () => boolean;
}

/** Changes the pixels of an image: what the user chose, what the backend was told, and what it has. */
export class PixelChanges {
    private ofFile: PixelsOfImage;
    private sending: Promise<void> | undefined;

    constructor(private readonly frame: FrameStore) {
        this.ofFile = new PixelsOfImage(frame);
        makeObservable(this);
    }

    /** Returns these pixels of the file as it is now. */
    of(state: PixelState): Pixels {
        return this.ofFile.of(state);
    }

    /** Notes what the user chose. `send` tells the backend. */
    @action choose(change: Partial<PixelState>) {
        const {chosen} = this.frame;
        this.frame.chosen = {...chosen, pixels: this.of({...chosen.pixels, ...change})};
    }

    /** The backend has these pixels now, such as after it has opened the image again. */
    @action confirm(change: Partial<PixelState>) {
        const {backendPixels} = this.frame;
        this.request(change);
        this.frame.backendPixels = this.of({...backendPixels, ...change});
    }

    /** The file can be another one now. So all pixels are others, and the shown plane has to arrive again. */
    @action forgetFile() {
        const {frame} = this;
        this.ofFile = new PixelsOfImage(frame);
        frame.backendPixels = this.of(frame.backendPixels);
        this.choose({});
        this.request({});
    }

    /**
     * Brings the backend to the chosen pixels. Only one request runs at a time. What is chosen meanwhile waits, and only the last choice
     * is sent.
     *
     * @returns a promise that ends when the backend has the last choice. It fails with the error of the backend, and then the image goes
     * back to the pixels that the backend has.
     */
    send(mover: PixelMover): Promise<void> {
        if (!this.sending && this.frame.isChangingPixels && mover.isAvailable()) {
            this.sending = this.sendUntilThere(mover);
        }
        return this.sending ?? Promise.resolve();
    }

    private request(change: Partial<PixelState>) {
        const {requested} = this.frame;
        this.frame.requested = {...requested, pixels: this.of({...requested.pixels, ...change})};
    }

    private async sendUntilThere({send, show, isAvailable}: PixelMover): Promise<void> {
        const {frame} = this;
        try {
            while (frame.isChangingPixels && isAvailable()) {
                const {axisPositions} = frame.chosen.pixels;
                runInAction(() => this.request({axisPositions}));
                try {
                    const answer = await send(new Map([...axisPositions].filter(([axis, index]) => frame.backendPixels.axisPositions.get(axis) !== index)));
                    // In one step, so that nothing asks for the new pixels before `show` does
                    runInAction(() => {
                        this.confirm({axisPositions});
                        if (isAvailable()) {
                            show(answer);
                        }
                    });
                } catch (error) {
                    if (!isAvailable()) {
                        return;
                    }
                    const isLast = frame.chosen.pixels === this.of({...frame.chosen.pixels, axisPositions});
                    runInAction(() => {
                        this.request(frame.backendPixels);
                        if (isLast) {
                            this.choose(frame.backendPixels);
                        }
                    });
                    if (isLast) {
                        throw error;
                    }
                }
            }
        } finally {
            this.sending = undefined;
        }
    }
}
