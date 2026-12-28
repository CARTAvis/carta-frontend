import {type FrameStore} from "stores/Frame";

interface CacheEntry {
    /** The images that the result depends on: its own, and the one whose pixels the region is in */
    images: FrameStore[];
    value: unknown;
    bytes: number;
}

/** What an entry needs beside its numbers. The keys of large polygons count too. */
const ENTRY_BYTES = 200;

/**
 * Keeps complete results of analyses, so that the backend does not calculate them again. Each result has the key of what it was
 * calculated for. When the results need more memory than the limit, those that were not used for the longest time go first.
 */
export class AnalysisCache {
    static readonly DEFAULT_LIMIT = 256 * 1024 * 1024;

    /** In the order of their last use */
    private readonly entries = new Map<string, CacheEntry>();
    private usedBytes = 0;

    constructor(private readonly limit: number = AnalysisCache.DEFAULT_LIMIT) {}

    get size(): number {
        return this.entries.size;
    }

    get bytes(): number {
        return this.usedBytes;
    }

    get<T>(key: string): T | undefined {
        const entry = this.entries.get(key);
        if (!entry) {
            return undefined;
        }
        this.entries.delete(key);
        this.entries.set(key, entry);
        return entry.value as T;
    }

    /** Keeps a result. One that is larger than the limit is not kept. */
    set(key: string, value: unknown, images: FrameStore[]) {
        this.remove(key);
        const bytes = bytesOf(value) + 2 * key.length + ENTRY_BYTES;
        if (bytes > this.limit) {
            return;
        }
        this.entries.set(key, {images, value, bytes});
        this.usedBytes += bytes;
        for (const oldest of this.entries.keys()) {
            if (this.usedBytes <= this.limit) {
                break;
            }
            this.remove(oldest);
        }
    }

    /** Forgets the results of an image, and those of regions in its pixels. */
    clearImage(image: FrameStore) {
        for (const [key, {images}] of this.entries) {
            if (images.includes(image)) {
                this.remove(key);
            }
        }
    }

    clear() {
        this.entries.clear();
        this.usedBytes = 0;
    }

    private remove(key: string) {
        const entry = this.entries.get(key);
        if (entry) {
            this.entries.delete(key);
            this.usedBytes -= entry.bytes;
        }
    }
}

/** The memory of the numbers of a result */
function bytesOf(value: unknown): number {
    if (ArrayBuffer.isView(value)) {
        return value.byteLength;
    }
    if (Array.isArray(value) && (value.length === 0 || typeof value[0] === "number")) {
        return 8 * value.length;
    }
    if (value && typeof value === "object") {
        return Object.values(value).reduce((bytes: number, item) => bytes + bytesOf(item), 0);
    }
    return 8;
}
