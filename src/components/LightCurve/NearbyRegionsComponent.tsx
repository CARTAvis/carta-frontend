import {Button, Menu, MenuItem, PopoverNext, Tooltip} from "@blueprintjs/core";
import {CARTA} from "carta-protobuf";
import {observer} from "mobx-react";

import {AppStore} from "stores";
import {isMeasurable, MAX_NEARBY_REGIONS} from "stores/Photometry/measurement";
import type {PhotometrySource} from "stores/Photometry/PhotometrySource";

/** Chooses the regions of what is near a point source and does not belong to it */
export const NearbyRegionsComponent = observer(({source, isDisabled}: {source: PhotometrySource; isDisabled: boolean}) => {
    const {nearbyRegions, nearbyRegionIds} = source;
    const chosen = nearbyRegions.map(({region}) => region);
    const ofImage = AppStore.Instance.activeFrame?.regionSet?.regions.filter(isMeasurable) ?? [];
    // The region that is measured can be chosen only if the source can go back to one that was active before.
    const options = [...ofImage.filter(region => region !== source.region?.region || source.hasEarlierRegion), ...chosen.filter(region => !ofImage.includes(region))];

    const toggle = (regionId: number) => {
        const others = nearbyRegionIds.filter(id => id !== regionId);
        source.set({nearbyRegionIds: others.length < nearbyRegionIds.length ? others : [...others, regionId]});
    };

    const hint = (
        <>
            A point region marks another point source. It is fitted too, and found near the point if the position is automatic.
            <br />
            The pixels of a closed region are left out.
        </>
    );

    const menu = (
        <Menu className="light-curve-nearby-menu">
            {options.length === 0 && <MenuItem disabled={true} text="No other point or closed region" />}
            {options.map(region => {
                const isChosen = chosen.includes(region);
                return (
                    <MenuItem
                        key={region.regionId}
                        roleStructure="listoption"
                        selected={isChosen}
                        disabled={!isChosen && nearbyRegionIds.length >= MAX_NEARBY_REGIONS}
                        shouldDismissPopover={false}
                        text={region.nameString}
                        label={region.regionType === CARTA.RegionType.POINT ? "Source" : "Leave out"}
                        onClick={() => toggle(region.regionId)}
                    />
                );
            })}
        </Menu>
    );

    return (
        <PopoverNext content={menu} placement="bottom-start" animation="minimal" arrow={false} disabled={isDisabled}>
            <Tooltip content={hint} disabled={isDisabled}>
                <Button
                    className="light-curve-nearby"
                    alignText="start"
                    endIcon="double-caret-vertical"
                    text={chosen.length ? chosen.map(({nameString}) => nameString).join(", ") : "None"}
                    ellipsizeText={true}
                    disabled={isDisabled}
                    data-testid="light-curve-nearby"
                />
            </Tooltip>
        </PopoverNext>
    );
});
