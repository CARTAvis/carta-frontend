/** A worker that decompresses tiles */
export default class ZFPWorker {
    constructor() {
        return new Worker(new URL("./zfpWorker.ts", import.meta.url));
    }
}
