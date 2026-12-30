import * as React from "react";
import {Button, Menu, MenuDivider, MenuItem, type PopoverProps} from "@blueprintjs/core";
import {type ItemListRenderer, type ItemRenderer, Select} from "@blueprintjs/select";
import {observer} from "mobx-react";
// Static assets
import allMaps from "static/allmaps.png";

import {DialogId} from "enums";
import {AppStore, PreferenceStore} from "stores";
import {
    COLOR_MAP_GROUPS,
    COLOR_MAPS_ALL,
    COLOR_MAPS_MONO,
    COLOR_MAPS_SELECTED,
    type ColormapStyle,
    CUSTOM_COLORMAP,
    type CustomColormap,
    CYCLIC_COLOR_MAPS,
    getColormapStyleKey,
    getColormapStyleName,
    getCustomColorText,
    type SavedCustomColormap
} from "utilities";

import "./ColormapComponent.scss";

interface ColormapComponentProps {
    selectedColormap: string;
    inverted: boolean;
    /** The steps of the colormap, or 0 for a smooth one */
    numSteps?: number;
    disabled?: boolean;
    onColormapSelect: (selected: string) => void;
    onColormapHover?: (colormap: string) => void;
    onDropdownOpenChange?: (isOpen: boolean) => void;
    /** Adds the colormaps of one color and the custom ones. */
    enableAdditionalColor?: boolean;
    onCustomSelect?: (custom: SavedCustomColormap) => void;
    onCustomHover?: (custom: SavedCustomColormap) => void;
    /** Whether the values are angles. Then the cyclic colormaps come first. */
    isAngle?: boolean;
    /** The colors of the image, if it uses a custom colormap */
    custom?: CustomColormap;
    /** Lets the user save and choose favorites with settings. Only an image has all the settings. */
    styles?: ColormapStyleProps;
}

interface ColormapStyleProps {
    /** The style that the image has without a preview */
    current: ColormapStyle;
    onSelect: (style: ColormapStyle) => void;
    onHover: (style: ColormapStyle) => void;
}

// eslint-disable-next-line @typescript-eslint/naming-convention
const ColorMapSelect = Select<string>;
export const COLORMAP_POPOVER_PROPS: Partial<PopoverProps> = {minimal: true, position: "auto-end", popoverClassName: "colormap-select-popover colormap-search-popover"};
const NO_STYLES: ColormapStyle[] = [];

const FAVORITES_TITLE = "Favorites";

interface MenuGroup {
    title?: string;
    colormaps: string[];
}

/** Returns the key of a built-in colormap in the favorites. In its own group, the key is the name. */
function favoriteKey(colormap: string): string {
    return `favorite-colormap:${colormap}`;
}

/** Returns the key of a custom colormap in the menu. A favorite is in the menu twice, with a key for each place. */
function customKey({name}: SavedCustomColormap, isFavorite = false): string {
    return `${isFavorite ? "favorite" : "custom"}:${name}`;
}

/** Returns the colormaps of the menu, in groups. The favorites come first, and then the cyclic ones for angles. A favorite is in its own group too. */
function getColormapGroups(isAngle: boolean, hasAdditionalColor: boolean, favorites: string[], styleKeys: string[], customs: Map<string, SavedCustomColormap>, hasUnsaved: boolean): MenuGroup[] {
    const ordered = isAngle ? [CYCLIC_COLOR_MAPS, ...COLOR_MAP_GROUPS.filter(group => group !== CYCLIC_COLOR_MAPS)] : COLOR_MAP_GROUPS;
    const customList = [...new Set(customs.values())];
    return [
        {title: FAVORITES_TITLE, colormaps: [...favorites, ...customList.filter(({favorite: isFavorite}) => isFavorite).map(custom => customKey(custom, true)), ...styleKeys]},
        ...ordered,
        {title: undefined, colormaps: hasAdditionalColor ? [...COLOR_MAPS_MONO.keys()] : []},
        {title: "Custom", colormaps: [...(hasUnsaved ? [CUSTOM_COLORMAP] : []), ...customList.map(custom => customKey(custom))]}
    ].filter(({colormaps}) => colormaps.length);
}

/** Whether a search finds a colormap */
export function matchesName(query: string, colormap: string): boolean {
    return colormap.toLowerCase().includes(query.trim().toLowerCase());
}

/**
 * Shows the found colormaps under the titles of their groups.
 *
 * @param favoriteAction - An item at the end of the favorites
 * @param endAction - An item at the end of the menu
 */
export function renderColormapGroups(groups: MenuGroup[], favoriteAction?: React.ReactNode, endAction?: React.ReactNode): ItemListRenderer<string> {
    return ({items, filteredItems, renderItem, itemsParentRef, menuProps}) => {
        const found = groups.map(({title, colormaps}) => ({title, colormaps: colormaps.filter(colormap => filteredItems.includes(colormap))})).filter(({colormaps}) => colormaps.length);
        return (
            <Menu role="listbox" {...menuProps} ulRef={itemsParentRef}>
                {favoriteAction && found[0]?.title !== FAVORITES_TITLE && (
                    <>
                        <MenuDivider title={FAVORITES_TITLE} />
                        {favoriteAction}
                    </>
                )}
                {found.map(({title, colormaps}, i) => (
                    <React.Fragment key={title ?? ""}>
                        {(title || i > 0) && <MenuDivider title={title} />}
                        {colormaps.map(colormap => renderItem(colormap, items.indexOf(colormap)))}
                        {title === FAVORITES_TITLE && favoriteAction}
                    </React.Fragment>
                ))}
                {!found.length && <MenuItem disabled={true} text="No results" />}
                {endAction}
            </Menu>
        );
    };
}

export const ColormapComponent: React.FC<ColormapComponentProps> = observer(props => {
    const [activeItem, setActiveItem] = React.useState(props.selectedColormap);
    const [isDropdownOpen, setIsDropdownOpen] = React.useState(false);
    const {isAngle = false, enableAdditionalColor: hasAdditionalColor = false} = props;
    const {favoriteColormaps, favoriteColormapStyles, setFavoriteColormap, customColormaps, findCustomColormap} = PreferenceStore.Instance;
    const favoriteStyles = props.styles ? favoriteColormapStyles : NO_STYLES;

    // The custom colormap of the image, which the list of the user can have or not
    const baseColormap = props.styles?.current.colormap ?? props.selectedColormap;
    const baseCustom = props.styles?.current.custom ?? props.custom;
    const saved = baseColormap === CUSTOM_COLORMAP && baseCustom ? findCustomColormap(baseCustom) : undefined;
    const ownKey = favoriteColormaps.includes(baseColormap) ? favoriteKey(baseColormap) : baseColormap;
    const selectedKey = saved ? customKey(saved, saved.favorite) : ownKey;
    // While the menu is open, it keeps the item of the image, also when the image shows another colormap.
    const [unsaved, setUnsaved] = React.useState<CustomColormap | undefined>(undefined);
    const nextUnsaved = baseColormap === CUSTOM_COLORMAP && !saved ? baseCustom : undefined;

    // Keep the lists between renders. A new list makes the menu preview its first colormap.
    const {groups, items, styles, customs, favorites} = React.useMemo(() => {
        const styles = new Map(favoriteStyles.map(style => [getColormapStyleKey(style), style]));
        const customs = new Map(hasAdditionalColor ? customColormaps.flatMap(custom => [true, false].map(isFavorite => [customKey(custom, isFavorite), custom] as const)) : []);
        const favorites = new Map(favoriteColormaps.map(colormap => [favoriteKey(colormap), colormap]));
        const groups = getColormapGroups(isAngle, hasAdditionalColor, [...favorites.keys()], [...styles.keys()], customs, !!unsaved);
        return {groups, items: groups.flatMap(({colormaps}) => colormaps), styles, customs, favorites};
    }, [isAngle, hasAdditionalColor, favoriteColormaps, favoriteStyles, customColormaps, unsaved]);
    const [query, setQuery] = React.useState("");
    const nameOf = React.useCallback((key: string) => customs.get(key)?.name ?? getColormapStyleName(styles.get(key) ?? {colormap: favorites.get(key) ?? key}), [customs, styles, favorites]);
    // With a new function, the menu scrolls back to its active colormap.
    const isFound = React.useCallback((text: string, key: string) => matchesName(text, nameOf(key)), [nameOf]);

    React.useEffect(() => {
        if (!isDropdownOpen) {
            setActiveItem(selectedKey);
            setUnsaved(nextUnsaved);
        }
    }, [isDropdownOpen, selectedKey, nextUnsaved]);

    const handleActiveItemChange = (key: string | null) => {
        // The list also makes its first colormap active when its order changes, such as for another polarization, although the menu is closed.
        if (key === null || !isDropdownOpen) {
            return;
        }
        setActiveItem(key);
        handleHover(key);
    };

    const handleHover = (key: string) => {
        const [style, custom] = [styles.get(key), customs.get(key)];
        if (style) {
            props.styles?.onHover(style);
        } else if (custom) {
            props.onCustomHover?.(custom);
        } else {
            props.onColormapHover?.(favorites.get(key) ?? key);
        }
    };

    const handleSelect = (key: string) => {
        const [style, custom] = [styles.get(key), customs.get(key)];
        if (style) {
            props.styles?.onSelect(style);
        } else if (custom) {
            props.onCustomSelect?.(custom);
        } else {
            props.onColormapSelect(favorites.get(key) ?? key);
        }
    };

    // The colormaps of the menu keep the settings of the image while it shows a favorite with other ones.
    const {inverted: isMenuInverted = false, numSteps: menuNumSteps} = props.styles?.current ?? {inverted: props.inverted, numSteps: props.numSteps};

    const renderColormapSelectItem: ItemRenderer<string> = (key, {handleClick, handleFocus, modifiers, ref}) => {
        if (!modifiers.matchesPredicate) {
            return null;
        }
        const [style, custom] = [styles.get(key), customs.get(key)];
        let colormapBlock = <ColormapBlock colormap={favorites.get(key) ?? key} inverted={isMenuInverted} numSteps={menuNumSteps} custom={unsaved} />;
        if (style) {
            colormapBlock = <ColormapBlock colormap={style.colormap} inverted={!!style.inverted} numSteps={style.numSteps} custom={style.custom} />;
        } else if (custom) {
            colormapBlock = <ColormapBlock colormap={CUSTOM_COLORMAP} inverted={isMenuInverted} numSteps={custom.numSteps} custom={custom} />;
        }
        const handleRemove = (ev: React.MouseEvent) => {
            ev.stopPropagation();
            ev.preventDefault();
            // The next item becomes the active one. Without this, the menu makes its first item active and scrolls to it.
            setActiveItem(items[items.indexOf(key) + 1] ?? items[0]);
            if (style) {
                setFavoriteColormap(style, false);
            } else if (custom) {
                PreferenceStore.Instance.replaceCustomColormap(custom.name, {...custom, favorite: false});
            } else {
                setFavoriteColormap({colormap: favorites.get(key) ?? key}, false);
            }
            if (props.styles) {
                props.styles.onHover(props.styles.current);
            } else {
                handleHover(selectedKey);
            }
        };
        return (
            <MenuItem
                ref={ref}
                active={modifiers.active}
                disabled={modifiers.disabled}
                labelElement={
                    <span className="colormap-label">
                        <span title={nameOf(key)}>{nameOf(key)}</span>
                        {(style || (custom && key === customKey(custom, true)) || favorites.has(key)) && <Button icon="small-cross" variant="minimal" size="small" aria-label="Remove from favorites" onClick={handleRemove} />}
                    </span>
                }
                key={key}
                onClick={handleClick}
                onFocus={handleFocus}
                onMouseEnter={() => handleHover(key)}
                text=""
                icon={colormapBlock}
            />
        );
    };

    const popoverProps = {
        ...COLORMAP_POPOVER_PROPS,
        onInteraction: (isOpen: boolean) => {
            setIsDropdownOpen(isOpen);
            if (isOpen) {
                setActiveItem(selectedKey);
                setUnsaved(nextUnsaved);
                setQuery("");
            }
            props.onDropdownOpenChange?.(isOpen);
        }
    };

    const current = props.styles?.current;
    const currentKey = current && getColormapStyleKey(current);
    // A custom colormap with its own settings is a favorite by its star.
    const isSavedCustom = saved && !current?.inverted && (saved.numSteps ?? 0) === (current?.numSteps ?? 0);
    const addFavoriteItem = current && currentKey && !isSavedCustom && !query.trim() && !favoriteColormaps.includes(currentKey) && !styles.has(currentKey) && (
        <MenuItem
            icon="plus"
            text="Add to favorites"
            labelElement={
                <span className="colormap-label">
                    <ColormapBlock colormap={current.colormap} inverted={!!current.inverted} numSteps={current.numSteps} custom={current.custom} />
                </span>
            }
            shouldDismissPopover={false}
            onMouseEnter={() => props.styles?.onHover(current)}
            onClick={() => {
                // The menu shows the new favorite, and does not scroll to the item in the other group.
                setActiveItem(COLOR_MAPS_SELECTED.includes(currentKey) ? favoriteKey(currentKey) : currentKey);
                setFavoriteColormap(current, true);
            }}
        />
    );
    const addCustomItem = hasAdditionalColor && !query.trim() && (
        <>
            <MenuDivider />
            <MenuItem icon="plus" text="Add custom..." onClick={() => AppStore.Instance.dialogStore.showDialog(DialogId.CustomColormap)} data-testid="add-custom-colormap" />
        </>
    );
    const colormapBlock = <ColormapBlock colormap={props.selectedColormap} inverted={props.inverted} numSteps={props.numSteps} custom={props.custom} />;
    return (
        <ColorMapSelect
            disabled={props.disabled}
            activeItem={activeItem}
            onActiveItemChange={handleActiveItemChange}
            popoverProps={popoverProps}
            query={query}
            onQueryChange={setQuery}
            resetOnQuery={false}
            itemPredicate={isFound}
            items={items}
            onItemSelect={handleSelect}
            itemRenderer={renderColormapSelectItem}
            itemListRenderer={renderColormapGroups(groups, addFavoriteItem, addCustomItem)}
        >
            <Button disabled={props.disabled} text={colormapBlock} endIcon="double-caret-vertical" alignText={"right"} data-testid="colormap-dropdown" />
        </ColorMapSelect>
    );
});

/** The preview has room for this many steps. */
const MAX_SHOWN_STEPS = 32;

export const ColormapBlock = ({
    colormap,
    inverted: isInverted,
    numSteps = 0,
    roundIcon: isRoundIcon = false,
    custom = {start: "#000000", end: "#ffffff"}
}: {
    colormap: string;
    inverted: boolean;
    numSteps?: number;
    roundIcon?: boolean;
    custom?: CustomColormap;
}) => {
    const blockHeight = 15;
    const isCustom = colormap === CUSTOM_COLORMAP;
    const monoColor = COLOR_MAPS_MONO.get(colormap);

    let backgroundImage: string;
    let height = "300%";
    let top = `calc(-300% - ${blockHeight}px)`;
    if (isCustom || monoColor) {
        backgroundImage = isCustom ? `linear-gradient(to right, ${Array.from({length: 33}, (_value, i) => getCustomColorText(custom, i / 32)).join(", ")})` : `linear-gradient(to right, black, ${monoColor})`;
    } else {
        backgroundImage = `url(${allMaps})`;
        height = `calc(300% * ${COLOR_MAPS_ALL.length - COLOR_MAPS_MONO.size})`;
        top = `calc(300% * -${COLOR_MAPS_ALL.indexOf(colormap)} - ${blockHeight}px)`;
    }

    const size = isRoundIcon && !isCustom ? {width: `${blockHeight}px`, borderRadius: "100%"} : {};
    const style = {transform: `scaleX(${isInverted ? -1 : 1})`, height: `${blockHeight}px`, ...size};
    if (numSteps > 1 && numSteps <= MAX_SHOWN_STEPS) {
        return (
            <div className="colormap-block colormap-steps" style={style}>
                {Array.from({length: numSteps}, (_step, i) => {
                    const position = i / (numSteps - 1);
                    // For an image, a hundredth of the colormap at the place where the step takes its color
                    const stepStyle = isCustom ? {backgroundColor: getCustomColorText(custom, position)} : {backgroundImage, backgroundSize: `10000% ${height}`, backgroundPosition: `${100 * position}% ${top}`};
                    return <div key={i} style={stepStyle} />;
                })}
            </div>
        );
    }
    return <div className="colormap-block" style={{...style, backgroundImage, backgroundSize: `100% ${height}`, backgroundPosition: `0 ${top}`}} />;
};
