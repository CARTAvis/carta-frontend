import {Button, Icon, PopoverNext, Tag, Tooltip} from "@blueprintjs/core";

import type {Detail} from "stores/Photometry/description";

import "./MeasurementDetailsComponent.scss";

interface MeasurementDetailsProps {
    details: readonly Detail[];
    warnings: readonly string[];
    /** What the warnings are about. Empty if there is only one */
    name: string;
    testId: string;
}

/** A button that shows how something is measured, and its warnings in full */
export const MeasurementDetailsComponent = ({details, warnings, name, testId}: MeasurementDetailsProps) => {
    if (!details.length) {
        return null;
    }
    const content = (
        <div className="measurement-details" data-testid={`${testId}-details`}>
            <dl>
                {details.map(([title, text]) => (
                    <div key={title}>
                        <dt>{title}</dt>
                        <dd>{text}</dd>
                    </div>
                ))}
            </dl>
            {warnings.map(warning => (
                <div key={warning} className="warning">
                    <Icon icon="warning-sign" intent="warning" size={14} />
                    <span>{name ? `${name}: ${warning}` : warning}</span>
                </div>
            ))}
        </div>
    );
    return (
        <PopoverNext className="measurement-details-target" content={content} placement="top-end" animation="minimal" arrow={false}>
            <Button className="measurement-details-button" variant="minimal" size="small" intent="primary" text="Details" data-testid={`${testId}-details-button`} />
        </PopoverNext>
    );
};

/** The number of warnings, with their texts under the pointer */
export const MeasurementWarningsComponent = ({warnings, name, testId}: Omit<MeasurementDetailsProps, "details">) =>
    warnings.length ? (
        <Tooltip
            content={
                <ul className="measurement-warnings">
                    {warnings.map(warning => (
                        <li key={warning}>{name ? `${name}: ${warning}` : warning}</li>
                    ))}
                </ul>
            }
        >
            <Tag intent="warning" icon="warning-sign" minimal={true} data-testid={`${testId}-warnings`}>
                {warnings.length}
            </Tag>
        </Tooltip>
    ) : null;
