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

/** The smallest type of the standard that holds every value of a column. The standard has no unsigned integers, apart from bytes. */
const NUMBER_TYPES = new Map<CARTA.ColumnType, string>([
    [CARTA.ColumnType.Uint8, "unsignedByte"],
    [CARTA.ColumnType.Int8, "short"],
    [CARTA.ColumnType.Int16, "short"],
    [CARTA.ColumnType.Uint16, "int"],
    [CARTA.ColumnType.Int32, "int"],
    [CARTA.ColumnType.Uint32, "long"],
    [CARTA.ColumnType.Int64, "long"],
    [CARTA.ColumnType.Uint64, "long"],
    [CARTA.ColumnType.Float, "float"],
    [CARTA.ColumnType.Double, "double"]
]);

const LONG_MAX = BigInt("9223372036854775807");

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

function columnOf(header: CARTA.CatalogHeader, column: ProcessedColumnData | undefined, rows: readonly number[]): VotableColumn {
    const {data, wholeNumbers} = column ?? {};
    let type = NUMBER_TYPES.get(header.dataType);
    let cell: VotableColumn["cell"];
    if (header.dataType === CARTA.ColumnType.Bool) {
        type = "boolean";
        cell = row => (data?.[row] === undefined || data[row] === null ? "" : data[row] ? "T" : "F");
    } else if (type === "float" || type === "double") {
        const isSinglePrecision = type === "float";
        cell = row => (typeof data?.[row] === "number" ? numberText(data[row] as number, isSinglePrecision) : "");
    } else if (type) {
        // In a column of integers, NaN stands for a missing value.
        cell = row => (typeof data?.[row] === "number" && Number.isFinite(data[row]) ? (wholeNumbers?.[row] ?? data[row]).toString() : "");
        if (header.dataType === CARTA.ColumnType.Uint64 && wholeNumbers && rows.some(row => Number.isFinite(data?.[row]) && wholeNumbers[row] > LONG_MAX)) {
            // No integer type of the standard holds it. A float would change its digits.
            type = 'char" arraysize="*';
        }
    } else {
        cell = row => (data?.[row] === undefined || data[row] === null ? "" : escapeXml(String(data[row])));
        // eslint-disable-next-line no-control-regex
        type = `${rows.some(row => /[^\u0000-\u007F]/.test(String(data?.[row] ?? ""))) ? "unicodeChar" : "char"}" arraysize="*`;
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
