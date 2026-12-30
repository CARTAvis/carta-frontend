/** The part of a SIMBAD answer that a lookup reads. */
interface SimbadAnswer {
    metadata?: {name: string}[];
    data?: unknown[][];
}

/** Returns the ADQL query that finds the object with the name `name` in SIMBAD. */
export function simbadObjectQuery(name: string): string {
    return `SELECT basic.* FROM ident JOIN basic ON ident.oidref = basic.oid WHERE id = '${name.replace(/'/g, "''")}'`;
}

/** Returns the position of the first object in the answer to `simbadObjectQuery`, in ICRS degrees as SIMBAD sends it, or undefined when the answer has no position. */
export function simbadObjectPosition(answer: SimbadAnswer | undefined): {x: number; y: number} | undefined {
    const row = answer?.data?.[0];
    const indexOf = (name: string) => answer?.metadata?.findIndex(column => column.name === name) ?? -1;
    const ra = indexOf("ra");
    const dec = indexOf("dec");
    return row && ra >= 0 && dec >= 0 ? {x: row[ra] as number, y: row[dec] as number} : undefined;
}
