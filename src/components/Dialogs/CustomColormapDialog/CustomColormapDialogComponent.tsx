import * as React from "react";
import {Button, Classes, type DialogProps, FormGroup, InputGroup, Intent} from "@blueprintjs/core";
import classNames from "classnames";
import {observer} from "mobx-react";

import {DraggableDialogComponent} from "components/Dialogs";
import {ColormapBlock, CustomColormapComponent, NumStepsInputComponent} from "components/Shared";
import {DialogId} from "enums";
import {AppStore} from "stores";
import {CUSTOM_COLORMAP, type SavedCustomColormap} from "utilities";

import "./CustomColormapDialogComponent.scss";

const DEFAULT_WIDTH = 380;
const DEFAULT_HEIGHT = 560;
const MIN_WIDTH = 320;
const MIN_HEIGHT = 300;

/** The name of a custom colormap. It is saved at the end of the input, and only if no other colormap has it. */
const NameInput = ({name, isFree, onChange}: {name: string; isFree: (name: string) => boolean; onChange: (name: string) => void}) => {
    const [text, setText] = React.useState(name);
    React.useEffect(() => setText(name), [name]);
    const isValid = text.trim() === name || (!!text.trim() && isFree(text.trim()));

    const handleEnd = () => {
        if (isValid && text.trim() !== name) {
            onChange(text.trim());
        } else {
            setText(name);
        }
    };

    return (
        <InputGroup
            value={text}
            intent={isValid ? Intent.NONE : Intent.DANGER}
            onValueChange={setText}
            onBlur={handleEnd}
            onKeyDown={ev => ev.key === "Enter" && handleEnd()}
            aria-label="Name of the colormap"
            data-testid="custom-colormap-name"
        />
    );
};

/** Adds, changes and deletes the custom colormaps of the user */
export const CustomColormapDialogComponent = observer(() => {
    const appStore = AppStore.Instance;
    const {customColormaps, addCustomColormap, removeCustomColormap} = appStore.preferenceStore;
    const [selectedName, setSelectedName] = React.useState<string | null>(null);
    const selected = customColormaps.find(({name}) => name === selectedName) ?? customColormaps[0];
    const renderConfig = appStore.activeFrame?.renderConfig;

    const dialogProps: DialogProps = {
        icon: "color-fill",
        className: classNames("custom-colormap-dialog", {[Classes.DARK]: appStore.isDarkTheme}),
        backdropClassName: "minimal-dialog-backdrop",
        canOutsideClickClose: false,
        lazy: true,
        isOpen: appStore.dialogStore.dialogVisible.get(DialogId.CustomColormap) ?? false,
        title: "Custom Colormaps"
    };

    const change = (changes: Partial<SavedCustomColormap>) => {
        const next = {...selected, ...changes};
        appStore.updateCustomColormap(selected.name, next);
        setSelectedName(next.name);
    };

    const handleAdd = () => {
        // Start from the colors of the image, if it has some of its own that are not saved yet.
        const isUnsaved = renderConfig?.colorMap === CUSTOM_COLORMAP && !appStore.preferenceStore.findCustomColormap(renderConfig.customColormap);
        setSelectedName(addCustomColormap(isUnsaved ? {...renderConfig.customColormap, numSteps: renderConfig.numSteps} : {start: "#000000", end: "#ffffff"}));
    };

    const renderRow = (custom: SavedCustomColormap) => (
        <div className="custom-colormap-row" key={custom.name}>
            <Button
                variant="minimal"
                active={custom === selected}
                icon={<ColormapBlock colormap={CUSTOM_COLORMAP} inverted={false} numSteps={custom.numSteps} custom={custom} />}
                text={custom.name}
                ellipsizeText={true}
                onClick={() => setSelectedName(custom.name)}
            />
            <Button
                variant="minimal"
                className={classNames({"custom-colormap-favorite": custom.favorite})}
                icon={custom.favorite ? "star" : "star-empty"}
                aria-label={`Favorite ${custom.name}`}
                aria-pressed={!!custom.favorite}
                onClick={() => appStore.updateCustomColormap(custom.name, {...custom, favorite: !custom.favorite})}
            />
            <Button variant="minimal" icon="trash" aria-label={`Delete ${custom.name}`} onClick={() => removeCustomColormap(custom.name)} />
        </div>
    );

    return (
        <DraggableDialogComponent dialogProps={dialogProps} defaultWidth={DEFAULT_WIDTH} defaultHeight={DEFAULT_HEIGHT} minWidth={MIN_WIDTH} minHeight={MIN_HEIGHT} isResizingEnabled={true} dialogId={DialogId.CustomColormap}>
            <div className="custom-colormap-body">
                {customColormaps.map(renderRow)}
                {!customColormaps.length && <p className={Classes.TEXT_MUTED}>Add a colormap from two or three colors of your choice. All images can use it.</p>}
                <div className="custom-colormap-actions">
                    <Button icon="plus" text="Add" onClick={handleAdd} data-testid="custom-colormap-add" />
                    <Button
                        text="Apply to image"
                        disabled={!selected || !renderConfig}
                        onClick={() => renderConfig?.setColormapStyle({colormap: CUSTOM_COLORMAP, inverted: renderConfig.isInverted, numSteps: selected.numSteps, custom: selected})}
                        data-testid="custom-colormap-apply"
                    />
                </div>
                {selected && (
                    <div className="custom-colormap-settings">
                        <FormGroup label="Name" inline={true}>
                            <NameInput name={selected.name} isFree={name => !customColormaps.some(other => other.name === name)} onChange={name => change({name})} />
                        </FormGroup>
                        <CustomColormapComponent key={selected.name} custom={selected} onChange={change} />
                        <FormGroup label="Steps" inline={true}>
                            <NumStepsInputComponent key={selected.name} numSteps={selected.numSteps ?? 0} onChange={numSteps => change({numSteps})} data-testid="custom-colormap-steps" />
                        </FormGroup>
                    </div>
                )}
            </div>
        </DraggableDialogComponent>
    );
});
