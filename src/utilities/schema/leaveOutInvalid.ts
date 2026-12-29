import type {ErrorObject, ValidateFunction} from "ajv";

/** A value that is left out, because the schema does not allow it. */
export interface LeftOutValue {
    /** Where the value was, such as `files[0].contourConfig.levels`. */
    path: string;
    value: unknown;
    /** What the schema wants, such as `must be <= 30`. */
    reason: string;
}

type Keys = (string | number)[];

/** Returns the keys of a path of Ajv, such as `/files/0/hdu`. */
function keysOf(root: unknown, instancePath: string): Keys {
    let holder: any = root;
    return instancePath
        .split("/")
        .slice(1)
        .map(part => {
            const name = part.replace(/~1/g, "/").replace(/~0/g, "~");
            const key = Array.isArray(holder) ? Number(name) : name;
            holder = holder?.[key];
            return key;
        });
}

/** Returns a path as the user reads it, such as `files[0].hdu`. */
function describePath(keys: Keys): string {
    return keys.map((key, i) => (typeof key === "number" ? `[${key}]` : i ? `.${key}` : key)).join("");
}

function valueAt(root: any, keys: Keys): any {
    return keys.reduce((holder, key) => holder?.[key], root);
}

/**
 * Returns the properties whose removal could correct an error, the innermost first. It stops at an item of a list: an item, such as an
 * image, is never removed, and neither is a list of such items. A list of plain values, such as contour levels, is one value.
 */
function removableProperties(root: unknown, error: ErrorObject): Keys[] {
    const keys = keysOf(root, error.instancePath);
    if (error.keyword === "additionalProperties") {
        keys.push(error.params.additionalProperty);
    }
    const value = valueAt(root, keys);
    if (typeof keys[keys.length - 1] === "number" && (value === null || typeof value !== "object")) {
        keys.pop();
    }
    const candidates: Keys[] = [];
    for (let length = keys.length; length > 0 && typeof keys[length - 1] === "string"; length--) {
        candidates.push(keys.slice(0, length));
    }
    return candidates;
}

function identityOf({instancePath, schemaPath, message}: ErrorObject): string {
    return [instancePath, schemaPath, message].join("\n");
}

/** Describes the first error of a value, such as `files[0].hdu must be string`. */
export function describeSchemaError(root: unknown, errors: ErrorObject[] | null | undefined): string {
    const [error] = errors ?? [];
    return error ? `${describePath(keysOf(root, error.instancePath)) || "it"} ${error.message}` : "";
}

/**
 * Removes the optional properties that the schema does not allow from `root`, one at a time, until it is valid. A property is removed only if
 * that corrects an error and causes no other. So something that is needed stays, and `root` is then not valid at the end.
 *
 * @returns what was removed.
 */
export function leaveOutInvalid(root: object, validate: ValidateFunction): LeftOutValue[] {
    const leftOut: LeftOutValue[] = [];
    const errorsNow = () => (validate(root) ? [] : [...(validate.errors ?? [])]);
    let errors = errorsNow();
    const removeOne = (): boolean => {
        const known = new Set(errors.map(identityOf));
        const candidates = errors.flatMap(error => removableProperties(root, error).map(keys => ({keys, reason: error.message ?? "is not valid"})));
        candidates.sort((a, b) => b.keys.length - a.keys.length);
        for (const {keys, reason} of candidates) {
            const holder = valueAt(root, keys.slice(0, -1));
            const key = keys[keys.length - 1];
            if (!holder || !(key in holder)) {
                continue;
            }
            const entries = Object.entries(holder);
            const value = holder[key];
            delete holder[key];
            const remaining = errorsNow();
            if (remaining.length < errors.length && remaining.every(error => known.has(identityOf(error)))) {
                leftOut.push({path: describePath(keys), value, reason});
                errors = remaining;
                return true;
            }
            // Put it back, in the same order.
            entries.forEach(([name]) => delete holder[name]);
            Object.assign(holder, Object.fromEntries(entries));
        }
        return false;
    };
    while (errors.length && removeOne()) {
        // The next error
    }
    return leftOut;
}

/** Returns the name of a setting that was left out, without its place in a list, which means nothing to the user. */
export function settingNameOf({path}: LeftOutValue): string {
    return path.slice(path.lastIndexOf("]") + 1).replace(/^\./, "") || path;
}

/** Returns the value that was left out, for a message. */
export function describeValue({value}: LeftOutValue): string {
    const text = JSON.stringify(value);
    return text.length > 50 ? `${text.slice(0, 50)}...` : text;
}
