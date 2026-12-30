import * as React from "react";
import {NumericInput, Tooltip} from "@blueprintjs/core";

import {isNumSteps, MAX_NUM_STEPS} from "utilities/color/colormapStyle";

interface NumStepsInputComponentProps {
    /** The number of steps, or 0 for a smooth colormap */
    numSteps: number;
    onChange: (numSteps: number) => void;
    "data-testid"?: string;
}

function textOf(numSteps: number): string {
    return numSteps ? String(numSteps) : "";
}

/** Divides a colormap into steps, already while the user types */
export const NumStepsInputComponent = ({numSteps, onChange, "data-testid": testId}: NumStepsInputComponentProps) => {
    const [text, setText] = React.useState(textOf(numSteps));

    // Another image, or a change by a script
    React.useEffect(() => setText(textOf(numSteps)), [numSteps]);

    const handleChange = (_value: number, text: string) => {
        setText(text);
        const value = Number(text);
        // The start of a number can be no valid one, such as the 1 of 12. The image waits for the rest.
        if ((!text.trim() || isNumSteps(value)) && value !== numSteps) {
            onChange(value);
        }
    };

    const restore = () => setText(textOf(numSteps));

    return (
        <Tooltip content={`Divide the colormap into 2 to ${MAX_NUM_STEPS} steps. Leave it empty for a smooth colormap`}>
            <NumericInput value={text} placeholder="Smooth" buttonPosition="none" onValueChange={handleChange} onBlur={restore} onKeyDown={ev => ev.key === "Enter" && restore()} data-testid={testId} />
        </Tooltip>
    );
};
