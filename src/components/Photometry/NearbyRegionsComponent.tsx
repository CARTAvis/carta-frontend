import {Button, Menu, MenuItem, PopoverNext, Tooltip} from "@blueprintjs/core";
import {CARTA} from "carta-protobuf";
import {observer} from "mobx-react";

import {AppStore} from "stores";
import type {RegionStore} from "stores/Frame";
import {canFitPosition, isMeasurable, MAX_NEARBY_REGIONS, PhotometryMethod} from "stores/Photometry/measurement";
import type {PhotometrySource} from "stores/Photometry/PhotometrySource";

/** Chooses the regions of what is near a source and does not belong to it. An aperture has only closed ones. */
export const NearbyRegionsComponent = observer(({source, isDisabled}: {source: PhotometrySource; isDisabled: boolean}) => {
    const {nearbyRegions, nearbyRegionIds} = source;
    const isAperture = source.method === PhotometryMethod.Aperture;
    const canChoose = (region: RegionStore) => isMeasurable(region) && (!isAperture || (canFitPosition(region) && region !== source.backgroundRegion?.region));
    const chosen = nearbyRegions.map(({region}) => region).filter(canChoose);
    const ofImage = AppStore.Instance.activeFrame?.regionSet?.regions.filter(canChoose) ?? [];
    // The region that is measured can be chosen only if the source can go back to one that was active before.
    const options = [...ofImage.filter(region => region !== source.region?.region || source.hasEarlierRegion), ...chosen.filter(region => !ofImage.includes(region))];

    const toggle = (regionId: number) => {
        const others = nearbyRegionIds.filter(id => id !== regionId);
        source.set({nearbyRegionIds: others.length < nearbyRegionIds.length ? others : [...others, regionId]});
    };

    const hint = isAperture ? (
        "The pixels of these regions are not in the background."
    ) : (
        <>
            A point region marks another point source. It is fitted too, and found near the point if the position is automatic.
            <br />
            The pixels of a closed region are left out.
        </>
    );

    const menu = (
        <Menu className="photometry-nearby-menu">
            {options.length === 0 && <MenuItem disabled={true} text={isAperture ? "No other closed region" : "No other point or closed region"} />}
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
                        label={isAperture ? undefined : region.regionType === CARTA.RegionType.POINT ? "Source" : "Leave out"}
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
                    className="photometry-nearby"
                    alignText="start"
                    endIcon="double-caret-vertical"
                    text={chosen.length ? chosen.map(({nameString}) => nameString).join(", ") : "None"}
                    ellipsizeText={true}
                    disabled={isDisabled}
                    data-testid="photometry-nearby"
                />
            </Tooltip>
        </PopoverNext>
    );
});
