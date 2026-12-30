import {Button, FormGroup, HTMLSelect} from "@blueprintjs/core";
import {observer} from "mobx-react";

import {ColorPickerComponent} from "components/Shared/ColorPicker/ColorPickerComponent";
import {AppStore} from "stores";
import {type CustomColormap, getCustomColor, MIDTONES, SWATCH_COLORS} from "utilities";

interface CustomColormapComponentProps {
    custom: CustomColormap;
    onChange: (custom: CustomColormap) => void;
}

/** Chooses the colors of the custom colormap */
export const CustomColormapComponent = observer(({custom, onChange}: CustomColormapComponentProps) => {
    const {middle, gamma = 1} = custom;

    const handleMiddleAdd = () => {
        const [r, g, b] = getCustomColor(custom, 0.5).map(Math.round);
        // The color that is there already, so that the image stays the same
        onChange({...custom, middle: `#${[r, g, b].map(value => value.toString(16).padStart(2, "0")).join("")}`});
    };

    const renderPicker = (key: "start" | "middle" | "end") => (
        <ColorPickerComponent
            color={custom[key]!}
            presetColors={SWATCH_COLORS}
            setColor={color => onChange({...custom, [key]: color.hex})}
            disableAlpha={true}
            darkTheme={AppStore.Instance.isDarkTheme}
            data-testid={`custom-colormap-${key}`}
        />
    );

    return (
        <>
            <FormGroup label="From" inline={true}>
                {renderPicker("start")}
            </FormGroup>
            <FormGroup label="Middle" inline={true}>
                {middle ? (
                    <div className="custom-colormap-middle">
                        {renderPicker("middle")}
                        <Button icon="small-cross" variant="minimal" aria-label="Remove the middle color" onClick={() => onChange({...custom, middle: ""})} />
                    </div>
                ) : (
                    <Button text="None" onClick={handleMiddleAdd} data-testid="custom-colormap-add-middle" />
                )}
            </FormGroup>
            <FormGroup label="To" inline={true}>
                {renderPicker("end")}
            </FormGroup>
            <FormGroup label="Midtones" inline={true}>
                <HTMLSelect value={gamma} onChange={ev => onChange({...custom, gamma: Number(ev.currentTarget.value)})} data-testid="custom-colormap-midtones">
                    {[...MIDTONES].map(([value, name]) => (
                        <option key={value} value={value}>
                            {name}
                        </option>
                    ))}
                    {!MIDTONES.has(gamma) && <option value={gamma}>{`Gamma ${gamma}`}</option>}
                </HTMLSelect>
            </FormGroup>
        </>
    );
});
