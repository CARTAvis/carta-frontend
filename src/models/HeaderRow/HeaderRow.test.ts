import {GetHeaderRowPrefix, GetHeaderRowText, GetMetadataRows} from "./HeaderRow";

test("lists a tree of metadata with the rows of each group after the group", () => {
    const rows = GetMetadataRows([
        {
            name: "ref_file",
            entries: [
                {name: "dark", value: "x"},
                {name: "crds", entries: [{name: "a.b", value: "y"}]},
                {name: "flat", value: ""}
            ]
        },
        {name: "telescope", value: "ROMAN"}
    ]);

    expect(rows.map(row => [GetHeaderRowPrefix(row) + GetHeaderRowText(row), row.group, row.count, row.parents])).toEqual([
        ["ref_file", "ref_file", 3, []],
        ["ref_file.dark = x", undefined, 0, ["ref_file"]],
        ["ref_file.crds", "ref_file.crds", 1, ["ref_file"]],
        ["ref_file.crds.a.b = y", undefined, 0, ["ref_file", "ref_file.crds"]],
        ["ref_file.flat = ", undefined, 0, ["ref_file"]],
        ["telescope = ROMAN", undefined, 0, []]
    ]);
});
