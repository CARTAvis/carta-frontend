import * as React from "react";
import {NumericInput, Tooltip} from "@blueprintjs/core";
import {observer} from "mobx-react";

import type {RenderConfigStore} from "stores/Frame";
import {isNumColors, MAX_NUM_COLORS} from "utilities";

function textOf(numColors: number): string {
    return numColors ? String(numColors) : "";
}

/** Divides the colormap into steps, already while the user types */
export const NumColorsInputComponent = observer(({renderConfig}: {renderConfig: RenderConfigStore}) => {
    const {numColors} = renderConfig;
    const [text, setText] = React.useState(textOf(numColors));

    // Another image, or a change by a script
    React.useEffect(() => setText(textOf(numColors)), [renderConfig, numColors]);

    const handleChange = (_value: number, text: string) => {
        setText(text);
        const value = Number(text);
        // The start of a number can be no valid one, such as the 1 of 12. The image waits for the rest.
        if ((!text.trim() || isNumColors(value)) && value !== numColors) {
            renderConfig.setNumColors(value);
        }
    };

    const restore = () => setText(textOf(numColors));

    return (
        <Tooltip content={`Divide the colormap into 2 to ${MAX_NUM_COLORS} steps. Leave it empty for a smooth colormap`}>
            <NumericInput value={text} placeholder="Smooth" buttonPosition="none" onValueChange={handleChange} onBlur={restore} onKeyDown={ev => ev.key === "Enter" && restore()} data-testid="render-config-num-colors-input" />
        </Tooltip>
    );
});
