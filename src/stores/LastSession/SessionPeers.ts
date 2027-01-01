type Message = {type: "ask" | "here"; from: string; id: string};
type Channel = Pick<BroadcastChannel, "postMessage" | "close" | "onmessage">;

/** How long another window can take to answer. One in the background is slower. */
const ANSWER_TIME = 400;
const CHECK_INTERVAL = 5000;
/** A window that did not answer this often is gone. When the whole browser closes, no window is left to notice it. */
const MAX_MISSED = 2;

/** Knows which other windows of CARTA are open in this browser. They answer each other, also at an address without HTTPS. */
export class SessionPeers {
    private readonly channel: Channel | undefined;
    /** The answers to each question that still waits */
    private readonly questions = new Set<Set<string>>();
    private readonly missed = new Map<string, number>();
    private timer: ReturnType<typeof setInterval> | undefined;

    constructor(
        private readonly ownId: string,
        channel: Channel | undefined = typeof BroadcastChannel === "undefined" ? undefined : new BroadcastChannel("carta-sessions")
    ) {
        this.channel = channel;
        if (channel) {
            channel.onmessage = ({data}: MessageEvent<Message>) => {
                if (data.type === "ask") {
                    channel.postMessage({type: "here", from: ownId, id: data.id});
                } else {
                    this.questions.forEach(answers => answers.add(data.from));
                }
            };
        }
    }

    /** Returns the IDs of the other windows that are open now. */
    async findOpen(): Promise<Set<string>> {
        const answers = new Set<string>();
        this.questions.add(answers);
        this.channel?.postMessage({type: "ask", from: this.ownId, id: this.ownId});
        await new Promise(resolve => setTimeout(resolve, ANSWER_TIME));
        this.questions.delete(answers);
        return answers;
    }

    /** Calls `onClosed` with the ID of each window that closes while this one stays open. */
    watch(onClosed: (id: string) => void): void {
        this.timer = setInterval(async () => {
            const open = await this.findOpen();
            open.forEach(id => this.missed.set(id, 0));
            for (const [id, count] of this.missed) {
                if (open.has(id)) {
                    continue;
                }
                if (count + 1 >= MAX_MISSED) {
                    this.missed.delete(id);
                    onClosed(id);
                } else {
                    this.missed.set(id, count + 1);
                }
            }
        }, CHECK_INTERVAL);
    }

    dispose(): void {
        clearInterval(this.timer);
        this.channel?.close();
    }
}
