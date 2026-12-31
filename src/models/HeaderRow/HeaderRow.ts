import {type CARTA} from "carta-protobuf";

/** A line of the header: a card of FITS, or a value or a group of the metadata of a file such as ASDF or Zarr */
export interface HeaderRow {
    name: string;
    value: string;
    comment: string;
    /** The groups around the row, from the outside, each with its full name such as `ref_file.crds` */
    parents: string[];
    /** Only for a group: the full name */
    group?: string;
    /** Only for a group: the number of rows directly in it */
    count: number;
}

export const GetHeaderRows = (entries: CARTA.HeaderEntry.$Properties[]): HeaderRow[] => entries.map(({name, value, comment}) => ({name: name ?? "", value: value ?? "", comment: comment ?? "", parents: [], count: 0}));

/** The rows of a tree. The rows of a group follow the group. */
export const GetMetadataRows = (entries: CARTA.MetadataEntry.$Properties[], parents: string[] = []): HeaderRow[] =>
    entries.flatMap(entry => {
        const row = {name: entry.name ?? "", value: entry.value ?? "", comment: "", parents, count: entry.entries?.length ?? 0};
        if (!entry.entries?.length) {
            return [row];
        }
        const group = GetHeaderRowPrefix(row) + row.name;
        return [{...row, group}, ...GetMetadataRows(entry.entries, [...parents, group])];
    });

/** The text of the row as the user sees it */
export const GetHeaderRowText = ({name, value, comment, group}: HeaderRow): string => (name === "END" || group ? name : `${name} = ${value}${comment ? ` / ${comment}` : ""}`);

/** What comes before the name of the row in the file, such as `exposure.` */
export const GetHeaderRowPrefix = ({parents}: HeaderRow): string => (parents.length > 0 ? `${parents.at(-1)}.` : "");
