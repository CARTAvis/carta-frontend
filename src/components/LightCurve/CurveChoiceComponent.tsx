import {FormGroup, HTMLSelect} from "@blueprintjs/core";
import {observer} from "mobx-react";

import {PointShape} from "enums";
import type {LightCurveWidgetStore} from "stores/Widgets";
import {getColorForTheme} from "utilities";

import {PointShapeIcon} from "./PointShapeIcon";

/** Chooses the curve whose settings are shown. With one curve, it only tells its name. */
export const CurveChoiceComponent = observer(({widgetStore}: {widgetStore: LightCurveWidgetStore}) => {
    const {curves, selectedCurve} = widgetStore;
    if (curves.length > 1) {
        return (
            <FormGroup label="Curve" inline={true}>
                <HTMLSelect
                    value={selectedCurve.id}
                    options={curves.map(({id, name}) => ({value: id, label: name}))}
                    onChange={ev => widgetStore.selectCurve(curves.find(({id}) => id === Number(ev.currentTarget.value)) ?? selectedCurve)}
                    data-testid="light-curve-chosen"
                />
            </FormGroup>
        );
    }
    return (
        <p className="light-curve-settings-curve">
            Settings of the curve <PointShapeIcon shape={PointShape.Circle} color={getColorForTheme(selectedCurve.color)} /> <b>{selectedCurve.name}</b>
        </p>
    );
});
