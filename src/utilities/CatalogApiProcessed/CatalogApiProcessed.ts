import * as AST from "ast_wrapper";
import {CARTA} from "carta-protobuf";

import {CatalogSystemType, DataType, NumberFormatType, SystemType} from "enums";
import {AppStore} from "stores";
import {parseWholeNumber, type ProcessedColumnData} from "utilities";

export type VizierResource = {
    id: string | null;
    name: string | null;
    description: string | null;
    coosys: VizierCoosys;
    table: VizierTable;
};

type VizierCoosys = {
    system: string;
    equinox: string;
};

type VizierTable = {
    name: string | null;
    description: string | null;
    tableElement: Element;
};

export class CatalogApiProcessing {
    public static processSimbadMetaData(metaData: []): CARTA.CatalogHeader[] {
        const headers: CARTA.CatalogHeader[] = new Array(metaData.length + 2);
        for (let index = 0; index < metaData.length; index++) {
            const header = metaData[index];
            headers[index] = new CARTA.CatalogHeader({
                name: header["name"],
                description: header["description"],
                dataType: CatalogApiProcessing.matchDataType(header["datatype"]),
                columnIndex: index,
                units: header["unit"]
            });
            if (header["name"] === "dist") {
                headers[index].units = "arcsec";
                headers[index].description = "Distance to the center coordiante (computed by CARTA)";
            }
        }

        headers[metaData.length] = new CARTA.CatalogHeader({
            name: "RA_HMS",
            description: "RA in sexagesimal format (H:M:S, computed by CARTA)",
            dataType: CARTA.ColumnType.String,
            columnIndex: metaData.length,
            units: "H:M:S"
        });

        headers[metaData.length + 1] = new CARTA.CatalogHeader({
            name: "DEC_DMS",
            description: "DEC in sexagesimal format (D:M:S, computed by CARTA)",
            dataType: CARTA.ColumnType.String,
            columnIndex: metaData.length + 1,
            units: "D:M:S"
        });
        return headers;
    }

    public static processSimbadData(data: [], headers: CARTA.CatalogHeader.$Properties[]): Map<number, ProcessedColumnData> {
        const dataMap = new Map<number, ProcessedColumnData>();
        const raIndex = headers.filter(header => header.name === "ra")[0]?.columnIndex ?? NaN;
        const decIndex = headers.filter(header => header.name === "dec")[0]?.columnIndex ?? NaN;

        const activeFrame = AppStore.Instance.activeFrame;
        if (!activeFrame) {
            console.warn("No active frame to process Simbad data.");
            return dataMap;
        }

        const raformat = `${NumberFormatType.HMS}.${6}`;
        const deformat = `${NumberFormatType.DMS}.${6}`;
        const wcsCopy = AST.copy(activeFrame.wcsInfoForTransformation ?? activeFrame.wcsInfo);
        if (activeFrame.isXY || activeFrame.isYX) {
            AST.set(wcsCopy, `System=${SystemType.ICRS}`);
            AST.set(wcsCopy, `Format(${activeFrame.dirX})=${activeFrame.isXY ? `${raformat}` : `${deformat}`}`);
            AST.set(wcsCopy, `Format(${activeFrame.dirY})=${activeFrame.isXY ? `${deformat}` : `${raformat}`}`);
        }
        const fraction = Math.PI / 180.0;

        for (let i = 0; i < headers.length; i++) {
            const header = headers[i];
            const column: ProcessedColumnData = {dataType: header.dataType, data: new Array(data.length)};
            if (column.data) {
                for (let j = 0; j < data.length; j++) {
                    if (header["name"] === "dist") {
                        // simbad returns distance in deg, convert to arcsec for usability improvement
                        column.data[j] = Number((data[j][header.columnIndex ?? NaN] * 3600).toFixed(6));
                    } else if (header["name"] === "RA_HMS" && raIndex > -1) {
                        const x = AST.format(wcsCopy, 1, data[j][raIndex] * fraction);
                        column.data[j] = x;
                    } else if (header["name"] === "DEC_DMS" && decIndex > -1) {
                        const y = AST.format(wcsCopy, 2, data[j][decIndex] * fraction);
                        column.data[j] = y;
                    } else {
                        column.data[j] = data[j][header.columnIndex ?? NaN];
                    }
                }
            }
            dataMap.set(i, column);
        }

        AST.deleteObject(wcsCopy);
        return dataMap;
    }

    public static matchDataType(dataType: string | null): CARTA.ColumnType {
        const dataTypeUpperCase = dataType?.toUpperCase();
        switch (dataTypeUpperCase) {
            case DataType.CHAR:
                return CARTA.ColumnType.String;
            case DataType.INT:
            case DataType.SHORT:
                return CARTA.ColumnType.Int16;
            case DataType.LONG:
                return CARTA.ColumnType.Int32;
            case DataType.FLOAT:
                return CARTA.ColumnType.Float;
            case DataType.DOUBLE:
                return CARTA.ColumnType.Double;
            case DataType.UNSIGNEDBYTE:
                return CARTA.ColumnType.Uint16;
            default:
                return CARTA.ColumnType.UnsupportedType;
        }
    }

    /**
     * Returns the tables of an answer of VizieR. It has none when nothing was found.
     *
     * @throws The error in the answer when it has no tables. A mirror that cannot reach its database also answers with the HTTP status 200.
     */
    public static processVizierData(data: string): Map<string, VizierResource> {
        const resources: Map<string, VizierResource> = new Map();
        const parser = new DOMParser();
        const dom = parser.parseFromString(data, "application/xml");
        const resourceElements = dom.documentElement.getElementsByTagName("RESOURCE");
        for (let index = 0; index < resourceElements.length; index++) {
            const resourceElement = resourceElements[index];
            const tableElements = resourceElement.getElementsByTagName("TABLE");
            for (let j = 0; j < tableElements.length; j++) {
                const tableElement = tableElements[j];
                const name = tableElement.getAttribute("name");
                if (tableElement.getElementsByTagName("FIELD")?.length) {
                    const res: VizierResource = {
                        id: resourceElement.getAttribute("ID"),
                        name: resourceElement.getAttribute("name"),
                        description: resourceElement.getElementsByTagName("DESCRIPTION")[0]?.textContent,
                        coosys: {
                            system: CatalogSystemType.FK5,
                            equinox: "J2000"
                        },
                        table: {
                            name: name,
                            description: tableElement.getElementsByTagName("DESCRIPTION")[0]?.textContent,
                            tableElement: tableElement
                        }
                    };
                    if (name !== null) {
                        resources.set(name, res);
                    }
                }
            }
        }
        if (!resources.size) {
            const errors = [...dom.documentElement.getElementsByTagName("INFO")].filter(info => info.getAttribute("name") === "Error");
            const message = errors.map(info => info.getAttribute("value")?.trim()).find(value => value);
            if (message) {
                throw new Error(`VizieR answered with an error: ${message}`);
            }
        }
        return resources;
    }

    public static processVizierTableData(table: Element): {headers: CARTA.CatalogHeader[]; dataMap: Map<number, ProcessedColumnData>; size: number} {
        const fields = table.getElementsByTagName("FIELD");
        const headers: CARTA.CatalogHeader[] = new Array(fields.length);
        for (let index = 0; index < fields.length; index++) {
            const field = fields[index];
            headers[index] = new CARTA.CatalogHeader({
                name: field.getAttribute("name"),
                description: field.getElementsByTagName("DESCRIPTION")[0]?.textContent,
                dataType: CatalogApiProcessing.matchDataType(field.getAttribute("datatype")),
                columnIndex: index,
                units: field.getAttribute("unit")
            });
        }
        const data = table.getElementsByTagName("DATA")[0]?.getElementsByTagName("TABLEDATA")[0]?.getElementsByTagName("TR");
        const size = data?.length;
        // init data map
        const dataMap = new Map<number, ProcessedColumnData>();
        for (let index = 0; index < headers.length; index++) {
            const header = headers[index];
            const column: ProcessedColumnData = {dataType: header.dataType, data: new Array(size)};
            dataMap.set(index, column);
        }

        for (let index = 0; index < size; index++) {
            const columns = data[index].getElementsByTagName("TD");
            for (let j = 0; j < columns.length; j++) {
                const columnData = dataMap.get(j);
                if (columnData?.data) {
                    //textContent is faster than innerHTML
                    if (headers[j]["dataType"] === CARTA.ColumnType.String || headers[j]["dataType"] === CARTA.ColumnType.UnsupportedType || headers[j]["dataType"] === CARTA.ColumnType.Bool) {
                        columnData.data[index] = columns[j].textContent ?? "";
                    } else if (headers[j]["dataType"] === CARTA.ColumnType.Float || headers[j]["dataType"] === CARTA.ColumnType.Double) {
                        columnData.data[index] = parseFloat(columns[j].textContent ?? "");
                    } else {
                        const text = columns[j].textContent ?? "";
                        const value = parseInt(text);
                        columnData.data[index] = value;
                        if (Math.abs(value) > Number.MAX_SAFE_INTEGER) {
                            columnData.wholeNumbers ??= new BigInt64Array(size);
                            columnData.wholeNumbers[index] = parseWholeNumber(text) ?? BigInt(value);
                        }
                    }
                }
            }
        }
        // The rows with smaller numbers of a column that also has large ones
        dataMap.forEach(({data: values, wholeNumbers}) => {
            wholeNumbers?.forEach((wholeNumber, index) => {
                const value = values?.[index];
                if (wholeNumber === BigInt(0) && Number.isSafeInteger(value)) {
                    wholeNumbers[index] = BigInt(value as number);
                }
            });
        });
        return {headers, dataMap, size};
    }
}
