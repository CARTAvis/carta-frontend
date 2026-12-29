import {CatalogApiProcessing} from "./CatalogApiProcessed";

describe("processVizierData", () => {
    const answerWith = (content: string) => `<?xml version="1.0"?><VOTABLE>${content}</VOTABLE>`;
    const table = '<RESOURCE ID="yCat_2246" name="II/246"><TABLE name="II/246/out"><FIELD name="RAJ2000"/></TABLE></RESOURCE>';
    const error = '<INFO name="Error" value=" "/><INFO ID="Error" name="Error" value="The database is not currently reachable."/>';

    test("returns the tables, also when another table has an error", () => {
        expect([...CatalogApiProcessing.processVizierData(answerWith(table)).keys()]).toEqual(["II/246/out"]);
        expect(CatalogApiProcessing.processVizierData(answerWith(error + table)).size).toBe(1);
    });

    test("tells an answer that found nothing from an error of the mirror", () => {
        expect(CatalogApiProcessing.processVizierData(answerWith('<INFO name="MaxTuples" value="50000"/><RESOURCE></RESOURCE>')).size).toBe(0);
        expect(() => CatalogApiProcessing.processVizierData(answerWith(`${error}<RESOURCE></RESOURCE>`))).toThrow("VizieR answered with an error: The database is not currently reachable.");
    });
});

describe("processVizierTableData", () => {
    test("keeps the exact IDs of a column of large whole numbers", () => {
        const rows = ["12", "5853498713190525697", ""].map(id => `<TR><TD>${id}</TD></TR>`).join("");
        const text = `<TABLE><FIELD name="Source" datatype="long"/><DATA><TABLEDATA>${rows}</TABLEDATA></DATA></TABLE>`;
        const table = new DOMParser().parseFromString(text, "text/xml").documentElement;

        const {dataMap} = CatalogApiProcessing.processVizierTableData(table);

        expect(Array.from(dataMap.get(0)?.wholeNumbers ?? [], String)).toEqual(["12", "5853498713190525697", "0"]);
        expect(dataMap.get(0)?.data?.[2]).toBeNaN();
    });
});
