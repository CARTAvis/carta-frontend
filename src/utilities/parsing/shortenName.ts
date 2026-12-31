interface Part {
    text: string;
    start: number;
    /** Whether the part says something by itself, such as "band3". Then it has a letter and a digit, or only letters. */
    isClear: boolean;
}

/** Splits a name at its separators. A point between two digits stays in its part, such as in "robust0.5". */
function partsOf(name: string): Part[] {
    return [...name.matchAll(/(?:[^\s._\-+]|(?<=\d)\.(?=\d))+/g)].map(match => ({text: match[0], start: match.index, isClear: /[^\d.]/.test(match[0])}));
}

/** Returns which parts of a name another name does not have in the same order, or undefined if the names have less than half of the parts of the longer name in common. */
function differentParts(parts: Part[], other: Part[]): number[] | undefined {
    // lengths[i][j] is the number of common parts from part i of the name and from part j of the other name.
    const lengths = Array.from({length: parts.length + 1}, () => new Array<number>(other.length + 1).fill(0));
    for (let i = parts.length - 1; i >= 0; i--) {
        for (let j = other.length - 1; j >= 0; j--) {
            lengths[i][j] = parts[i].text === other[j].text ? lengths[i + 1][j + 1] + 1 : Math.max(lengths[i + 1][j], lengths[i][j + 1]);
        }
    }
    if (2 * lengths[0][0] < Math.max(parts.length, other.length)) {
        return undefined;
    }
    const different: number[] = [];
    for (let i = 0, j = 0; i < parts.length;) {
        if (j < other.length && parts[i].text === other[j].text) {
            i++;
            j++;
        } else if (j < other.length && lengths[i][j + 1] >= lengths[i + 1][j]) {
            j++;
        } else {
            different.push(i++);
        }
    }
    return different;
}

/** Returns the ranges of a name that tell it from similar names. The range that tells it from the most names is first. */
export function distinctRanges(name: string, others: readonly string[]): [number, number][] {
    const parts = partsOf(name);
    const counts = new Map<number, number>();
    for (const other of new Set(others)) {
        if (other !== name) {
            differentParts(parts, partsOf(other))?.forEach(i => counts.set(i, (counts.get(i) ?? 0) + 1));
        }
    }
    return [...counts]
        .sort(([i, countI], [j, countJ]) => countJ - countI || i - j)
        .map(([i]) => {
            // A number needs the word before it, such as "band_3".
            const first = !parts[i].isClear && parts[i - 1]?.isClear ? parts[i - 1] : parts[i];
            return [first.start, parts[i].start + parts[i].text.length];
        });
}

/**
 * Shortens a name until it fits, with "…" for each part that is left out. The parts in `ranges` stay as long as they fit, the first
 * ones before the others. The rest of the place goes to the start and to the end of the name.
 */
export function shortenName(name: string, ranges: readonly [number, number][], fits: (text: string) => boolean): string {
    if (fits(name)) {
        return name;
    }
    const textOf = (kept: readonly [number, number][]) => {
        let text = "";
        let end = 0;
        for (const [from, to] of [...kept].sort(([a], [b]) => a - b)) {
            // The sign "…" is not shorter than one character.
            if (from > end + 1) {
                text += "…";
            } else {
                text += name.slice(end, Math.max(end, from));
            }
            text += name.slice(Math.max(from, end), to);
            end = Math.max(end, to);
        }
        return end >= name.length - 1 ? text + name.slice(end) : text + "…";
    };

    let kept: [number, number][] = [];
    for (const range of ranges) {
        if (fits(textOf([...kept, range]))) {
            kept = [...kept, range];
        }
    }
    // Two of three characters are at the start. The end has its whole last part, such as "fits", or nothing.
    const lastLength = name.length - (partsOf(name).at(-1)?.start ?? 0);
    const withEnds = (length: number) => {
        const endLength = Math.floor(length / 3) < lastLength ? 0 : Math.floor(length / 3);
        return textOf([[0, length - endLength], ...kept, [name.length - endLength, name.length]]);
    };
    let shortest = 0;
    let longest = name.length;
    while (shortest < longest) {
        const middle = Math.ceil((shortest + longest) / 2);
        if (fits(withEnds(middle))) {
            shortest = middle;
        } else {
            longest = middle - 1;
        }
    }
    return withEnds(shortest);
}
