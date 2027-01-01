import type * as React from "react";
import {Tooltip} from "@blueprintjs/core";
import {observer} from "mobx-react";

import {type CatalogPlotRows, describeCatalogPlotRows} from "utilities";

interface CatalogPlotRowsTextProps {
    getRows: () => CatalogPlotRows;
    getNumWithoutValue: () => number;
}

/** Says which rows of the catalog a plot shows. The tooltip says how many of them are not drawn. */
export const CatalogPlotRowsText: React.FC<CatalogPlotRowsTextProps> = observer(({getRows, getNumWithoutValue}) => {
    const rows = getRows();
    const numWithoutValue = getNumWithoutValue();
    const missing = numWithoutValue ? `${numWithoutValue.toLocaleString("en-US")} ${numWithoutValue === 1 ? "row has no value and is not drawn" : "rows have no value and are not drawn"}` : "All of these rows have a value";
    return (
        <div className="catalog-plot-rows" data-testid="catalog-plot-rows">
            <Tooltip content={rows.failure && rows.numLoaded < (rows.numRows ?? Infinity) ? `${rows.failure}. ${missing}` : missing}>
                <span>{describeCatalogPlotRows(rows)}</span>
            </Tooltip>
        </div>
    );
});
