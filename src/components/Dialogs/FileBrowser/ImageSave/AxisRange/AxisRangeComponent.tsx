import * as React from "react";
import {AnchorButton, FormGroup, InputGroup, Intent, Label, Tooltip} from "@blueprintjs/core";
import {observer} from "mobx-react";

import {type AxisPlaceRange, FileBrowserStore} from "stores/FileBrowserStore/FileBrowserStore";
import {type FrameStore} from "stores/Frame";
import {findPlaceOfText, formatChannelAxisValue, otherChannelAxisOf} from "utilities/axis/channelAxis";

interface PlaceInputProps {
    label: string;
    /** The value of the chosen place, for the user */
    text: string;
    isValid: boolean;
    /** Takes the place of a text, or does nothing if the text has none. */
    onCommit: (text: string) => void;
    onStep: (step: number) => void;
}

/** A field for a place on an axis. It takes any value, and then shows that of the nearest place. The arrow keys go to the next places. */
const PlaceInput = ({label, text, isValid, onCommit, onStep}: PlaceInputProps) => {
    const [draft, setDraft] = React.useState<string>();
    const commit = () => {
        if (draft !== undefined) {
            onCommit(draft);
            setDraft(undefined);
        }
    };
    const handleKeyDown = (ev: React.KeyboardEvent) => {
        if (ev.key === "Enter") {
            commit();
        } else if (ev.key === "ArrowUp" || ev.key === "ArrowDown") {
            ev.preventDefault();
            setDraft(undefined);
            onStep(ev.key === "ArrowUp" ? 1 : -1);
        }
    };
    return <InputGroup value={draft ?? text} onChange={ev => setDraft(ev.currentTarget.value)} onBlur={commit} onKeyDown={handleKeyDown} intent={isValid ? Intent.NONE : Intent.DANGER} aria-label={label} />;
};

/** The first and the last place to save on an axis that has a slider, such as the time */
export const AxisRangeComponent = observer(({frame, axis, name}: {frame: FrameStore; axis: number; name: string}) => {
    const imageAxis = frame.axesWithPlaces.get(axis);
    const values = React.useMemo(() => otherChannelAxisOf(imageAxis ?? {}), [imageAxis]);
    if (!imageAxis) {
        return null;
    }
    const fileBrowserStore = FileBrowserStore.Instance;
    const range = fileBrowserStore.getSaveAxisRange(axis);
    const lastPlace = values.values.length - 1;
    const current = frame.chosen.pixels.axisPositions.get(axis) ?? 0;
    const unit = values.isDate ? "UTC" : values.unit;
    const format = (place: number) => formatChannelAxisValue({...values, unit: ""}, values.values[place]).replace("T", " ");
    const renderInput = (end: keyof AxisPlaceRange, label: string) => {
        const set = (place: number) => fileBrowserStore.setSaveAxisRange(axis, {...range, [end]: Math.min(Math.max(place, 0), lastPlace)});
        return (
            <PlaceInput
                label={label}
                text={format(range[end])}
                isValid={range.first <= range.last}
                onCommit={text => {
                    const place = findPlaceOfText(values, text);
                    if (place !== undefined) {
                        set(place);
                    }
                }}
                onStep={step => set(range[end] + step)}
            />
        );
    };
    return (
        <div className="range-select" data-testid={`save-axis-range-${axis}`}>
            <FormGroup label={`${name} from`} inline={true}>
                {renderInput("first", `${name} from`)}
                <Label>{unit ? `(${unit})` : ""}</Label>
                <Tooltip content={`Save only the place on the slider: ${format(current)}${unit ? ` ${unit}` : ""}`}>
                    <AnchorButton size="small" text="Current" onClick={() => fileBrowserStore.setSaveAxisRange(axis, {first: current, last: current})} />
                </Tooltip>
            </FormGroup>
            <FormGroup label={`${name} to`} inline={true}>
                {renderInput("last", `${name} to`)}
                <Label>{unit ? `(${unit})` : ""}</Label>
            </FormGroup>
        </div>
    );
});
