import {Button, Icon, PopoverNext} from "@blueprintjs/core";
import {observer} from "mobx-react";

import type {LightCurveWidgetStore} from "stores/Widgets";

/** A button that shows how the selected curve is measured, and its warnings in full */
export const LightCurveDetailsComponent = observer(({widgetStore}: {widgetStore: LightCurveWidgetStore}) => {
    const {details, warnings, curves, selectedCurve} = widgetStore;
    const name = curves.length > 1 ? `${widgetStore.shortNameOf(selectedCurve)}: ` : "";
    if (!details.length) {
        return null;
    }
    const content = (
        <div className="light-curve-details" data-testid="light-curve-details">
            <dl>
                {details.map(([name, text]) => (
                    <div key={name}>
                        <dt>{name}</dt>
                        <dd>{text}</dd>
                    </div>
                ))}
            </dl>
            {warnings.map(warning => (
                <div key={warning} className="warning">
                    <Icon icon="warning-sign" intent="warning" size={14} />
                    <span>
                        {name}
                        {warning}
                    </span>
                </div>
            ))}
        </div>
    );
    return (
        <PopoverNext className="light-curve-details-target" content={content} placement="top-end" animation="minimal" arrow={false}>
            <Button className="light-curve-details-button" variant="minimal" size="small" intent="primary" text="Details" data-testid="light-curve-details-button" />
        </PopoverNext>
    );
});
