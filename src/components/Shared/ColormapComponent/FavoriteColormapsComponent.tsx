import * as React from "react";
import {Button, Icon, MenuItem} from "@blueprintjs/core";
import {type ItemRenderer, Select} from "@blueprintjs/select";
import {observer} from "mobx-react";

import {PreferenceStore} from "stores";
import {COLOR_MAP_GROUPS, COLOR_MAPS_SELECTED, getColormapStyleKey, getColormapStyleName} from "utilities";

import {COLORMAP_POPOVER_PROPS, ColormapBlock, matchesName, renderColormapGroups} from "./ColormapComponent";

/** Chooses the colormaps that the colormap menus show first */
export const FavoriteColormapsComponent = observer(() => {
    const {favoriteColormaps, favoriteColormapStyles, setFavoriteColormap} = PreferenceStore.Instance;
    const [activeItem, setActiveItem] = React.useState<string | null>(null);
    const {items, groups, styles} = React.useMemo(() => {
        const styles = new Map(favoriteColormapStyles.map(style => [getColormapStyleKey(style), style]));
        const keys = [...styles.keys()];
        return {items: [...keys, ...COLOR_MAPS_SELECTED], groups: [{title: "Saved from an image", colormaps: keys}, ...COLOR_MAP_GROUPS], styles};
    }, [favoriteColormapStyles]);
    // With a new function, the menu scrolls back to its active colormap.
    const isFound = React.useCallback((query: string, key: string) => matchesName(query, getColormapStyleName(styles.get(key) ?? {colormap: key})), [styles]);
    const numFavorites = favoriteColormaps.length + styles.size;

    const renderItem: ItemRenderer<string> = (key, {handleClick, handleFocus, modifiers, ref}) => {
        if (!modifiers.matchesPredicate) {
            return null;
        }
        const style = styles.get(key) ?? {colormap: key};
        const isFavorite = styles.has(key) || favoriteColormaps.includes(key);
        return (
            <MenuItem
                key={key}
                ref={ref}
                active={modifiers.active}
                icon={
                    <span className="favorite-colormap">
                        <Icon icon={isFavorite ? "tick" : "blank"} />
                        <ColormapBlock colormap={style.colormap} inverted={!!style.inverted} numColors={style.numColors} custom={style.custom} />
                    </span>
                }
                text=""
                label={getColormapStyleName(style)}
                aria-checked={isFavorite}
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
            onItemSelect={key => setFavoriteColormap(styles.get(key) ?? {colormap: key}, !styles.has(key) && !favoriteColormaps.includes(key))}
        >
            <Button text={numFavorites ? `${numFavorites} selected` : "None"} endIcon="double-caret-vertical" alignText="right" data-testid="favorite-colormaps-dropdown" />
        </Select>
    );
});
