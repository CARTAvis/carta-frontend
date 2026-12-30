import * as React from "react";
import {Alert, Button, Classes, FormGroup, MenuDivider, MenuItem} from "@blueprintjs/core";
import {type ItemRenderer, Select} from "@blueprintjs/select";
import classNames from "classnames";
import {observer} from "mobx-react";

import {SCALING_POPOVER_PROPS} from "components/Shared";
import {AppStore} from "stores";
import type {FrameStore} from "stores/Frame";

/** The pixels of the histogram and the clip range: of the shown channel, of all channels, or of a region with this id in the shown channel */
type HistogramSource = "channel" | "cube" | number;

interface HistogramConfigProps {
    frame: FrameStore;
    onCubeHistogramSelected: () => void;
    shouldWarnOnCube: boolean;
    isCubeDisabled: boolean;
}

export const HistogramConfigComponent = observer(({frame, onCubeHistogramSelected, shouldWarnOnCube, isCubeDisabled}: HistogramConfigProps) => {
    const [isAlertOpen, setIsAlertOpen] = React.useState(false);
    const {renderConfig} = frame;
    const hasChannels = frame.frameInfo.fileInfoExtended.depth > 1;
    const regionIds = frame.isPreview ? [] : frame.regionSet.regions.filter(region => region.isClosedRegion && !region.isAnnotation && !region.isTemporary).map(region => region.regionId);
    if (!hasChannels && !regionIds.length) {
        return null;
    }

    const items: HistogramSource[] = ["channel", ...(hasChannels ? ["cube" as const] : []), ...regionIds];
    const activeItem = renderConfig.clipRegionId ?? (renderConfig.isUsingCubeHistogram ? "cube" : "channel");
    const nameOf = (source: HistogramSource) => {
        if (source === "cube") {
            return "Per-cube";
        } else if (source === "channel") {
            return hasChannels ? "Per-channel" : "Image";
        }
        return frame.getRegion(source)?.nameString;
    };

    const handleSelect = (source: HistogramSource) => {
        if (source === "channel") {
            renderConfig.setUseCubeHistogram(false);
            renderConfig.setClipRegion(null);
        } else if (source !== "cube") {
            renderConfig.setClipRegion(source);
        } else if (renderConfig.cubeHistogram) {
            renderConfig.setUseCubeHistogram(true);
        } else if (shouldWarnOnCube) {
            setIsAlertOpen(true);
        } else {
            onCubeHistogramSelected();
        }
    };

    const renderItem: ItemRenderer<HistogramSource> = (source, {handleClick, modifiers}) => (
        <React.Fragment key={source}>
            {source === regionIds[0] && <MenuDivider />}
            <MenuItem text={nameOf(source)} active={modifiers.active} disabled={modifiers.disabled} onClick={handleClick} />
        </React.Fragment>
    );

    return (
        <>
            <FormGroup label="Histogram" inline={true}>
                <Select<HistogramSource>
                    activeItem={activeItem}
                    popoverProps={SCALING_POPOVER_PROPS}
                    filterable={false}
                    items={items}
                    itemDisabled={source => source === "cube" && isCubeDisabled}
                    onItemSelect={handleSelect}
                    itemRenderer={renderItem}
                >
                    <Button text={nameOf(activeItem)} endIcon="double-caret-vertical" alignText="right" ellipsizeText={true} title={nameOf(activeItem)} data-testid="histogram-mode-dropdown" />
                </Select>
            </FormGroup>
            <Alert
                className={classNames({[Classes.DARK]: AppStore.Instance.isDarkTheme})}
                icon="time"
                isOpen={isAlertOpen}
                onCancel={() => setIsAlertOpen(false)}
                onConfirm={() => {
                    setIsAlertOpen(false);
                    onCubeHistogramSelected();
                }}
                cancelButtonText="Cancel"
            >
                <p>Calculating a cube histogram may take a long time, depending on the size of the file. Are you sure you want to continue?</p>
            </Alert>
        </>
    );
});
