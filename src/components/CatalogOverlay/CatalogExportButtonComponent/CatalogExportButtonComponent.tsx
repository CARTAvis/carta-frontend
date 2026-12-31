import * as React from "react";
import {AnchorButton, Menu, MenuDivider, MenuItem, PopoverNext, Tooltip} from "@blueprintjs/core";
import {observer} from "mobx-react";

import {AppToaster, WarningToast} from "components/Shared";
import {CatalogExportRows} from "enums";
import {CatalogOnlineQueryProfileStore, type CatalogProfileStore} from "stores";
import {exportVotableFile} from "utilities";

interface CatalogExportButtonProps {
    profileStore: CatalogProfileStore | CatalogOnlineQueryProfileStore;
}

/** The button that saves an online catalog as a VOTable, with a menu of the rows and columns to save. */
export const CatalogExportButtonComponent = observer(({profileStore}: CatalogExportButtonProps) => {
    const [isDisplayedColumnsOnly, setIsDisplayedColumnsOnly] = React.useState(false);

    // A catalog from a file may hold only some of its rows and columns here.
    if (!(profileStore instanceof CatalogOnlineQueryProfileStore)) {
        return (
            <Tooltip content="Only catalogs from an online query can be exported">
                <AnchorButton text="Export" disabled={true} data-testid="catalog-export-button" />
            </Tooltip>
        );
    }

    const handleExport = (exportRows: CatalogExportRows) => {
        const {content, inexactColumnNames} = profileStore.toVotable(exportRows, isDisplayedColumnsOnly);
        exportVotableFile(profileStore.catalogInfo.fileInfo.name ?? "", content);
        if (inexactColumnNames.length) {
            AppToaster.show(WarningToast(`Some integers are too large for CARTA to hold exactly, so the exported values may be rounded in: ${inexactColumnNames.join(", ")}`));
        }
    };

    const hasNoColumns = isDisplayedColumnsOnly && !profileStore.displayedColumnHeaders.length;
    const renderRowsItem = (exportRows: CatalogExportRows, text: string, isAvailable: boolean) => {
        const rowCount = profileStore.getExportRowCount(exportRows);
        return <MenuItem text={text} label={isAvailable ? `${rowCount}` : undefined} disabled={!isAvailable || !rowCount || hasNoColumns} onClick={() => handleExport(exportRows)} data-testid={`catalog-export-${exportRows}-rows`} />;
    };

    const menu = (
        <Menu>
            <MenuItem
                text="Displayed columns only"
                icon={isDisplayedColumnsOnly ? "tick" : "blank"}
                shouldDismissPopover={false}
                onClick={() => setIsDisplayedColumnsOnly(!isDisplayedColumnsOnly)}
                data-testid="catalog-export-displayed-columns"
            />
            <MenuDivider title="Export to VOTable" />
            {renderRowsItem(CatalogExportRows.All, "All rows", true)}
            {renderRowsItem(CatalogExportRows.Filtered, "Filtered rows", profileStore.hasFilteredRows)}
            {renderRowsItem(CatalogExportRows.Selected, "Selected rows", profileStore.regionSelected > 0)}
        </Menu>
    );

    return (
        <PopoverNext content={menu} placement="top" animation="minimal" arrow={false} shouldReturnFocusOnClose={false}>
            <AnchorButton text="Export" endIcon="caret-up" data-testid="catalog-export-button" />
        </PopoverNext>
    );
});
