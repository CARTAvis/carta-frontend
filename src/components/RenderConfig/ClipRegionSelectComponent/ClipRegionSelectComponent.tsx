import {Button, FormGroup, MenuItem} from "@blueprintjs/core";
import {Select} from "@blueprintjs/select";
import {observer} from "mobx-react";

import {SCALING_POPOVER_PROPS} from "components/Shared";
import {RegionId} from "enums";
import type {FrameStore} from "stores/Frame";

/** Chooses the region whose pixels give the clip range, or the whole image */
export const ClipRegionSelectComponent = observer(({frame}: {frame: FrameStore}) => {
    const {renderConfig} = frame;
    const regionId = renderConfig.clipRegionId ?? RegionId.IMAGE;
    const regions = frame.regionSet.regions.filter(region => region.isClosedRegion && !region.isAnnotation && !region.isTemporary);
    const nameOf = (id: number) => (id === RegionId.IMAGE ? "Image" : frame.getRegion(id)?.nameString);
    return (
        <FormGroup label="Range from" inline={true} className="clip-region-select">
            <Select<number>
                activeItem={regionId}
                popoverProps={SCALING_POPOVER_PROPS}
                filterable={false}
                items={[RegionId.IMAGE, ...regions.map(region => region.regionId)]}
                onItemSelect={id => renderConfig.setClipRegion(id === RegionId.IMAGE ? null : id)}
                itemRenderer={(id, {handleClick, modifiers}) => <MenuItem key={id} text={nameOf(id)} active={modifiers.active} onClick={handleClick} />}
            >
                <Button text={nameOf(regionId)} endIcon="double-caret-vertical" alignText="right" ellipsizeText={true} title={nameOf(regionId)} data-testid="clip-region-dropdown" />
            </Select>
        </FormGroup>
    );
});
