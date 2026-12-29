import {CARTA} from "carta-protobuf";

import {CatalogSystemType} from "enums";

import {type ProcessedColumnData} from "../Processed/Processed";

/** A single value that describes the whole table, such as the search radius of a query. */
export interface VotableParam {
    name: string;
    value: string | number;
    units?: string;
    description?: string;
}

export interface VotableSource {
    name: string;
    description?: string;
    coosys?: CARTA.Coosys.$Properties;
    params?: VotableParam[];
    /** The columns to write, in order. */
    headers: CARTA.CatalogHeader.$Properties[];
    /** The values of each column, by the column index of its header. */
    columns: Map<number, ProcessedColumnData & {exactData?: Array<number | bigint>}>;
    /** The rows to write, as indices into the values. */
    rowIndices: number[];
}

export interface Votable {
    /** The document in pieces. A large catalog can be longer than the longest string a browser allows. */
    content: string[];
    /** Names of the integer columns with values too large for a JavaScript number to hold exactly. */
    inexactColumnNames: string[];
}

type VotableDataType = "boolean" | "unsignedByte" | "short" | "int" | "long" | "float" | "double" | "char" | "unicodeChar";

const ROWS_PER_PIECE = 10000;

const VOTABLE_SYSTEMS = new Map<string, string>([
    [CatalogSystemType.ICRS, "ICRS"],
    [CatalogSystemType.FK5, "eq_FK5"],
    [CatalogSystemType.FK4, "eq_FK4"],
    [CatalogSystemType.Ecliptic, "ecl_FK5"],
    [CatalogSystemType.Galactic, "galactic"]
]);

const DEFAULT_EQUINOXES = new Map<string, string>([
    [CatalogSystemType.FK5, "J2000"],
    [CatalogSystemType.FK4, "B1950"],
    [CatalogSystemType.Ecliptic, "J2000"]
]);

const INTEGER_TYPES: ReadonlyArray<{dataType: VotableDataType; min: number; max: number}> = [
    {dataType: "unsignedByte", min: 0, max: 255},
    {dataType: "short", min: -32768, max: 32767},
    {dataType: "int", min: -2147483648, max: 2147483647}
];

/** The smallest integer type to write a column as, as an index into INTEGER_TYPES. VOTable has no signed byte and no unsigned types above a byte. */
const MIN_INTEGER_TYPE = new Map<CARTA.ColumnType, number>([
    [CARTA.ColumnType.Uint8, 0],
    [CARTA.ColumnType.Int8, 1],
    [CARTA.ColumnType.Int16, 1],
    [CARTA.ColumnType.Uint16, 2],
    [CARTA.ColumnType.Int32, 2],
    [CARTA.ColumnType.Uint32, 3],
    [CARTA.ColumnType.Int64, 3],
    [CARTA.ColumnType.Uint64, 3]
]);

const XML_ENTITIES: Record<string, string> = {"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "\t": "&#9;", "\n": "&#10;", "\r": "&#13;"};

function escapeXml(value: string): string {
    // XML 1.0 does not allow the other control characters, not even escaped.
    // eslint-disable-next-line no-control-regex
    return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g, "").replace(/[&<>"\t\n\r]/g, character => XML_ENTITIES[character]);
}

function isMissing(value: unknown): boolean {
    return value === null || value === undefined || Number.isNaN(value);
}

function formatNumber(value: unknown): string {
    if (isMissing(value)) {
        return "";
    }
    if (value === Infinity) {
        return "+Inf";
    }
    return value === -Infinity ? "-Inf" : String(value);
}

function formatInteger(value: unknown): string {
    // String() rounds the last digits of a large number to zeros. BigInt() keeps the value as it is held.
    return typeof value === "number" && Number.isInteger(value) ? BigInt(value).toString() : formatNumber(value);
}

function formatText(value: unknown): string {
    return isMissing(value) ? "" : escapeXml(String(value));
}

function formatBoolean(value: unknown): string {
    if (isMissing(value)) {
        return "";
    }
    return value ? "T" : "F";
}

function getTextType(values: ArrayLike<unknown>, rowIndices: number[]): VotableDataType {
    // eslint-disable-next-line no-control-regex
    return rowIndices.some(row => !isMissing(values[row]) && /[^\u0000-\u007F]/.test(String(values[row]))) ? "unicodeChar" : "char";
}

/**
 * Chooses the type of an integer column from its values. An online query labels a VOTable `int` as
 * Int16, so the values can be larger than the label allows. CARTA reads an empty integer cell as 0,
 * so missing values require `double`, or text if a double could lose integer digits.
 */
function getIntegerType(columnType: CARTA.ColumnType, values: ArrayLike<unknown>, rowIndices: number[]): {dataType: VotableDataType; isInexact: boolean} {
    let typeIndex = MIN_INTEGER_TYPE.get(columnType) ?? INTEGER_TYPES.length;
    let hasMissing = false;
    let isInexact = false;
    let hasLargeInteger = false;
    let isOutsideLongRange = false;
    for (const row of rowIndices) {
        if (isMissing(values[row])) {
            hasMissing = true;
            continue;
        }
        const raw = values[row];
        const value = Number(raw);
        while (typeIndex < INTEGER_TYPES.length && (value < INTEGER_TYPES[typeIndex].min || value > INTEGER_TYPES[typeIndex].max)) {
            typeIndex++;
        }
        if (!Number.isSafeInteger(value)) {
            hasLargeInteger = true;
            isInexact ||= typeof raw !== "bigint";
            // A signed long ends just below 2^63. Even a valid ID can round up to that boundary.
            const integer = typeof raw === "bigint" ? raw : value;
            isOutsideLongRange ||= integer < -(2 ** 63) || integer >= 2 ** 63;
        }
    }
    // Text preserves the digits when neither a long nor a nullable double can hold the column.
    if (isOutsideLongRange || (hasMissing && hasLargeInteger)) {
        return {dataType: "char", isInexact};
    }
    return {dataType: hasMissing ? "double" : (INTEGER_TYPES[typeIndex]?.dataType ?? "long"), isInexact};
}

function getColumnFormat(columnType: ProcessedColumnData["dataType"], values: ArrayLike<unknown>, rowIndices: number[]): {dataType: VotableDataType; format: (value: unknown) => string; isInexact?: boolean} {
    switch (columnType) {
        case CARTA.ColumnType.Bool:
            return {dataType: "boolean", format: formatBoolean};
        case CARTA.ColumnType.Float:
            return {dataType: "float", format: formatNumber};
        case CARTA.ColumnType.Double:
            return {dataType: "double", format: formatNumber};
        case CARTA.ColumnType.String:
        case CARTA.ColumnType.UnsupportedType:
        case null:
        case undefined:
            return {dataType: getTextType(values, rowIndices), format: formatText};
        default:
            return {...getIntegerType(columnType, values, rowIndices), format: formatInteger};
    }
}

function attribute(name: string, value: string | number | null | undefined): string {
    return value === null || value === undefined || value === "" ? "" : ` ${name}="${escapeXml(String(value))}"`;
}

function typeAttributes(dataType: VotableDataType): string {
    return ` datatype="${dataType}"${dataType === "char" || dataType === "unicodeChar" ? ' arraysize="*"' : ""}`;
}

function describedElement(tag: string, attributes: string, description: string | null | undefined): string {
    return description ? `<${tag}${attributes}><DESCRIPTION>${escapeXml(description)}</DESCRIPTION></${tag}>\n` : `<${tag}${attributes}/>\n`;
}

function coosysElement(coosys: CARTA.Coosys.$Properties | undefined): string {
    const system = coosys?.system ? VOTABLE_SYSTEMS.get(coosys.system) : undefined;
    if (!coosys?.system || !system) {
        return "";
    }
    return `<COOSYS ID="coosys"${attribute("system", system)}${attribute("equinox", coosys.equinox || DEFAULT_EQUINOXES.get(coosys.system))}${attribute("epoch", coosys.epoch)}/>\n`;
}

function paramElement({name, value, units, description}: VotableParam): string {
    const dataType: VotableDataType = typeof value === "number" ? "double" : getTextType([value], [0]);
    // The value attribute is required, even when it is empty.
    return describedElement("PARAM", `${attribute("name", name)}${typeAttributes(dataType)}${attribute("unit", units)} value="${escapeXml(String(value))}"`, description);
}

/** Writes a catalog as a VOTable 1.4 document, in the TABLEDATA form that CARTA reads. */
export function createVotable({name, description, coosys, params = [], headers, columns, rowIndices}: VotableSource): Votable {
    const inexactColumnNames: string[] = [];
    const fields = headers.map(header => {
        const column = columns.get(header.columnIndex ?? NaN);
        const values: ArrayLike<unknown> = column?.exactData ?? column?.data ?? [];
        const {dataType, format, isInexact} = getColumnFormat(column?.dataType, values, rowIndices);
        if (isInexact) {
            inexactColumnNames.push(header.name ?? "");
        }
        return {
            element: describedElement("FIELD", `${attribute("name", header.name)}${typeAttributes(dataType)}${attribute("unit", header.units)}`, header.description),
            values,
            format
        };
    });

    const content = [
        '<?xml version="1.0" encoding="UTF-8"?>\n<VOTABLE version="1.4" xmlns="http://www.ivoa.net/xml/VOTable/v1.3">\n<RESOURCE type="results">\n',
        coosysElement(coosys),
        `<TABLE${attribute("name", name)} nrows="${rowIndices.length}">\n`,
        description ? `<DESCRIPTION>${escapeXml(description)}</DESCRIPTION>\n` : "",
        ...params.map(paramElement),
        ...fields.map(field => field.element),
        "<DATA><TABLEDATA>\n"
    ];
    for (let start = 0; start < rowIndices.length; start += ROWS_PER_PIECE) {
        let piece = "";
        for (const row of rowIndices.slice(start, start + ROWS_PER_PIECE)) {
            piece += "<TR>";
            for (const {values, format} of fields) {
                piece += `<TD>${format(values[row])}</TD>`;
            }
            piece += "</TR>\n";
        }
        content.push(piece);
    }
    content.push("</TABLEDATA></DATA>\n</TABLE>\n</RESOURCE>\n</VOTABLE>\n");
    return {content, inexactColumnNames};
}
