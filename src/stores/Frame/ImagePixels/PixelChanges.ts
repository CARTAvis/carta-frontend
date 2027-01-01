import {isEqual} from "lodash";
import {action, makeObservable, runInAction} from "mobx";

import type {FrameStore} from "../FrameStore";

import {type Pixels, PixelsOfImage, type PixelState} from "./imagePixels";

/** The masks or the places. Each has its own message, so each changes on its own. */
type Part = keyof PixelState;

/** What `PixelChanges.send` needs from the session */
interface PixelSender<K extends Part, T> {
    /** Tells the backend the new masks or places. The second argument has those that it has now. */
    send: (wanted: PixelState[K], current: PixelState[K]) => Promise<T>;
    /** Shows the image with the pixels that the backend has now. */
    show: (answer: T) => void;
    /** Whether the backend has the image. After a lost connection, the image is opened again with the pixels that the user chose. */
    isAvailable: () => boolean;
}

/** Changes the pixels of an image: what the user chose, what the backend was told, and what it has. */
export class PixelChanges {
    private ofFile: PixelsOfImage;
    private readonly sending = new Map<Part, Promise<void>>();

    constructor(private readonly frame: FrameStore) {
        this.ofFile = new PixelsOfImage(frame);
        makeObservable(this);
    }

    /** Returns these pixels of the file as it is now. */
    of(state: PixelState): Pixels {
        return this.ofFile.of(state);
    }

    /** Whether the backend does not have the chosen masks or places yet. */
    isDue(part: Part): boolean {
        const {chosen, backendPixels} = this.frame;
        return !isEqual(chosen.pixels[part], backendPixels[part]);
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

    /** Makes all pixels others, because what came last can be of others. The shown plane has to arrive again. */
    renew() {
        this.replaceBy(new PixelsOfImage(this.frame, this.ofFile.fileVersion));
    }

    /** The file can have other contents now. The shown plane has to arrive again. */
    renewFile() {
        this.replaceBy(new PixelsOfImage(this.frame));
    }

    @action private replaceBy(pixelsOfImage: PixelsOfImage) {
        const {frame} = this;
        this.ofFile = pixelsOfImage;
        frame.backendPixels = this.of(frame.backendPixels);
        this.choose({});
        this.request({});
    }

    /**
     * Brings the backend to the chosen masks or places. Only one request for them runs at a time. What is chosen meanwhile waits, and
     * only the last choice is sent.
     *
     * @returns a promise that ends when the backend has the last choice. It fails with the error of the backend, and then the image goes
     * back to what the backend has.
     */
    send<K extends Part, T>(part: K, sender: PixelSender<K, T>): Promise<void> {
        if (!this.sending.has(part) && this.isDue(part) && sender.isAvailable()) {
            this.sending.set(part, this.sendUntilThere(part, sender));
        }
        return this.sending.get(part) ?? Promise.resolve();
    }

    private request(change: Partial<PixelState>) {
        const {requested} = this.frame;
        this.frame.requested = {...requested, pixels: this.of({...requested.pixels, ...change})};
    }

    private async sendUntilThere<K extends Part, T>(part: K, {send, show, isAvailable}: PixelSender<K, T>): Promise<void> {
        const {frame} = this;
        try {
            while (this.isDue(part) && isAvailable()) {
                const wanted = frame.chosen.pixels[part];
                try {
                    const answer = await runInAction(() => {
                        const sent = send(wanted, frame.backendPixels[part]);
                        // What sees this can send a request for the new pixels, so it comes after the message.
                        this.request({[part]: wanted});
                        return sent;
                    });
                    // In one step, so that nothing asks for the new pixels before `show` does
                    runInAction(() => {
                        this.confirm({[part]: wanted});
                        if (isAvailable()) {
                            show(answer);
                        }
                    });
                } catch (error) {
                    if (!isAvailable()) {
                        return;
                    }
                    const isLast = isEqual(frame.chosen.pixels[part], wanted);
                    const current = {[part]: frame.backendPixels[part]};
                    // A calculation that was asked for meanwhile has the old pixels.
                    this.ofFile.forget(frame.requested.pixels);
                    runInAction(() => {
                        this.request(current);
                        if (isLast) {
                            this.choose(current);
                        }
                    });
                    if (isLast) {
                        throw error;
                    }
                }
            }
        } finally {
            this.sending.delete(part);
        }
    }
}
