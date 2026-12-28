import {rs} from "@rstest/core";
import {fireEvent, render, screen} from "@testing-library/react";
import {CARTA} from "carta-protobuf";

import {CatalogType} from "enums";
import {CatalogOnlineQueryProfileStore, CatalogProfileStore} from "stores";
import * as exportUtilities from "utilities/export/export";

import {CatalogExportButtonComponent} from "./CatalogExportButtonComponent";

const CATALOG_INFO = {dataSize: 2, directory: "", fileId: 1, fileInfo: new CARTA.CatalogFileInfo({name: "VizieR_J/A+A/1"})};

function createHeaders() {
    return [new CARTA.CatalogHeader({name: "ra", dataType: CARTA.ColumnType.Double, columnIndex: 0})];
}

function createData() {
    return new Map([[0, {dataType: CARTA.ColumnType.Double, data: [1, 2]}]]);
}

describe("CatalogExportButtonComponent", () => {
    afterEach(() => {
        rs.restoreAllMocks();
    });

    test("is disabled for a catalog from a file", () => {
        render(<CatalogExportButtonComponent profileStore={new CatalogProfileStore(CATALOG_INFO, createHeaders(), createData())} />);
        expect(screen.getByTestId("catalog-export-button")).toHaveAttribute("aria-disabled", "true");
    });

    test("downloads all rows of an online catalog, and offers no filtered or selected rows when there are none", async () => {
        const download = rs.spyOn(exportUtilities, "exportVotableFile").mockImplementation(() => undefined);
        render(<CatalogExportButtonComponent profileStore={new CatalogOnlineQueryProfileStore(CATALOG_INFO, createHeaders(), createData(), CatalogType.VIZIER)} />);
        fireEvent.click(screen.getByTestId("catalog-export-button"));
        expect(await screen.findByTestId("catalog-export-filtered-rows")).toHaveAttribute("aria-disabled", "true");
        expect(screen.getByTestId("catalog-export-selected-rows")).toHaveAttribute("aria-disabled", "true");
        fireEvent.click(screen.getByTestId("catalog-export-all-rows"));
        expect(download).toHaveBeenCalledTimes(1);
        const [name, content] = download.mock.calls[0];
        expect(name).toBe("VizieR_J/A+A/1");
        expect(content.join("")).toContain("<TD>2</TD>");
    });
});
