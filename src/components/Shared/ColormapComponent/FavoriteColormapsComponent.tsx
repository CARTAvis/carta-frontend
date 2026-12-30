import * as React from "react";
import {Button, Icon, MenuItem} from "@blueprintjs/core";
import {type ItemRenderer, Select} from "@blueprintjs/select";
import {observer} from "mobx-react";

import {PreferenceStore} from "stores";
import {COLOR_MAP_GROUPS, COLOR_MAPS_SELECTED, type ColormapStyle, CUSTOM_COLORMAP, getColormapStyleKey, getColormapStyleName} from "utilities";

import {COLORMAP_POPOVER_PROPS, ColormapBlock, matchesName, renderColormapGroups} from "./ColormapComponent";

/** Chooses the colormaps that the colormap menus show first */
export const FavoriteColormapsComponent = observer(() => {
    const {favoriteColormaps, favoriteColormapStyles, setFavoriteColormap, customColormaps, replaceCustomColormap} = PreferenceStore.Instance;
    const [activeItem, setActiveItem] = React.useState<string | null>(null);
    const {items, groups, styles, customs} = React.useMemo(() => {
        const styles = new Map(favoriteColormapStyles.map(style => [getColormapStyleKey(style), style]));
        const keys = [...styles.keys()];
        const customs = new Map(customColormaps.map(custom => [`custom:${custom.name}`, custom]));
        const groups = [{title: "Saved from an image", colormaps: keys}, {title: "Custom", colormaps: [...customs.keys()]}, ...COLOR_MAP_GROUPS];
        return {items: [...keys, ...customs.keys(), ...COLOR_MAPS_SELECTED], groups, styles, customs};
    }, [favoriteColormapStyles, customColormaps]);
    const isFavorite = (key: string) => customs.get(key)?.favorite || styles.has(key) || favoriteColormaps.includes(key);
    const numFavorites = items.filter(isFavorite).length;
    const styleOf = React.useCallback(
        (key: string): ColormapStyle => {
            const custom = customs.get(key);
            return custom ? {colormap: CUSTOM_COLORMAP, numSteps: custom.numSteps, custom} : (styles.get(key) ?? {colormap: key});
        },
        [styles, customs]
    );
    // With a new function, the menu scrolls back to its active colormap.
    const isFound = React.useCallback((query: string, key: string) => matchesName(query, getColormapStyleName(styleOf(key))), [styleOf]);

    const toggle = (key: string) => {
        const custom = customs.get(key);
        if (custom) {
            replaceCustomColormap(custom.name, {...custom, favorite: !custom.favorite});
        } else {
            setFavoriteColormap(styleOf(key), !isFavorite(key));
        }
    };

    const renderItem: ItemRenderer<string> = (key, {handleClick, handleFocus, modifiers, ref}) => {
        if (!modifiers.matchesPredicate) {
            return null;
        }
        const style = styleOf(key);
        return (
            <MenuItem
                key={key}
                ref={ref}
                active={modifiers.active}
                icon={
                    <span className="favorite-colormap">
                        <Icon icon={isFavorite(key) ? "tick" : "blank"} />
                        <ColormapBlock colormap={style.colormap} inverted={!!style.inverted} numSteps={style.numSteps} custom={style.custom} />
                    </span>
                }
                text=""
                label={customs.get(key)?.name ?? getColormapStyleName(style)}
                aria-checked={!!isFavorite(key)}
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
            itemPredicate={isFound}
            items={items}
            itemRenderer={renderItem}
            itemListRenderer={renderColormapGroups(groups)}
            onItemSelect={toggle}
        >
            <Button text={numFavorites ? `${numFavorites} selected` : "None"} endIcon="double-caret-vertical" alignText="right" data-testid="favorite-colormaps-dropdown" />
        </Select>
    );
});
