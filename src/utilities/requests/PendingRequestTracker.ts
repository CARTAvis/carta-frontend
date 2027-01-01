import {action, makeObservable, observable} from "mobx";

/** How a tracked request ended. */
export interface RequestOutcome {
    success: boolean;
    /** Why it did not succeed. Absent when it did. */
    message?: string;
}

export interface PendingRequestTrackerOptions<TKey> {
    /** How long to wait for the next response before giving up on a request. */
    timeoutMs: number;
    /** Reported when nothing arrives within that time. */
    timeoutMessage: string;
    /** Reported when a second request for the same subject takes over from this one. */
    supersededMessage: string;
    /** Called when a request ends without succeeding, for whatever the caller has to put back. */
    onFailure?: (key: TKey) => void;
}

interface PendingRequest {
    promise: Promise<RequestOutcome>;
    /** The backend request this is waiting on, once one has been sent. */
    requestId?: number;
    resolve: (outcome: RequestOutcome) => void;
    timeout: ReturnType<typeof setTimeout>;
}

/** The ICD reserves this request ID for streams that answer no request of ours. */
const UNSOLICITED_REQUEST_ID = 0;

/**
 * Keeps track of requests whose answer arrives as a stream rather than as a reply.
 *
 * A streamed answer is not one message but a run of them, so there is no single point at which the
 * request is done: something has to notice the last one, notice when nothing arrives at all, and
 * notice when a later request for the same subject has taken over. That bookkeeping is the same
 * whatever is being asked for, so it lives here rather than in each store that asks.
 *
 * Requests are keyed by their subject — the catalog, image or region being loaded — because only
 * one request per subject is in flight at a time, and a caller waiting for one is waiting for that
 * subject rather than for a particular message.
 *
 * @typeParam TKey - what a request is about, as the caller identifies it.
 */
export class PendingRequestTracker<TKey> {
    private readonly pending = new Map<TKey, PendingRequest>();
    /**
     * The request each subject is currently being answered by, whether or not anyone is waiting.
     *
     * Kept apart from {@link pending} because the two questions are different: only some callers
     * wait for an answer, but every response has to be checked against the request that is actually
     * the current one, or a superseded request's rows overwrite the ones that replaced them.
     */
    private readonly latestRequestIds = observable.map<TKey, number>({}, {deep: false});

    constructor(private readonly options: PendingRequestTrackerOptions<TKey>) {
        makeObservable(this);
    }

    /**
     * Start waiting for an answer about one subject, taking over from whatever was waiting before.
     *
     * @returns how it ends, once it does.
     */
    public start(key: TKey): Promise<RequestOutcome> {
        // End the earlier wait, and stop accepting responses to the earlier request. Do not call
        // `onFailure`, because the new request will answer the same subject.
        this.forget(key);
        this.endPending(key, false, this.options.supersededMessage);

        let resolve!: (outcome: RequestOutcome) => void;
        const promise = new Promise<RequestOutcome>(resolver => {
            resolve = resolver;
        });
        this.pending.set(key, {promise, requestId: undefined, resolve, timeout: this.startTimeout(key)});
        return promise;
    }

    /** Whether an answer about one subject is still being waited for. */
    public isPending(key: TKey): boolean {
        return this.pending.has(key);
    }

    /** Whether a request for one subject is under way, also if nobody waits for its answer. */
    public isActive(key: TKey): boolean {
        return this.latestRequestIds.has(key);
    }

    /** How the wait for one subject ends. Resolves as success at once when nothing is waiting, even if a request is still in flight. */
    public wait(key: TKey): Promise<RequestOutcome> {
        return this.pending.get(key)?.promise ?? Promise.resolve({success: true});
    }

    /**
     * Say which backend request is answering for a subject.
     *
     * The first one to be sent is the one being waited on; a second means something else has asked
     * about the same subject, which the wait cannot outlive.
     */
    @action public attach(key: TKey, requestId: number): void {
        this.latestRequestIds.set(key, requestId);

        const pending = this.pending.get(key);
        if (!pending) {
            return;
        }
        if (pending.requestId === undefined) {
            pending.requestId = requestId;
        } else if (pending.requestId !== requestId) {
            // Only the wait ends. The subject is still being answered — by the request that has
            // just taken over, which is the one latestRequestIds was set to above.
            this.endPending(key, false, this.options.supersededMessage);
        }
    }

    /**
     * Whether a response should be acted on.
     *
     * A response is acted on only if it answers the latest request for the subject. A response with
     * no request ID, or with ID 0, is always acted on.
     */
    public accepts(key: TKey, requestId?: number): boolean {
        if (requestId === undefined || requestId === UNSOLICITED_REQUEST_ID) {
            return true;
        }
        // A request that has ended is no longer the latest: ending one either forgets the subject's
        // request or hands it to the one taking over, and request IDs are never handed out twice
        // on a connection.
        return this.latestRequestIds.get(key) === requestId;
    }

    /**
     * End the wait for a subject because the request answering it has run to completion.
     *
     * Told which request finished, unlike {@link finish}, so that a stream belonging to no request
     * of ours, or to one that has already been superseded, does not end the one still going.
     */
    public complete(key: TKey, requestId?: number): void {
        const latestRequestId = this.latestRequestIds.get(key);
        if (requestId === UNSOLICITED_REQUEST_ID && latestRequestId !== undefined) {
            return;
        }
        if (requestId !== undefined && requestId !== UNSOLICITED_REQUEST_ID && latestRequestId !== undefined && latestRequestId !== requestId) {
            return;
        }
        this.finish(key, true);
    }

    /** Note that an answer is still coming, so that the wait is not given up on. */
    public noteProgress(key: TKey): void {
        const pending = this.pending.get(key);
        if (!pending) {
            return;
        }
        clearTimeout(pending.timeout);
        pending.timeout = this.startTimeout(key);
    }

    /**
     * End the request answering a subject, with success or failure, and end the wait for it if
     * there is one.
     *
     * On failure, call `onFailure` whether or not anyone was waiting. Most requests are sent without
     * a wait, and the store they were sent for stays marked as loading until something says the
     * request is over. Nothing else will, because the subject stops being answered here. The
     * responses that would have said so are no longer read.
     */
    @action public finish(key: TKey, isSuccess: boolean, message?: string): void {
        // The subject is no longer being answered by anything, whether or not anyone was waiting:
        // a response arriving after this belongs to a request that has had its turn.
        this.forget(key);
        this.endPending(key, isSuccess, message);
        if (!isSuccess) {
            this.options.onFailure?.(key);
        }
    }

    /**
     * End the wait alone, leaving it to the caller to say what is answering the subject now.
     *
     * Nothing is put back, because something else is taking the request over rather than giving up
     * on it: what the caller is holding is for the subject, not for the wait.
     */
    private endPending(key: TKey, isSuccess: boolean, message?: string): void {
        const pending = this.pending.get(key);
        if (!pending) {
            return;
        }
        clearTimeout(pending.timeout);
        this.pending.delete(key);
        pending.resolve({success: isSuccess, message});
    }

    /**
     * Give up on every request, for a session that is not going to answer them.
     *
     * That is every subject still being answered, not only those someone is waiting for: most
     * requests are sent without a wait, and nothing else will put back what they are holding.
     */
    public failAll(message: string): void {
        for (const key of new Set([...this.pending.keys(), ...this.latestRequestIds.keys()])) {
            this.finish(key, false, message);
        }
    }

    /**
     * End every wait and forget every request, for a connection that has gone away.
     *
     * A request ID only means anything on the connection it was sent on: a closed connection has no
     * more responses to discard, and the next one starts counting its requests from the beginning,
     * so an ID kept from the old one would be taken for the answer to an unrelated later request.
     */
    @action public reset(message: string): void {
        this.failAll(message);
        this.latestRequestIds.clear();
    }

    /** Forget the latest request for a subject. This does not end a wait for the subject. Call `finish` for that. */
    @action public forget(key: TKey): void {
        this.latestRequestIds.delete(key);
    }

    private startTimeout(key: TKey): ReturnType<typeof setTimeout> {
        return setTimeout(() => this.finish(key, false, this.options.timeoutMessage), this.options.timeoutMs);
    }
}
