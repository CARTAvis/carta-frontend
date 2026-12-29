/** The path of a value in a result, such as `result.images[0]`. */
function pathOf(path: string, key: string | number): string {
    return typeof key === "number" || !/^[A-Za-z_$][\w$]*$/.test(key) ? `${path}[${JSON.stringify(key)}]` : `${path}.${key}`;
}

/** Whether an object is only a holder of values, and not something with methods, such as a store. */
function isPlainObject(value: object): boolean {
    const prototype = Object.getPrototypeOf(value);
    return prototype === null || prototype === Object.prototype;
}

/** Returns a value as plain JSON. `parents` are the objects that hold it, to find an object that holds itself. */
function plainValueOf(value: unknown, path: string, parents: object[]): unknown {
    if (value === undefined || value === null) {
        return null;
    }
    if (typeof value === "number") {
        return Number.isFinite(value) ? value : null;
    }
    if (typeof value === "string" || typeof value === "boolean") {
        return value;
    }
    if (typeof value !== "object") {
        throw new TypeError(`${path} is a ${typeof value}`);
    }
    if (parents.includes(value)) {
        throw new TypeError(`${path} holds itself`);
    }
    const holders = [...parents, value];
    const itemsOf = (items: Iterable<unknown>) => Array.from(items, (item, index) => plainValueOf(item, pathOf(path, index), holders));
    if (value instanceof Date) {
        return Number.isNaN(value.getTime()) ? null : value.toISOString();
    }
    if (Array.isArray(value) || value instanceof Set || (ArrayBuffer.isView(value) && !(value instanceof DataView))) {
        return itemsOf(value as Iterable<unknown>);
    }
    // Also the maps of MobX, which are no instances of Map
    const isMap = Object.prototype.toString.call(value) === "[object Map]";
    if (!isMap && !isPlainObject(value)) {
        throw new TypeError(`${path} is a ${value.constructor?.name || "object with methods"}`);
    }
    const entries: Iterable<[unknown, unknown]> = isMap ? (value as Map<unknown, unknown>).entries() : Object.entries(value).filter(([, item]) => item !== undefined);
    return Object.fromEntries(Array.from(entries, ([key, item]) => [String(key), plainValueOf(item, pathOf(path, String(key)), holders)]));
}

/**
 * Returns what a script made as plain JSON. A number that is not finite becomes null, a map becomes an object, and a set or a typed array
 * becomes an array.
 *
 * @throws A `TypeError` with the path of the first value that cannot be JSON, such as a store or a function.
 */
export function toPlainJson(value: unknown): unknown {
    return plainValueOf(value, "result", []);
}

/**
 * Returns the async function that runs `code`.
 *
 * @throws A `SyntaxError` when the code cannot be read.
 */
export function asyncFunctionOf(code: string): () => Promise<unknown> {
    const asyncFunction = Object.getPrototypeOf(async function () {}).constructor;
    return new asyncFunction(code);
}
