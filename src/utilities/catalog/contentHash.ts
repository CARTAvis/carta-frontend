import {type CARTA} from "carta-protobuf";
import type {ProcessedColumnData} from "utilities";

/** Scratch space for reading the raw bits of a number, shared because folding one in never yields. */
const NUMBER_BUFFER = new ArrayBuffer(8);
const NUMBER_AS_FLOAT = new Float64Array(NUMBER_BUFFER);
const NUMBER_AS_INTS = new Uint32Array(NUMBER_BUFFER);

/**
 * A running digest, kept as two 32-bit halves so that folding a value in stays integer arithmetic.
 * Adapted from cyrb53.
 */
class ContentHash {
    private static readonly Separator = 0x1f;

    private h1 = 0xdeadbeef;
    private h2 = 0x41c6ce57;

    /** Fold one value in, followed by a separator so that "ab" + "c" and "a" + "bc" differ. */
    add(value: string): void {
        for (let i = 0; i < value.length; i++) {
            this.fold(value.charCodeAt(i));
        }
        this.separate();
    }

    /**
     * Fold a number in by its raw bits. Most of a catalog is numeric, and converting each value to
     * a string first costs several times as much as the hashing itself.
     */
    addNumber(value: number): void {
        NUMBER_AS_FLOAT[0] = value;
        this.fold(NUMBER_AS_INTS[0]);
        this.fold(NUMBER_AS_INTS[1]);
        this.separate();
    }

    private fold(value: number): void {
        this.h1 = Math.imul(this.h1 ^ value, 2654435761);
        this.h2 = Math.imul(this.h2 ^ value, 1597334677);
    }

    private separate(): void {
        this.h1 = Math.imul(this.h1 ^ ContentHash.Separator, 2246822507);
        this.h2 = Math.imul(this.h2 ^ ContentHash.Separator, 3266489909);
    }

    get digest(): string {
        const h1 = Math.imul(this.h1 ^ (this.h1 >>> 16), 2246822507) ^ Math.imul(this.h2 ^ (this.h2 >>> 13), 3266489909);
        const h2 = Math.imul(this.h2 ^ (this.h2 >>> 16), 2246822507) ^ Math.imul(this.h1 ^ (this.h1 >>> 13), 3266489909);
        return (h2 >>> 0).toString(16).padStart(8, "0") + (h1 >>> 0).toString(16).padStart(8, "0");
    }
}

/**
 * A short digest of everything a catalog holds: the names of its columns, and every value in each
 * of them.
 *
 * An online catalog is not stored in a workspace, it is queried again, so what comes back can
 * differ from what was saved even when it has just as many rows. Comparing digests tells those
 * apart. It is a fingerprint for that comparison only: not a checksum against corruption, and not
 * meant to match anything computed outside CARTA.
 */
export function hashCatalogContent(catalogHeader: Array<CARTA.CatalogHeader>, catalogData: Map<number, ProcessedColumnData>): string {
    const hash = new ContentHash();

    // Each column goes in with its own name, and the columns are taken in name order rather than in
    // the order the result happens to put them. A name and a set of values say nothing apart:
    // folding the names in on their own leaves a result that swapped two names over otherwise
    // unchanged columns looking identical, and one that returned the same columns at other column
    // indices looking changed. Which index a column arrived at is not part of what a catalog holds,
    // so it only breaks ties between columns of the same name.
    const columns = catalogHeader.filter(header => !!header.name).sort((a, b) => compareColumnNames(a.name as string, b.name as string) || a.columnIndex - b.columnIndex);

    for (const header of columns) {
        const data = catalogData.get(header.columnIndex)?.data as ArrayLike<string | number | boolean | null | undefined> | null | undefined;
        const length = data?.length ?? 0;
        hash.add(header.name as string);
        hash.addNumber(length);
        for (let i = 0; i < length; i++) {
            const value = data?.[i];
            if (typeof value === "number") {
                hash.addNumber(value);
            } else {
                hash.add(value === null || value === undefined ? "" : String(value));
            }
        }
    }

    return hash.digest;
}

/**
 * A short digest of the first rows of some columns of a catalog. A workspace saves it with a row
 * selection, so that a restore can tell whether the rows up to the last selected row are still the
 * same rows.
 *
 * @param columnNames - the columns to take, by name.
 * @param rowCount - the number of rows to take, from the first row.
 * @returns the digest, or undefined when a column is missing or holds fewer rows.
 */
export function hashCatalogRows(catalogHeader: Array<CARTA.CatalogHeader>, catalogData: Map<number, ProcessedColumnData>, columnNames: string[], rowCount: number): string | undefined {
    const hash = new ContentHash();
    hash.addNumber(rowCount);
    for (const name of [...columnNames].sort(compareColumnNames)) {
        const header = catalogHeader.find(candidate => candidate.name === name);
        const data = header ? (catalogData.get(header.columnIndex)?.data as ArrayLike<string | number | boolean | null | undefined> | null | undefined) : undefined;
        if (!data || data.length < rowCount) {
            return undefined;
        }
        hash.add(name);
        for (let i = 0; i < rowCount; i++) {
            const value = data[i];
            if (typeof value === "number") {
                hash.addNumber(value);
            } else {
                hash.add(value === null || value === undefined ? "" : String(value));
            }
        }
    }
    return hash.digest;
}

/** Returns the names of the columns that hold at least `rowCount` rows, in name order. */
export function catalogColumnsHolding(catalogHeader: Array<CARTA.CatalogHeader>, catalogData: Map<number, ProcessedColumnData>, rowCount: number): string[] {
    const names = catalogHeader.filter(header => !!header.name && (catalogData.get(header.columnIndex)?.data?.length ?? 0) >= rowCount).map(header => header.name as string);
    return [...new Set(names)].sort(compareColumnNames);
}

function compareColumnNames(a: string, b: string): number {
    return a < b ? -1 : a > b ? 1 : 0;
}
