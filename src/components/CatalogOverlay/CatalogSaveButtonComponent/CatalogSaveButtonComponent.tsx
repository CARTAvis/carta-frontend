import {Button, Menu, MenuDivider, MenuItem, PopoverNext, Tooltip} from "@blueprintjs/core";
import {observer} from "mobx-react";

import {AppToaster, ErrorToast, SuccessToast} from "components/Shared";
import {AppStore, catalogFileNameOf, type CatalogRowChoice, CatalogStore, type CatalogToSave, downloadCatalog, saveCatalogOnServer, takeCatalogToSave} from "stores";
import {isServerOnSameComputer} from "utilities/connection/sameComputer";

interface CatalogSaveButtonProps {
    catalogFileId: number;
    disabled?: boolean;
}

const FormatCount = (count: number) => count.toLocaleString("en-US");
const FormatRows = (count: number, kind = "") => `${FormatCount(count)} ${kind}${count === 1 ? "row" : "rows"}`;

/** The button of the catalog widget that saves the catalog as a VOTable, on the computer of the user or on the server. */
export const CatalogSaveButtonComponent = observer(({catalogFileId, disabled: isDisabled}: CatalogSaveButtonProps) => {
    const profileStore = CatalogStore.Instance.catalogProfileStores.get(catalogFileId);
    if (!profileStore) {
        return null;
    }
    const {isReadOnly, fileBrowserStore} = AppStore.Instance;
    const numSelected = profileStore.selectedPointIndices.length;
    const choices: {rows: CatalogRowChoice; text: string; count: number; isEmpty: boolean}[] = [
        {rows: "all", text: "All rows", count: profileStore.catalogInfo.dataSize, isEmpty: false},
        {rows: "filtered", text: "Filtered rows", count: profileStore.rows.matchingRowCount, isEmpty: !profileStore.rows.activeQuery.filters.configs.length || !profileStore.rows.matchingRowCount},
        {rows: "selected", text: "Selected rows", count: numSelected, isEmpty: !numSelected}
    ];

    const saveOnServer = (catalog: CatalogToSave, rows: CatalogRowChoice) => {
        fileBrowserStore.showCatalogSave({
            description: `${rows === "all" ? `all ${FormatRows(catalog.numRows)}` : FormatRows(catalog.numRows, `${rows} `)} of ${catalog.name}`,
            filename: catalogFileNameOf(catalog.name),
            save: async (directory, filename, canOverwrite) => {
                await saveCatalogOnServer(catalog, directory, filename, canOverwrite);
                AppToaster.show(SuccessToast("saved", `Saved ${FormatRows(catalog.numRows)} to ${filename}`));
            }
        });
    };
    const save = (rows: CatalogRowChoice, action: (catalog: CatalogToSave, rows: CatalogRowChoice) => void) => {
        try {
            // Take the rows now. The user can change the filters while the file browser is open.
            const catalog = takeCatalogToSave(catalogFileId, rows);
            if (catalog) {
                action(catalog, rows);
            }
        } catch (err) {
            console.error(err);
            AppToaster.show(ErrorToast(err.message));
        }
    };
    const renderItems = (place: "computer" | "server", action: typeof saveOnServer) =>
        choices.map(({rows, text, count, isEmpty}) => (
            <MenuItem
                key={rows}
                text={place === "server" ? `${text}...` : text}
                label={isEmpty ? undefined : FormatCount(count)}
                disabled={isEmpty || (place === "server" && isReadOnly)}
                onClick={() => save(rows, action)}
                data-testid={`catalog-save-${place}-${rows}`}
            />
        ));

    const menu = isServerOnSameComputer() ? (
        <Menu>{renderItems("server", saveOnServer)}</Menu>
    ) : (
        <Menu>
            <MenuDivider title="This computer" />
            {renderItems("computer", downloadCatalog)}
            <MenuDivider title={isReadOnly ? "CARTA server (read-only)" : "CARTA server"} />
            {renderItems("server", saveOnServer)}
        </Menu>
    );
    const isFile = profileStore.isFileBasedCatalog;
    return (
        <Tooltip className="catalog-save-button" content="This catalog is a file already" disabled={!isFile}>
            <PopoverNext content={menu} placement="top" arrow={false} animation="minimal" disabled={isFile || isDisabled}>
                <Button text="Save" endIcon="caret-up" disabled={isFile || isDisabled} data-testid="catalog-save-button" />
            </PopoverNext>
        </Tooltip>
    );
});
