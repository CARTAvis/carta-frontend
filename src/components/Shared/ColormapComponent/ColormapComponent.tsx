import * as React from "react";
import {Button, Classes, Menu, MenuDivider, MenuItem, PopoverNext, type PopoverProps} from "@blueprintjs/core";
import {type ItemListRenderer, type ItemRenderer, Select} from "@blueprintjs/select";
import Sketch from "@uiw/react-color-sketch";
import classNames from "classnames";
import * as _ from "lodash";
import {observer} from "mobx-react";
// Static assets
import allMaps from "static/allmaps.png";

import {AppStore, PreferenceStore} from "stores";
import {RenderConfigStore} from "stores/Frame";
import {COLOR_MAP_GROUPS, COLOR_MAPS_ALL, COLOR_MAPS_MONO, type ColormapStyle, type CustomColormap, CYCLIC_COLOR_MAPS, getColormapStyleKey, getColormapStyleName, getCustomColorText} from "utilities";

import "./ColormapComponent.scss";

interface ColormapComponentProps {
    selectedColormap: string;
    inverted: boolean;
    /** The steps of the colormap, or 0 for a smooth one */
    numColors?: number;
    disabled?: boolean;
    onColormapSelect: (selected: string) => void;
    onColormapHover?: (colormap: string) => void;
    onDropdownOpenChange?: (isOpen: boolean) => void;
    /** Adds a panel for the end color of the custom colormap. */
    onCustomColorSelect?: (selected: string) => void;
    enableAdditionalColor?: boolean;
    /** Whether the values are angles. Then the cyclic colormaps come first. */
    isAngle?: boolean;
    /** The colors of the custom colormap */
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
const ADDITIONAL_COLOR_MAPS = [...COLOR_MAPS_MONO.keys(), RenderConfigStore.COLOR_MAPS_CUSTOM];
const NO_STYLES: ColormapStyle[] = [];

const FAVORITES_TITLE = "Favorites";

interface MenuGroup {
    title?: string;
    colormaps: string[];
}

/** Returns the colormaps of the menu, in groups. The favorites come first, and then the cyclic ones for angles. A favorite is not in its own group again. */
function getColormapGroups(isAngle: boolean, hasAdditionalColor: boolean, hasPanel: boolean, favorites: string[], styleKeys: string[]) {
    const ordered = isAngle ? [CYCLIC_COLOR_MAPS, ...COLOR_MAP_GROUPS.filter(group => group !== CYCLIC_COLOR_MAPS)] : COLOR_MAP_GROUPS;
    const others = ordered.map(({title, colormaps}) => ({title, colormaps: colormaps.filter(colormap => !favorites.includes(colormap))}));
    const groups: MenuGroup[] = [{title: FAVORITES_TITLE, colormaps: [...favorites, ...styleKeys]}, ...others].filter(({colormaps}) => colormaps.length);
    if (hasAdditionalColor) {
        groups.push({colormaps: hasPanel ? [...ADDITIONAL_COLOR_MAPS, RenderConfigStore.COLOR_MAPS_PANEL] : ADDITIONAL_COLOR_MAPS});
    }
    return {groups, items: groups.flatMap(({colormaps}) => colormaps)};
}

/** Whether a search finds a colormap */
export function matchesName(query: string, colormap: string): boolean {
    return colormap.toLowerCase().includes(query.trim().toLowerCase());
}

/**
 * Shows the found colormaps under the titles of their groups.
 *
 * @param favoriteAction - An item at the end of the favorites
 */
export function renderColormapGroups(groups: MenuGroup[], favoriteAction?: React.ReactNode): ItemListRenderer<string> {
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
            </Menu>
        );
    };
}

export const ColormapComponent: React.FC<ColormapComponentProps> = observer(props => {
    const [activeItem, setActiveItem] = React.useState(props.selectedColormap);
    const [isDropdownOpen, setIsDropdownOpen] = React.useState(false);
    // Keep the lists between renders. A new list makes the menu preview its first colormap.
    const {isAngle = false, enableAdditionalColor: hasAdditionalColor = false} = props;
    const hasPanel = !!props.onCustomColorSelect;
    const {favoriteColormaps, favoriteColormapStyles, setFavoriteColormap} = PreferenceStore.Instance;
    const favoriteStyles = props.styles ? favoriteColormapStyles : NO_STYLES;
    const {groups, items, styles} = React.useMemo(() => {
        const styles = new Map(favoriteStyles.map(style => [getColormapStyleKey(style), style]));
        return {...getColormapGroups(isAngle, hasAdditionalColor, hasPanel, favoriteColormaps, [...styles.keys()]), styles};
    }, [isAngle, hasAdditionalColor, hasPanel, favoriteColormaps, favoriteStyles]);
    const [query, setQuery] = React.useState("");
    // With a new function, the menu scrolls back to its active colormap.
    const isFound = React.useCallback((text: string, colormap: string) => (colormap === RenderConfigStore.COLOR_MAPS_PANEL ? !text.trim() : matchesName(text, getColormapStyleName(styles.get(colormap) ?? {colormap}))), [styles]);

    React.useEffect(() => {
        if (!isDropdownOpen) {
            setActiveItem(props.selectedColormap);
        }
    }, [isDropdownOpen, props.selectedColormap]);

    const handleActiveItemChange = (colormap: string | null) => {
        // The list also makes its first colormap active when its order changes, such as for another polarization, although the menu is closed.
        if (colormap === null || !isDropdownOpen) {
            return;
        }
        setActiveItem(colormap);
        if (colormap !== RenderConfigStore.COLOR_MAPS_PANEL) {
            handleColormapHover(colormap);
        }
    };

    const handleColormapHover = (colormap: string) => {
        const style = styles.get(colormap);
        if (style) {
            props.styles?.onHover(style);
        } else {
            props.onColormapHover?.(colormap);
        }
    };

    const handleColormapSelect = (colormap: string) => {
        const style = styles.get(colormap);
        if (style) {
            props.styles?.onSelect(style);
        } else {
            props.onColormapSelect(colormap);
        }
    };

    // The colormaps of the menu keep the settings of the image while it shows a favorite with other ones.
    const {inverted: isMenuInverted = false, numColors: menuNumColors} = props.styles?.current ?? {inverted: props.inverted, numColors: props.numColors};
    const menuCustom = props.styles?.current.custom ?? props.custom;

    const renderColormapSelectItem: ItemRenderer<string> = (colormap, {handleClick, handleFocus, modifiers, ref}) => {
        const shouldDisableAlpha = true;
        const changeDelay = 100;

        if (!modifiers.matchesPredicate) {
            return null;
        }

        if (colormap === RenderConfigStore.COLOR_MAPS_PANEL) {
            const popoverClassName = classNames("color-picker-popup", {[Classes.DARK]: AppStore.Instance.isDarkTheme});

            const handleEndColorChange = _.throttle((color: any) => {
                props.onCustomColorSelect?.(color.hex);
                props.onColormapSelect(RenderConfigStore.COLOR_MAPS_CUSTOM);
            }, changeDelay);

            return (
                <div key={"custom-color"} className={"raster-custom-color"}>
                    <PopoverNext placement="left" shouldReturnFocusOnClose={false} popoverClassName={popoverClassName} content={<Sketch color={props.custom?.end} onChange={handleEndColorChange} disableAlpha={shouldDisableAlpha} />}>
                        <Button text={"Color panel"} className="raster-color-swatch-button" />
                    </PopoverNext>
                </div>
            );
        } else {
            const style = styles.get(colormap);
            const colormapBlock = style ? (
                <ColormapBlock colormap={style.colormap} inverted={!!style.inverted} numColors={style.numColors} custom={style.custom} />
            ) : (
                <ColormapBlock colormap={colormap} inverted={isMenuInverted} numColors={menuNumColors} custom={menuCustom} />
            );
            const handleRemove = (ev: React.MouseEvent) => {
                ev.stopPropagation();
                ev.preventDefault();
                setFavoriteColormap(style!, false);
                props.styles?.onHover(props.styles.current);
            };
            return (
                <MenuItem
                    ref={ref}
                    active={modifiers.active}
                    disabled={modifiers.disabled}
                    label={style ? undefined : colormap}
                    labelElement={
                        style && (
                            <span className="favorite-colormap-label">
                                {getColormapStyleName(style)}
                                <Button icon="small-cross" variant="minimal" size="small" aria-label="Remove from favorites" onClick={handleRemove} />
                            </span>
                        )
                    }
                    key={colormap}
                    onClick={handleClick}
                    onFocus={handleFocus}
                    onMouseEnter={() => handleColormapHover(colormap)}
                    text=""
                    icon={colormapBlock}
                />
            );
        }
    };

    const popoverProps = {
        ...COLORMAP_POPOVER_PROPS,
        onInteraction: (isOpen: boolean) => {
            setIsDropdownOpen(isOpen);
            if (isOpen) {
                setActiveItem(props.selectedColormap);
                setQuery("");
            }
            props.onDropdownOpenChange?.(isOpen);
        }
    };

    const current = props.styles?.current;
    const currentKey = current && getColormapStyleKey(current);
    const addFavoriteItem = current && currentKey && !query.trim() && !favoriteColormaps.includes(currentKey) && !styles.has(currentKey) && (
        <MenuItem
            icon="plus"
            text="Add current to favorites"
            labelElement={<ColormapBlock colormap={current.colormap} inverted={!!current.inverted} numColors={current.numColors} custom={current.custom} />}
            shouldDismissPopover={false}
            onMouseEnter={() => props.styles?.onHover(current)}
            onClick={() => setFavoriteColormap(current, true)}
        />
    );
    const colormapBlock = <ColormapBlock colormap={props.selectedColormap} inverted={props.inverted} numColors={props.numColors} custom={props.custom} />;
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
            onItemSelect={handleColormapSelect}
            itemRenderer={renderColormapSelectItem}
            itemListRenderer={renderColormapGroups(groups, addFavoriteItem)}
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
    numColors = 0,
    roundIcon: isRoundIcon = false,
    custom = {start: "#000000", end: "#ffffff"}
}: {
    colormap: string;
    inverted: boolean;
    numColors?: number;
    roundIcon?: boolean;
    custom?: CustomColormap;
}) => {
    const blockHeight = 15;
    const isCustom = colormap === RenderConfigStore.COLOR_MAPS_CUSTOM;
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
    if (numColors > 1 && numColors <= MAX_SHOWN_STEPS) {
        return (
            <div className="colormap-block colormap-steps" style={style}>
                {Array.from({length: numColors}, (_step, i) => {
                    const position = i / (numColors - 1);
                    // For an image, a hundredth of the colormap at the place where the step takes its color
                    const stepStyle = isCustom ? {backgroundColor: getCustomColorText(custom, position)} : {backgroundImage, backgroundSize: `10000% ${height}`, backgroundPosition: `${100 * position}% ${top}`};
                    return <div key={i} style={stepStyle} />;
                })}
            </div>
        );
    }
    return <div className="colormap-block" style={{...style, backgroundImage, backgroundSize: `100% ${height}`, backgroundPosition: `0 ${top}`}} />;
};
