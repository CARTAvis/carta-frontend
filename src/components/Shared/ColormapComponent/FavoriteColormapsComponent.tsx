import * as React from "react";
import {Button, Icon, MenuItem} from "@blueprintjs/core";
import {type ItemRenderer, Select} from "@blueprintjs/select";
import {observer} from "mobx-react";

import {PreferenceKeys} from "enums";
import {PreferenceStore} from "stores";
import {COLOR_MAP_GROUPS, COLOR_MAPS_SELECTED} from "utilities";

import {COLORMAP_POPOVER_PROPS, ColormapBlock, matchesName, renderColormapGroups} from "./ColormapComponent";

const RenderList = renderColormapGroups(COLOR_MAP_GROUPS);

/** Chooses the colormaps that the colormap menus show first */
export const FavoriteColormapsComponent = observer(() => {
    const preferences = PreferenceStore.Instance;
    const {favoriteColormaps} = preferences;
    const [activeItem, setActiveItem] = React.useState<string | null>(null);

    const toggle = (colormap: string) => {
        const isFavorite = favoriteColormaps.includes(colormap);
        preferences.setPreference(
            PreferenceKeys.RENDER_CONFIG_FAVORITE_COLORMAPS,
            COLOR_MAPS_SELECTED.filter(name => (name === colormap ? !isFavorite : favoriteColormaps.includes(name)))
        );
    };

    const renderItem: ItemRenderer<string> = (colormap, {handleClick, handleFocus, modifiers, ref}) => {
        if (!modifiers.matchesPredicate) {
            return null;
        }
        return (
            <MenuItem
                key={colormap}
                ref={ref}
                active={modifiers.active}
                icon={
                    <span className="favorite-colormap">
                        <Icon icon={favoriteColormaps.includes(colormap) ? "tick" : "blank"} />
                        <ColormapBlock colormap={colormap} inverted={false} />
                    </span>
                }
                text=""
                label={colormap}
                aria-checked={favoriteColormaps.includes(colormap)}
                role="menuitemcheckbox"
                shouldDismissPopover={false}
                onClick={handleClick}
                onFocus={handleFocus}
            />
        );
    };

    return (
        <Select<string>
            activeItem={activeItem}
            onActiveItemChange={setActiveItem}
            popoverProps={COLORMAP_POPOVER_PROPS}
            itemPredicate={matchesName}
            items={COLOR_MAPS_SELECTED}
            itemRenderer={renderItem}
            itemListRenderer={RenderList}
            onItemSelect={toggle}
        >
            <Button text={favoriteColormaps.length ? `${favoriteColormaps.length} selected` : "None"} endIcon="double-caret-vertical" alignText="right" data-testid="favorite-colormaps-dropdown" />
        </Select>
    );
});
