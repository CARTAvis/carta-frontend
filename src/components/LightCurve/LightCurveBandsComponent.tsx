import {HTMLTable} from "@blueprintjs/core";
import {observer} from "mobx-react";

import {PointShapeIcon} from "components/Shared/LinePlot/PointShapeIcon";
import {FormatIntensityUnit} from "models";
import {formatEta, formatMean, formatScatter} from "stores/LightCurve/valueText";
import {PhotometryMethod} from "stores/Photometry/measurement";
import {ETA_TEXT, type LightCurveWidgetStore, SCATTER_TEXT} from "stores/Widgets";
import {getColorForTheme} from "utilities";

import "./LightCurveBandsComponent.scss";

/** The mean, the scatter and η of each band of the selected curve */
export const LightCurveBandsComponent = observer(({widgetStore}: {widgetStore: LightCurveWidgetStore}) => {
    const {bands, selectedCurve, displayUnit} = widgetStore;
    const rows = bands.flatMap(band => {
        const variability = widgetStore.variabilityOf(selectedCurve, band);
        return variability ? [{band, ...variability}] : [];
    });
    if (!rows.length) {
        return null;
    }
    const hasBands = bands.length > 1;
    const hasErrors = selectedCurve.source.method === PhotometryMethod.PointSource;
    return (
        <>
            <div className="light-curve-bands">
                <HTMLTable data-testid="light-curve-bands">
                    <thead>
                        <tr>
                            {hasBands && <th>Band</th>}
                            <th>Times</th>
                            <th>Mean{displayUnit.unit && ` (${FormatIntensityUnit(displayUnit.unit)})`}</th>
                            <th title={SCATTER_TEXT}>Scatter (V)</th>
                            {hasErrors && <th title={ETA_TEXT}>η</th>}
                        </tr>
                    </thead>
                    <tbody>
                        {rows.map(({band, count, mean, scatter, eta}) => {
                            const {color, shape} = widgetStore.styleOf(selectedCurve, band);
                            return (
                                <tr key={band.key}>
                                    {hasBands && (
                                        <td>
                                            <PointShapeIcon shape={shape} color={getColorForTheme(color)} /> {band.label}
                                            {band.unit}
                                        </td>
                                    )}
                                    <td>{count}</td>
                                    <td>{formatMean(mean * displayUnit.factor)}</td>
                                    <td>{scatter === undefined ? "–" : formatScatter(scatter)}</td>
                                    {hasErrors && <td>{eta === undefined ? "–" : formatEta(eta)}</td>}
                                </tr>
                            );
                        })}
                    </tbody>
                </HTMLTable>
            </div>
            <p className="light-curve-bands-note">Images that are not used in Photometry are not in the plot, and not in the mean{hasErrors ? ", the scatter and η" : " and the scatter"}.</p>
        </>
    );
});
