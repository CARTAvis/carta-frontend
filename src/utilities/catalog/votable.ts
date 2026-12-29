import {CARTA} from "carta-protobuf";
import type {ProcessedColumnData} from "utilities";

import {CatalogSystemType} from "enums";

export interface VotableCatalog {
    name: string;
    /** Where the catalog comes from, for the reader of the file */
    description: string;
    system: CatalogSystemType;
    /** The equinox and the epoch of the system, such as "J2000.0" */
    equinox?: string | null;
    epoch?: string | null;
    headers: readonly CARTA.CatalogHeader[];
    /** By the index of the column */
    data: ReadonlyMap<number, ProcessedColumnData>;
    /** The rows to write, as indices into the data */
    rows: readonly number[];
}

/** The names of the coordinate systems in the VOTable standard. It has none for pixels, so CARTA uses its own, which it can read again. */
const SYSTEM_NAMES: Record<CatalogSystemType, string> = {
    [CatalogSystemType.ICRS]: "ICRS",
    [CatalogSystemType.FK5]: "eq_FK5",
    [CatalogSystemType.FK4]: "eq_FK4",
    [CatalogSystemType.Ecliptic]: "ecl_FK5",
    [CatalogSystemType.Galactic]: "galactic",
    [CatalogSystemType.Pixel0]: "pix0",
    [CatalogSystemType.Pixel1]: "pix1"
};

const FLOAT_TYPES = new Map<CARTA.ColumnType, string>([
    [CARTA.ColumnType.Float, "float"],
    [CARTA.ColumnType.Double, "double"]
]);

/** The integer types of the standard, from the smallest range. It has no unsigned integers, apart from bytes. */
const INTEGER_TYPES: readonly {name: string; min: bigint; max: bigint}[] = [
    {name: "unsignedByte", min: BigInt(0), max: BigInt(255)},
    {name: "short", min: BigInt(-32768), max: BigInt(32767)},
    {name: "int", min: BigInt(-2147483648), max: BigInt(2147483647)},
    {name: "long", min: BigInt("-9223372036854775808"), max: BigInt("9223372036854775807")}
];

/** The place in the list above of the type that holds the range of a column type */
const SMALLEST_INTEGER_TYPES = new Map<CARTA.ColumnType, number>([
    [CARTA.ColumnType.Uint8, 0],
    [CARTA.ColumnType.Int8, 1],
    [CARTA.ColumnType.Int16, 1],
    [CARTA.ColumnType.Uint16, 2],
    [CARTA.ColumnType.Int32, 2],
    [CARTA.ColumnType.Uint32, 3],
    [CARTA.ColumnType.Int64, 3],
    [CARTA.ColumnType.Uint64, 3]
]);

const TEXT_TYPE = 'char" arraysize="*';

/** Escapes a text for XML, and leaves out the control characters that XML cannot have. */
function escapeXml(text: string): string {
    return (
        text
            // eslint-disable-next-line no-control-regex
            .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g, "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
    );
}

/** Writes a number so that it is read back as the same number. */
function numberText(value: number, isSinglePrecision: boolean): string {
    if (Number.isNaN(value)) {
        return "NaN";
    }
    if (!Number.isFinite(value)) {
        return value > 0 ? "+Inf" : "-Inf";
    }
    if (isSinglePrecision) {
        for (let digits = 6; digits < 9; digits++) {
            const text = Number(value.toPrecision(digits));
            if (Math.fround(text) === Math.fround(value)) {
                return String(text);
            }
        }
    }
    return Object.is(value, -0) ? "-0" : String(value);
}

interface VotableColumn {
    attributes: string;
    description: string;
    /** Returns the text of a row, which is empty for a missing value. */
    cell: (row: number) => string;
}

/** Returns the text of an integer with all of its digits. It is empty for a missing value, for which a column of integers has NaN. */
function integerText({data, wholeNumbers}: ProcessedColumnData, row: number): string {
    const value = data?.[row];
    return typeof value === "number" && Number.isFinite(value) ? (wholeNumbers?.[row] ?? BigInt(Math.trunc(value))).toString() : "";
}

/** Online catalogs have the booleans as their text. */
function booleanText(value: unknown): string {
    const text = String(value ?? "").trim();
    return /^(t|true|1)$/i.test(text) ? "T" : /^(f|false|0)$/i.test(text) ? "F" : "";
}

/** Returns the smallest type that holds the integers of a column, or text when none does. The type of an online catalog can be too small. */
function integerTypeOf(dataType: CARTA.ColumnType, column: ProcessedColumnData, rows: readonly number[]): string {
    let type = SMALLEST_INTEGER_TYPES.get(dataType) ?? 0;
    for (const row of rows) {
        const text = integerText(column, row);
        const value = text ? BigInt(text) : BigInt(0);
        while (type < INTEGER_TYPES.length && (value < INTEGER_TYPES[type].min || value > INTEGER_TYPES[type].max)) {
            type++;
        }
    }
    return INTEGER_TYPES[type]?.name ?? TEXT_TYPE;
}

/** Returns the type of a column. CARTA does not know every type of an online catalog, such as INTEGER of SIMBAD, but it has the numbers. */
function dataTypeOf(header: CARTA.CatalogHeader, {data}: ProcessedColumnData, rows: readonly number[]): CARTA.ColumnType {
    if (header.dataType !== CARTA.ColumnType.UnsupportedType) {
        return header.dataType;
    }
    const values = rows.map(row => data?.[row]).filter(value => value !== null && value !== undefined);
    if (!values.length || !values.every(value => typeof value === "number")) {
        return CARTA.ColumnType.String;
    }
    return values.every(value => Number.isSafeInteger(value)) ? CARTA.ColumnType.Int32 : CARTA.ColumnType.Double;
}

function columnOf(header: CARTA.CatalogHeader, column: ProcessedColumnData = {dataType: header.dataType, data: []}, rows: readonly number[]): VotableColumn {
    const {data} = column;
    const dataType = dataTypeOf(header, column, rows);
    let type = FLOAT_TYPES.get(dataType);
    let cell: VotableColumn["cell"];
    if (type) {
        const isSinglePrecision = type === "float";
        cell = row => (typeof data?.[row] === "number" ? numberText(data[row] as number, isSinglePrecision) : "");
    } else if (dataType === CARTA.ColumnType.Bool) {
        type = "boolean";
        cell = row => booleanText(data?.[row]);
    } else if (SMALLEST_INTEGER_TYPES.has(dataType)) {
        type = integerTypeOf(dataType, column, rows);
        cell = row => integerText(column, row);
    } else {
        cell = row => escapeXml(String(data?.[row] ?? ""));
        // eslint-disable-next-line no-control-regex
        type = rows.some(row => /[^\u0000-\u007F]/.test(String(data?.[row] ?? ""))) ? 'unicodeChar" arraysize="*' : TEXT_TYPE;
    }
    const unit = header.units ? ` unit="${escapeXml(header.units)}"` : "";
    return {attributes: `name="${escapeXml(header.name)}" datatype="${type}"${unit}`, description: header.description ?? "", cell};
}

/** Returns a catalog as a VOTable, with all of its columns. Another program reads the same values, and CARTA can open it. */
export function toVotable({name, description, system, equinox, epoch, headers, data, rows}: VotableCatalog): string {
    const columns = headers.map(header => columnOf(header, data.get(header.columnIndex), rows));
    const time = [equinox && ` equinox="${escapeXml(equinox)}"`, epoch && ` epoch="${escapeXml(epoch)}"`].filter(Boolean).join("");
    const lines = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<VOTABLE version="1.4" xmlns="http://www.ivoa.net/xml/VOTable/v1.3">',
        `<DESCRIPTION>${escapeXml(description)}</DESCRIPTION>`,
        '<RESOURCE type="results">',
        `<COOSYS ID="coosys" system="${SYSTEM_NAMES[system]}"${time}/>`,
        `<TABLE name="${escapeXml(name)}" nrows="${rows.length}">`,
        ...columns.map(column => (column.description ? `<FIELD ${column.attributes}><DESCRIPTION>${escapeXml(column.description)}</DESCRIPTION></FIELD>` : `<FIELD ${column.attributes}/>`)),
        "<DATA><TABLEDATA>"
    ];
    for (const row of rows) {
        let line = "<TR>";
        for (const column of columns) {
            line += `<TD>${column.cell(row)}</TD>`;
        }
        lines.push(`${line}</TR>`);
    }
    lines.push("</TABLEDATA></DATA>", "</TABLE>", "</RESOURCE>", "</VOTABLE>", "");
    return lines.join("\n");
}
