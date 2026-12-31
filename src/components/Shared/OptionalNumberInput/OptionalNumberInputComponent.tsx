import * as React from "react";
import {InputGroup} from "@blueprintjs/core";

interface OptionalNumberInputProps {
    /** Undefined for an empty field */
    value: number | undefined;
    /** How the value is written. Left out for all of its digits */
    shownText?: string;
    /** What an empty field shows */
    placeholder: string;
    isDisabled: boolean;
    label: string;
    testId: string;
    /** Reads the text. Undefined for text that does not count */
    parse: (text: string) => {value: number | undefined} | undefined;
    onChange: (value: number | undefined) => void;
}

/** A number, or nothing. It counts after Enter or when the field loses the focus. Escape and other text bring the old one back. */
export const OptionalNumberInputComponent = ({value, shownText, placeholder, isDisabled, label, testId, parse, onChange}: OptionalNumberInputProps) => {
    const saved = shownText ?? (value === undefined ? "" : `${value}`);
    // Undefined while the user does not type
    const [typed, setTyped] = React.useState<string>();

    const commit = () => {
        const read = typed === undefined ? undefined : parse(typed);
        if (read && read.value !== value) {
            onChange(read.value);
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
            className="optional-number-input"
            size="small"
            inputMode="decimal"
            value={typed ?? saved}
            placeholder={placeholder}
            disabled={isDisabled}
            intent={typed !== undefined && !parse(typed) ? "danger" : "none"}
            aria-label={label}
            onValueChange={setTyped}
            onBlur={commit}
            onKeyDown={handleKeyDown}
            data-testid={testId}
        />
    );
};
