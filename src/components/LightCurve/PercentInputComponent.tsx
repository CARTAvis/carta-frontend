import * as React from "react";
import {InputGroup} from "@blueprintjs/core";

import {parsePercent} from "./samplesTable";

interface PercentInputProps {
    /** Undefined for an empty field */
    value: number | undefined;
    /** What an empty field shows */
    placeholder: string;
    isDisabled: boolean;
    label: string;
    testId: string;
    onChange: (value: number | undefined) => void;
}

/** A percentage from 0 to 100, or nothing. It counts after Enter or when the field loses the focus. Escape and other text bring the old one back. */
export const PercentInputComponent = ({value, placeholder, isDisabled, label, testId, onChange}: PercentInputProps) => {
    const saved = value === undefined ? "" : `${value}`;
    // Undefined while the user does not type
    const [typed, setTyped] = React.useState<string>();

    const commit = () => {
        const percent = typed === undefined ? undefined : parsePercent(typed);
        if (percent && percent.value !== value) {
            onChange(percent.value);
        }
        setTyped(undefined);
    };

    const handleKeyDown = (ev: React.KeyboardEvent<HTMLInputElement>) => {
        if (ev.key === "Enter") {
            commit();
        } else if (ev.key === "Escape" && typed !== undefined) {
            // The dialog stays open.
            ev.stopPropagation();
            setTyped(undefined);
        }
    };

    return (
        <InputGroup
            className="light-curve-percent"
            size="small"
            inputMode="decimal"
            value={typed ?? saved}
            placeholder={placeholder}
            disabled={isDisabled}
            intent={typed !== undefined && !parsePercent(typed) ? "danger" : "none"}
            aria-label={label}
            onValueChange={setTyped}
            onBlur={commit}
            onKeyDown={handleKeyDown}
            data-testid={testId}
        />
    );
};
