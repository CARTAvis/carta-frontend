import {CARTA} from "carta-protobuf";

import {type WorkspaceCatalogSource} from "models";
import {BackendService} from "services";
import {toVotable} from "utilities";

import {CatalogStore} from "./CatalogStore";
import {InMemoryRowSource} from "./RowSource";

/** The rows of a catalog to save: every row, those that pass the filters, or those that are selected. */
export type CatalogRowChoice = "all" | "filtered" | "selected";

/** The most bytes of a catalog in one message. The server ends the connection when a message has more than 256 MiB. */
const MAX_BYTES = 250_000_000;

/** A catalog as it was when the user or a script chose to save it. A later change of its filters or its selection does not change it. */
export interface CatalogToSave {
    name: string;
    numRows: number;
    /** Returns the file. It is made only when it is needed, because it can take a second for a large catalog. */
    getContents: () => Uint8Array;
}

/** A catalog that cannot be saved, because the session does not hold all of it. */
export class CatalogNotHeldError extends Error {}

function describeOrigin(source: WorkspaceCatalogSource | undefined): string {
    if (source?.type !== "simbad" && source?.type !== "vizier") {
        return "Table of a script, saved by CARTA";
    }
    const {type, center, system, radius, radiusUnits, table} = source;
    return `${type === "simbad" ? "SIMBAD" : "VizieR"} query of ${table ? `${table} around ` : ""}${center.x}, ${center.y} deg (${system}) within ${radius} ${radiusUnits}, saved by CARTA`;
}

/**
 * Takes the rows of a catalog to save. They are in the first order of the catalog, with every column, also those that the table hides.
 *
 * @param choice - the rows, or their numbers in the first order of the catalog.
 * @throws A `CatalogNotHeldError` for a catalog from a file.
 */
export function takeCatalogToSave(catalogId: number, choice: CatalogRowChoice | readonly number[]): CatalogToSave | undefined {
    const profileStore = CatalogStore.Instance.catalogProfileStores.get(catalogId);
    if (!profileStore) {
        return undefined;
    }
    const {rows, catalogInfo, catalogHeader, catalogCoordinateSystem} = profileStore;
    if (!(rows instanceof InMemoryRowSource)) {
        throw new CatalogNotHeldError("The catalog is a file already, and CARTA has read only a part of it");
    }
    const {filterIndexMap, originalData: data} = rows;
    let taken: number[];
    if (typeof choice !== "string") {
        taken = [...choice];
    } else if (choice === "all") {
        taken = Array.from({length: catalogInfo.dataSize}, (_, row) => row);
    } else if (choice === "filtered") {
        taken = [...filterIndexMap];
    } else {
        taken = rows.getSortedIndices(profileStore.selectedPointIndices).map(row => filterIndexMap[row]);
    }
    taken.sort((a, b) => a - b);
    const name = catalogInfo.fileInfo.name ?? "catalog";
    const headers = [...catalogHeader];
    const description = describeOrigin(catalogInfo.query);
    const coordinates = {...catalogCoordinateSystem};
    return {name, numRows: taken.length, getContents: () => new TextEncoder().encode(toVotable({name, description, ...coordinates, headers, data, rows: taken}))};
}

/** Returns a file name for a catalog, without the characters that a file name cannot have on every computer. */
export function catalogFileNameOf(name: string): string {
    const base = name.replace(/[^\p{L}\p{N}.+-]+/gu, "_").replace(/^[._]+|[._]+$/g, "");
    return /\.(vot|xml)$/i.test(base) ? base : `${base || "catalog"}.vot`;
}

/** Downloads a catalog to the computer of the user. */
export function downloadCatalog(catalog: CatalogToSave): void {
    const url = URL.createObjectURL(new Blob([catalog.getContents() as BlobPart], {type: "application/x-votable+xml"}));
    const link = document.createElement("a");
    link.href = url;
    link.download = catalogFileNameOf(catalog.name);
    link.dispatchEvent(new MouseEvent("click"));
    // The browser reads the file after the click.
    setTimeout(() => URL.revokeObjectURL(url), 60_000);
}

/**
 * Saves a catalog to a new file on the server.
 *
 * @throws A `RequestError` when the server does not save it, with the code `ERROR_FILE_EXISTS` for a file that exists.
 */
export async function saveCatalogOnServer(catalog: CatalogToSave, directory: string, filename: string, canOverwrite: boolean): Promise<void> {
    const contents = catalog.getContents();
    if (contents.length > MAX_BYTES) {
        throw new Error(`The catalog has ${Math.ceil(contents.length / 1e6)} MB, and at most ${MAX_BYTES / 1e6} MB can be saved on the server. Save fewer rows.`);
    }
    await BackendService.Instance.saveCatalogFile(directory, filename, CARTA.CatalogFileType.VOTable, contents, canOverwrite);
}
