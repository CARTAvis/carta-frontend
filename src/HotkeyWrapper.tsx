import * as React from "react";
import {Classes, Dialog, Hotkey, Hotkeys, useHotkeys} from "@blueprintjs/core";
import classNames from "classnames";
import {observer} from "mobx-react";
import type {Point2D} from "models";

import {BrowserMode, DialogId, ImageViewLayer, RegionMode, RegionOpacity} from "enums";
import {AppStore} from "stores";
import {CURSOR_REGION_ID, type FrameStore} from "stores/Frame";
import {getNextRegionOpacity} from "utilities";

import "./HotkeyWrapper.scss";

const DEFAULT_EXPORT_IMAGE_RATIO = 1;
const ExportImageAtDefaultResolution = () => AppStore.Instance.exportImage(DEFAULT_EXPORT_IMAGE_RATIO).catch(console.error);

@observer
export class HotkeyService extends React.Component<{}> {
    public render() {
        const appStore = AppStore.Instance;
        const className = classNames(Classes.HOTKEY_DIALOG, {[Classes.DARK]: appStore.isDarkTheme});

        return (
            <Dialog
                portalClassName="dialog-portal"
                isOpen={appStore.dialogStore.dialogVisible.get(DialogId.Hotkey)}
                className={classNames(className, "hotkeys-dialog")}
                canEscapeKeyClose={true}
                canOutsideClickClose={true}
                onClose={() => appStore.dialogStore.hideDialog(DialogId.Hotkey)}
            >
                <div className={Classes.DIALOG_BODY}>
                    <div className="hotkeys-grid">{HotkeyService.renderHotkeyGroups()}</div>
                </div>
            </Dialog>
        );
    }

    public static nextChannel = () => {
        AppStore.Instance.showAdjacentChannel(1);
    };

    public static prevChannel = () => {
        AppStore.Instance.showAdjacentChannel(-1);
    };

    public static nextStokes = () => {
        const appStore = AppStore.Instance;
        if (appStore.activeFrame) {
            appStore.activeFrame.incrementChannels(0, 1);
        }
    };

    public static prevStokes = () => {
        const appStore = AppStore.Instance;
        if (appStore.activeFrame) {
            appStore.activeFrame.incrementChannels(0, -1);
        }
    };

    public static toggleDarkTheme = () => {
        const appStore = AppStore.Instance;
        if (appStore.isDarkTheme) {
            appStore.setLightTheme();
        } else {
            appStore.setDarkTheme();
        }
    };

    public static toggleCreateMode = () => {
        const appStore = AppStore.Instance;
        if (appStore.activeFrame && !appStore.activeFrame.isPreview) {
            appStore.toggleActiveLayer();
            appStore.activeFrame.regionSet.toggleMode();
        }
    };

    public static toggleRegionLock = () => {
        const appStore = AppStore.Instance;
        if (appStore.activeFrame) {
            const regionSet = appStore.activeFrame.regionSet;
            if (regionSet.isLocked) {
                return;
            }

            if (regionSet.selectedRegionCount > 0) {
                regionSet.toggleSelectedRegionsLocked();
                return;
            }

            if (regionSet.focusedRegion && regionSet.focusedRegion.regionId !== CURSOR_REGION_ID && regionSet.focusedRegion.opacity !== RegionOpacity.Invisible) {
                regionSet.focusedRegion.toggleLock();
            }
        }
    };

    public static toggleRegionVisibility = () => {
        const appStore = AppStore.Instance;
        if (appStore.activeFrame) {
            const regionSet = appStore.activeFrame.regionSet;

            if (regionSet.selectedRegionCount > 0) {
                regionSet.toggleSelectedRegionsVisibility();
                return;
            }

            if (regionSet.focusedRegion && regionSet.focusedRegion.regionId !== CURSOR_REGION_ID) {
                regionSet.focusedRegion.setOpacity(getNextRegionOpacity(regionSet.focusedRegion.opacity));
            }
        }
    };

    public static showAllRegions = () => {
        const regionSet = AppStore.Instance.activeFrame?.regionSet;
        if (!regionSet) {
            return;
        }

        regionSet.setEditableRegionsOpacity(RegionOpacity.Visible);
    };

    public static unlockAllRegions = () => {
        const appStore = AppStore.Instance;
        if (appStore.activeFrame) {
            const regionSet = appStore.activeFrame.regionSet;
            if (regionSet.isLocked) {
                return;
            }
            for (const region of regionSet.regions) {
                if (region.opacity !== RegionOpacity.Invisible) {
                    region.setLocked(false);
                }
            }
        }
    };

    // true when the user has highlighted text somewhere in the document (e.g. in the File Header widget)
    private static hasTextSelection(): boolean {
        const selection = window.getSelection();
        return !!selection && !selection.isCollapsed && selection.toString().length > 0;
    }

    public static copyRegion = (event: KeyboardEvent) => {
        // let the browser copy highlighted text instead of the focused region
        if (HotkeyService.hasTextSelection()) {
            return;
        }
        if (AppStore.Instance.copySelectedRegion()) {
            event.preventDefault();
            event.stopPropagation();
        }
    };

    public static pasteRegion = (event: KeyboardEvent) => {
        if (AppStore.Instance.pasteRegion()) {
            event.preventDefault();
            event.stopPropagation();
        }
    };

    public static handleRegionEsc = () => {
        const appStore = AppStore.Instance;
        const regionSet = appStore.activeFrame?.regionSet;
        if (!regionSet) {
            return;
        }

        const selectedRegion = regionSet.focusedRegion;
        if (selectedRegion?.hasSelectedPoint) {
            selectedRegion.deselectPoint();
            return;
        }

        if (regionSet.selectedRegionCount > 0 || (!!selectedRegion && selectedRegion.regionId !== CURSOR_REGION_ID)) {
            regionSet.clearSelection();
        } else if (regionSet.mode === RegionMode.CREATING) {
            regionSet.setMode(RegionMode.MOVING);
            appStore.updateActiveLayer(ImageViewLayer.RegionMoving);
        }
    };

    public static enterPointSelection = () => {
        const appStore = AppStore.Instance;
        const regionSet = appStore.activeFrame?.regionSet;
        if (!regionSet?.focusedRegion || regionSet.selectedRegionCount > 1) {
            return;
        }

        const region = regionSet.focusedRegion;
        if (region.isPointSelectionSupported && !region.hasSelectedPoint) {
            region.selectNextPoint();
        }
    };

    public static selectNextRegionOrPoint = () => {
        const appStore = AppStore.Instance;
        const regionSet = appStore.activeFrame?.regionSet;
        if (!regionSet) {
            return;
        }

        const selectedRegion = regionSet.focusedRegion;
        if (selectedRegion?.hasSelectedPoint) {
            selectedRegion.selectNextPoint();
        } else {
            regionSet.selectNextRegion();
        }
    };

    public static selectPreviousRegionOrPoint = () => {
        const appStore = AppStore.Instance;
        const regionSet = appStore.activeFrame?.regionSet;
        if (!regionSet) {
            return;
        }

        const selectedRegion = regionSet.focusedRegion;
        if (selectedRegion?.hasSelectedPoint) {
            selectedRegion.selectPreviousPoint();
        } else {
            regionSet.selectPreviousRegion();
        }
    };

    public static getImageDeltaForKeyboardMove = (frame: FrameStore, deltaX: number, deltaY: number, acceleratedMultiplier: number, shouldScaleWithZoom: boolean = true): Point2D => {
        let activeFrameDelta: Point2D;
        if (!shouldScaleWithZoom) {
            activeFrameDelta = {
                x: deltaX * acceleratedMultiplier,
                y: deltaY * acceleratedMultiplier
            };
        } else {
            const frameView = frame.requiredFrameView;
            const imageWidth = frameView ? frameView.xMax - frameView.xMin : NaN;
            const imageHeight = frameView ? frameView.yMax - frameView.yMin : NaN;
            const canUseScreenPixels = frame.renderWidth > 0 && frame.renderHeight > 0 && isFinite(imageWidth) && isFinite(imageHeight);
            if (!canUseScreenPixels) {
                const zoomMultiplier = Math.max(1, 1 / frame.zoomLevel);
                activeFrameDelta = {
                    x: deltaX * acceleratedMultiplier * zoomMultiplier,
                    y: deltaY * acceleratedMultiplier * zoomMultiplier
                };
            } else {
                activeFrameDelta = {
                    x: deltaX * acceleratedMultiplier * (imageWidth / frame.renderWidth),
                    y: deltaY * acceleratedMultiplier * (imageHeight / frame.renderHeight)
                };
            }
        }

        if (!frame.spatialReference || !frame.spatialTransform) {
            return activeFrameDelta;
        }

        const referenceOrigin = frame.spatialTransform.transformCoordinate({x: 0, y: 0}, true);
        const referenceShifted = frame.spatialTransform.transformCoordinate(activeFrameDelta, true);
        return {
            x: referenceShifted.x - referenceOrigin.x,
            y: referenceShifted.y - referenceOrigin.y
        };
    };

    public static moveSelectedRegion = (deltaX: number, deltaY: number, acceleratedMultiplier: number, shouldScaleWithZoom: boolean = true) => {
        const appStore = AppStore.Instance;
        const frame = appStore.activeFrame;
        const region = frame?.regionSet.focusedRegion;
        if (!frame || !region || region.regionId === CURSOR_REGION_ID) {
            return;
        }

        const {x: actualDeltaX, y: actualDeltaY} = HotkeyService.getImageDeltaForKeyboardMove(frame, deltaX, deltaY, acceleratedMultiplier, shouldScaleWithZoom);
        const canEditSelectedPoint = region.isVisible && !region.isLocked && frame.regionSet.selectedRegionCount <= 1 && region.isPointSelectionSupported;

        if (canEditSelectedPoint && region.hasSelectedRotationPoint) {
            region.rotateSelectedPoint((-deltaX * acceleratedMultiplier) / 10);
            return;
        }

        if (canEditSelectedPoint && region.isCompassRegion && region.hasSelectedPoint) {
            region.moveSelectedPoint(actualDeltaX / 10, 0);
            return;
        }

        if (canEditSelectedPoint && region.hasSelectedPoint) {
            region.moveSelectedPoint(actualDeltaX, actualDeltaY);
        } else {
            frame.regionSet.translateRegionDrag(region, {x: actualDeltaX, y: actualDeltaY});
        }
    };

    public static moveSelectedRegionOrChangeChannel = (deltaX: number, deltaY: number, channelDelta: number) => {
        const appStore = AppStore.Instance;
        const region = appStore.activeFrame?.regionSet.focusedRegion;
        if (region && region.regionId !== CURSOR_REGION_ID) {
            HotkeyService.moveSelectedRegion(deltaX, deltaY, 1, false);
        } else if (channelDelta > 0) {
            HotkeyService.nextChannel();
        } else {
            HotkeyService.prevChannel();
        }
    };

    // For display in custom hotkeys dialog
    public static navigationDisplayHotkeys() {
        const base = {group: "Navigation", global: true};
        const items = [
            {combo: "click + drag", label: "Pan image"},
            {combo: "middle-click + drag", label: "Pan image (ignores regions)"},
            {combo: "middle-click", label: "Center image"},
            {combo: "mod + click", label: "Center image"},
            {combo: "mouse-wheel", label: "Zoom image"},
            {combo: "shift + mouse-wheel", label: "Zoom other axis (PV)"}
        ];
        return items.map(item => ({...base, ...item}));
    }

    // For display in custom hotkeys dialog
    public static regionDisplayHotkeys() {
        const base = {group: "Regions", global: true};
        const items = [
            {combo: "click", label: "Select region/point"},
            {combo: "mod + click", label: "Toggle region selection"},
            {combo: "l", label: "Toggle selected region(s) lock"},
            {combo: "shift + l", label: "Unlock all regions"},
            {combo: "h", label: "Toggle selected region(s) visibility"},
            {combo: "shift + h", label: "Show all regions"},
            {combo: "mod + c", label: "Copy focused region"},
            {combo: "mod + v", label: "Paste copied region"},
            {combo: "double-click", label: "Region properties"},
            {combo: "delete", label: "Delete selected point/region(s)"},
            {combo: "backspace", label: "Delete selected point/region(s)"}
        ];
        return items.map(item => ({...base, ...item}));
    }

    // For display in custom hotkeys dialog
    public static regionImageViewerDisplayHotkeys() {
        const appStore = AppStore.Instance;
        const modString = appStore.modifierString;
        const base = {group: "Regions (Image Viewer)", global: true};
        const items = [
            {combo: "c", label: "Toggle region creation mode"},
            {combo: "mod", label: "Switch region creation mode"},
            {combo: "shift", label: "Symmetric region creation"},
            {combo: "shift + drag", label: "Region box selection"},
            {combo: "double-click", label: "Add/remove polygon/polyline point"},
            {combo: "esc", label: "Deselect region/point or cancel creation"},
            {combo: "enter", label: "Enter point selection mode"},
            {combo: "tab", label: "Select next region/point"},
            {combo: "shift + tab", label: "Select previous region/point"},
            {combo: "up", label: "Move region/point (↑ ↓ ← →)"},
            {combo: "shift + up", label: "Coarse move (↑ ↓ ← →)"},
            {combo: `${modString}up`, label: "Fine move (1 pixel, ↑ ↓ ← →)"}
        ];
        return items.map(item => ({...base, ...item}));
    }

    // For display in custom hotkeys dialog
    public static regionListDisplayHotkeys() {
        const appStore = AppStore.Instance;
        const modString = appStore.modifierString;
        const base = {group: "Regions (Region List)", global: true};
        const items = [
            {combo: "shift + click", label: "Select region range"},
            {combo: `${modString}a`, label: "Select all regions"},
            {combo: "up", label: "Select previous region"},
            {combo: "down", label: "Select next region"},
            {combo: "shift + up", label: "Extend selection upward"},
            {combo: "shift + down", label: "Extend selection downward"},
            {combo: "tab", label: "Select next region in selection"},
            {combo: "shift + tab", label: "Select previous region in selection"},
            {combo: "esc", label: "Deselect region(s)"},
            {combo: "enter", label: "Region properties"},
            {combo: "right-click", label: "Region context menu"}
        ];
        return items.map(item => ({...base, ...item}));
    }

    public static regionHotkeys() {
        const base = {group: "Regions", global: true, allowInInput: false, preventDefault: true};
        const items = [
            {combo: "c", label: "Toggle region creation mode", onKeyDown: HotkeyService.toggleCreateMode},
            {combo: "l", label: "Toggle selected region(s) lock", onKeyDown: HotkeyService.toggleRegionLock},
            {combo: "h", label: "Toggle selected region(s) visibility", onKeyDown: HotkeyService.toggleRegionVisibility},
            {combo: "shift + h", label: "Show all regions", onKeyDown: HotkeyService.showAllRegions},
            {combo: "shift + l", label: "Unlock all regions", onKeyDown: HotkeyService.unlockAllRegions},
            {combo: "mod + c", label: "Copy focused region", onKeyDown: HotkeyService.copyRegion, preventDefault: false},
            {combo: "mod + v", label: "Paste copied region", onKeyDown: HotkeyService.pasteRegion, preventDefault: false},
            {combo: "delete", label: "Delete selected region(s)", onKeyDown: HotkeyService.handleRegionDeleteHotkey},
            {combo: "backspace", label: "Delete selected region(s)", onKeyDown: HotkeyService.handleRegionDeleteHotkey},
            {combo: "esc", label: "Deselect region/point or cancel creation", onKeyDown: HotkeyService.handleRegionEsc},
            {combo: "enter", label: "Enter point selection mode", onKeyDown: HotkeyService.enterPointSelection},
            {combo: "tab", label: "Select next region/point", preventDefault: false, onKeyDown: (e: KeyboardEvent) => HotkeyService.handleTab(e, HotkeyService.selectNextRegionOrPoint)},
            {combo: "shift + tab", label: "Select previous region/point", preventDefault: false, onKeyDown: (e: KeyboardEvent) => HotkeyService.handleTab(e, HotkeyService.selectPreviousRegionOrPoint)}
        ];
        return items.map(item => ({...base, ...item}));
    }

    // Only handle Tab/Shift+Tab when there is an active non-cursor region
    public static handleTab(e: KeyboardEvent, action: () => void) {
        const regionSet = AppStore.Instance.activeFrame?.regionSet;
        const region = regionSet?.focusedRegion;
        if (!region || region.regionId === CURSOR_REGION_ID) {
            return;
        }

        const activeEl = (document?.activeElement as Element) || null;
        const isRegionListFocused = !!activeEl && !!activeEl.closest(".region-list-table");
        if (isRegionListFocused && regionSet.selectedRegionCount <= 1) {
            return;
        }

        e.preventDefault();
        e.stopPropagation();
        action();
    }

    public static handleRegionDeleteHotkey = async () => {
        const appStore = AppStore.Instance;
        const frame = appStore.activeFrame;
        const regionSet = frame?.regionSet;
        if (!frame || !regionSet) {
            return;
        }

        // Delete selected/focused regions immediately. If Region List has focus and no
        // explicit region was handled, confirm before deleting all regions.
        const activeEl = (document?.activeElement as Element) || null;
        const isRegionListFocused = !!activeEl && !!activeEl.closest(".region-list-table");
        const isRegionDeleteHotkeyHandled = HotkeyService.tryHandleRegionDeleteHotkey();
        if (!isRegionListFocused || isRegionDeleteHotkeyHandled) {
            return;
        }

        const hasDeletableRegions = !regionSet.isLocked && regionSet.regions.some(r => r.regionId !== CURSOR_REGION_ID && !r.isLocked);
        if (!hasDeletableRegions) {
            return;
        }

        // No explicit selection; confirm deleting all regions
        const isConfirmed = await appStore.alertStore.showInteractiveAlert("Are you sure you want to delete all regions?");
        if (isConfirmed) {
            appStore.deleteAllRegions();
        }
    };

    public static tryHandleRegionDeleteHotkey = (): boolean => {
        const appStore = AppStore.Instance;
        const frame = appStore.activeFrame;
        const regionSet = frame?.regionSet;
        if (!frame || !regionSet) {
            return false;
        }

        if (regionSet.isLocked) {
            return true;
        }

        const focusedRegion = regionSet.focusedRegion;
        if (focusedRegion?.hasSelectedPoint && regionSet.selectedRegionCount <= 1) {
            if (focusedRegion.isVisible && !focusedRegion.isLocked) {
                focusedRegion.removeSelectedPoint();
            }
            return true;
        }

        if (regionSet.selectedRegionIds?.size > 0) {
            appStore.deleteSelectedRegions();
            return true;
        }

        if (focusedRegion && focusedRegion.regionId !== CURSOR_REGION_ID) {
            appStore.deleteSelectedRegions();
            return true;
        }

        return false;
    };

    /** Whether the focused element uses the arrow keys itself, such as a select or a slider handle. */
    private static isArrowKeyControl(target: EventTarget | null): boolean {
        return target instanceof Element && target.closest("select, input[type=radio], [role=slider], [role=listbox], [role=menu], [role=tab]") !== null;
    }

    public static regionHiddenHotkeys() {
        const appStore = AppStore.Instance;
        const modString = appStore.modifierString;
        const base = {group: "Regions", global: true, allowInInput: false};
        const fineMoveMultiplier = 1;
        const normalMoveMultiplier = 10;
        const coarseMoveMultiplier = 20;
        const items = [
            // Fine up/down movement is handled by MoveSelectedRegionOrChangeChannel because those combos also change channels.
            {combo: `${modString}left`, label: "Move selected region left (fine)", onKeyDown: () => HotkeyService.moveSelectedRegion(-1, 0, fineMoveMultiplier, false)},
            {combo: `${modString}right`, label: "Move selected region right (fine)", onKeyDown: () => HotkeyService.moveSelectedRegion(1, 0, fineMoveMultiplier, false)},
            {combo: "up", label: "Move selected region up", onKeyDown: () => HotkeyService.moveSelectedRegion(0, 1, normalMoveMultiplier)},
            {combo: "down", label: "Move selected region down", onKeyDown: () => HotkeyService.moveSelectedRegion(0, -1, normalMoveMultiplier)},
            {combo: "left", label: "Move selected region left", onKeyDown: () => HotkeyService.moveSelectedRegion(-1, 0, normalMoveMultiplier)},
            {combo: "right", label: "Move selected region right", onKeyDown: () => HotkeyService.moveSelectedRegion(1, 0, normalMoveMultiplier)},
            {combo: "shift + up", label: "Move selected region up (coarse)", onKeyDown: () => HotkeyService.moveSelectedRegion(0, 1, coarseMoveMultiplier)},
            {combo: "shift + down", label: "Move selected region down (coarse)", onKeyDown: () => HotkeyService.moveSelectedRegion(0, -1, coarseMoveMultiplier)},
            {combo: "shift + left", label: "Move selected region left (coarse)", onKeyDown: () => HotkeyService.moveSelectedRegion(-1, 0, coarseMoveMultiplier)},
            {combo: "shift + right", label: "Move selected region right (coarse)", onKeyDown: () => HotkeyService.moveSelectedRegion(1, 0, coarseMoveMultiplier)}
        ];
        return items.map(item => ({
            ...base,
            ...item,
            onKeyDown: (event: KeyboardEvent) => {
                if (HotkeyService.isArrowKeyControl(event.target)) {
                    return;
                }
                event.preventDefault();
                item.onKeyDown();
            }
        }));
    }

    public static frameControlHotkeys() {
        const appStore = AppStore.Instance;
        const modString = appStore.modifierString;
        const base = {group: "Frame controls", global: true, allowInInput: false, preventDefault: true};
        const items = [
            {combo: `${modString}]`, label: "Next image", onKeyDown: appStore.nextImage},
            {combo: `${modString}[`, label: "Previous image", onKeyDown: appStore.prevImage},
            {combo: `${modString}up`, label: "Next channel", onKeyDown: () => HotkeyService.moveSelectedRegionOrChangeChannel(0, 1, 1)},
            {combo: `${modString}down`, label: "Previous channel", onKeyDown: () => HotkeyService.moveSelectedRegionOrChangeChannel(0, -1, -1)},
            {combo: `${modString}shift + up`, label: "Next Stokes cube", onKeyDown: HotkeyService.nextStokes},
            {combo: `${modString}shift + down`, label: "Previous Stokes cube", onKeyDown: HotkeyService.prevStokes}
        ];
        return items.map(item => ({...base, ...item}));
    }

    // Hidden hotkeys for input method compatibility
    public static frameControlHiddenHotkeys() {
        const appStore = AppStore.Instance;
        const modString = appStore.modifierString;
        const base = {group: "Frame controls", global: true, allowInInput: false, preventDefault: true};
        const items = [
            {combo: `${modString}‘`, label: "Next image", onKeyDown: appStore.nextImage},
            {combo: `${modString}“`, label: "Previous image", onKeyDown: appStore.prevImage}
        ];
        return items.map(item => ({...base, ...item}));
    }

    public static fileControlHotkeys() {
        const appStore = AppStore.Instance;
        const modString = appStore.modifierString;
        const base = {group: "File controls", global: true, allowInInput: false, preventDefault: true};
        const items = [
            {combo: `${modString}O`, label: "Open image", onKeyDown: () => appStore.fileBrowserStore.showFileBrowser(BrowserMode.File)},
            {combo: `${modString}L`, label: "Append image", onKeyDown: () => appStore.fileBrowserStore.showFileBrowser(BrowserMode.File, true)},
            {combo: `${modString}W`, label: "Close image", onKeyDown: () => appStore.closeCurrentFile(true)},
            {combo: `${modString}S`, label: "Save image", onKeyDown: () => appStore.fileBrowserStore.showFileBrowser(BrowserMode.SaveFile, false)},
            {combo: `${modString}G`, label: "Import catalog", onKeyDown: () => appStore.fileBrowserStore.showFileBrowser(BrowserMode.Catalog, false)},
            {combo: `${modString}E`, label: "Export image", onKeyDown: ExportImageAtDefaultResolution}
        ];
        return items.map(item => ({...base, ...item}));
    }

    public static otherHotkeys() {
        const appStore = AppStore.Instance;
        const base = {group: "Other", global: true, allowInInput: false, preventDefault: true};
        const items = [
            {combo: "shift + d", label: "Toggle light/dark theme", onKeyDown: HotkeyService.toggleDarkTheme},
            {combo: "f", label: "Freeze/unfreeze cursor position", onKeyDown: appStore.toggleCursorFrozen},
            {combo: "g", label: "Mirror cursor on multipanel view", onKeyDown: appStore.toggleCursorMirror}
        ];
        return items.map(item => ({...base, ...item}));
    }

    // For display in custom hotkeys dialog
    public static getHotkeyDefinitionsForDisplay() {
        const toElements = (hotkeys: any[]) =>
            hotkeys.map((hotkey, index) => {
                return <Hotkey key={index} group={hotkey.group} global={hotkey.global} combo={hotkey.combo} label={hotkey.label} onKeyDown={hotkey.onKeyDown} />;
            });

        // Navigation
        const navigationHotKeys: React.ReactElement[] = toElements(HotkeyService.navigationDisplayHotkeys());

        // Regions
        const regionHotKeys: React.ReactElement[] = toElements(HotkeyService.regionDisplayHotkeys());
        const regionImageViewerHotKeys: React.ReactElement[] = toElements(HotkeyService.regionImageViewerDisplayHotkeys());
        const regionListHotKeys: React.ReactElement[] = toElements(HotkeyService.regionListDisplayHotkeys());

        // Frame controls
        const animatorHotkeys: React.ReactElement[] = toElements(HotkeyService.frameControlHotkeys());

        // File controls
        const fileHotkeys: React.ReactElement[] = toElements(HotkeyService.fileControlHotkeys());

        // Other
        const otherHotKeys: React.ReactElement[] = toElements(HotkeyService.otherHotkeys());

        return {
            navigationHotKeys,
            regionHotKeys,
            regionImageViewerHotKeys,
            regionListHotKeys,
            animatorHotkeys,
            fileHotkeys,
            otherHotKeys
        };
    }

    public static renderHotkeyGroups() {
        const hotkeys = HotkeyService.getHotkeyDefinitionsForDisplay();
        const hotkeyGroups = [hotkeys.navigationHotKeys, hotkeys.fileHotkeys, hotkeys.animatorHotkeys, hotkeys.regionHotKeys, hotkeys.regionImageViewerHotKeys, hotkeys.regionListHotKeys, hotkeys.otherHotKeys];

        // Render each group; placement handled purely by CSS multi-column
        return hotkeyGroups.map((group, idx) => (
            <div className="hotkeys-item" key={`hotkeys-group-${idx}`}>
                <Hotkeys>{group}</Hotkeys>
            </div>
        ));
    }
}

export const HotkeysRegistrar = () => {
    const hotkeys = React.useMemo(
        () => [
            ...HotkeyService.frameControlHotkeys(),
            ...HotkeyService.frameControlHiddenHotkeys(),
            ...HotkeyService.regionHotkeys(),
            ...HotkeyService.regionHiddenHotkeys(),
            ...HotkeyService.fileControlHotkeys(),
            ...HotkeyService.otherHotkeys()
        ],
        []
    );

    useHotkeys(hotkeys);

    // Directly handle Shift+? to open custom hotkeys dialog, the export of an image, and dead keys
    React.useEffect(() => {
        // macOS may report Option+E as a dead key or accent, so match the physical key that types "e"
        // in the current layout. Browsers without the Keyboard API fall back to its QWERTY position.
        let exportKeyCode = "KeyE";
        let isDisposed = false;
        getLayoutKeyCode("e").then(code => {
            if (code && !isDisposed) exportKeyCode = code;
        });

        const onKeyDown = (event: KeyboardEvent) => {
            if (isEditableTarget(event.target)) return;
            if (AppStore.Instance.modifierString.trim() === "alt +" && event.code === exportKeyCode && event.altKey && !event.ctrlKey && !event.metaKey && !event.shiftKey) {
                event.preventDefault();
                event.stopPropagation();
                ExportImageAtDefaultResolution();
                return;
            }

            // On macOS, Option with some letters, such as E, is a dead key, which waits for a letter to put an accent on. Blueprint does not find
            // the hotkey then. So send the letter of the key instead.
            if (event.altKey && event.key === "Dead" && event.code.startsWith("Key")) {
                event.stopImmediatePropagation();
                const letterEvent = new KeyboardEvent(event.type, {...getForwardedKeyboardEventInit(event), key: event.code.slice("Key".length).toLowerCase()});
                if (!(event.target ?? document).dispatchEvent(letterEvent)) {
                    event.preventDefault();
                }
                return;
            }

            if (event.shiftKey && !event.altKey && !event.metaKey && !event.ctrlKey && (event.key === "?" || event.key === "/")) {
                event.preventDefault();
                event.stopPropagation();
                const currentAppStore = AppStore.Instance;
                if (!currentAppStore.dialogStore.dialogVisible.get(DialogId.Hotkey)) {
                    currentAppStore.dialogStore.showDialog(DialogId.Hotkey);
                }
            }
        };

        document.addEventListener("keydown", onKeyDown, true);
        return () => {
            isDisposed = true;
            document.removeEventListener("keydown", onKeyDown, true);
        };
    }, []);

    return null;
};

interface KeyboardLayoutApi {
    getLayoutMap: () => Promise<ReadonlyMap<string, string>>;
}

/**
 * Returns the code of the physical key that types the given character in the current keyboard layout,
 * or undefined when the browser does not tell, as Firefox and Safari do not.
 */
async function getLayoutKeyCode(character: string): Promise<string | undefined> {
    const keyboard = (navigator as Navigator & {keyboard?: KeyboardLayoutApi}).keyboard;
    try {
        const layout = await keyboard?.getLayoutMap?.();
        for (const [code, key] of layout ?? []) {
            if (key === character) return code;
        }
    } catch {
        // The Keyboard API may be unavailable, such as in an iframe without permission.
    }
    return undefined;
}

function getForwardedKeyboardEventInit(event: KeyboardEvent): KeyboardEventInit {
    return {
        bubbles: true,
        cancelable: true,
        key: event.key,
        code: event.code,
        location: event.location,
        repeat: event.repeat,
        ctrlKey: event.ctrlKey,
        shiftKey: event.shiftKey,
        altKey: event.altKey,
        metaKey: event.metaKey,
        isComposing: event.isComposing
    };
}

function isEditableTarget(target: EventTarget | null): boolean {
    const element = target as Element | null;
    if ((element as HTMLElement | null)?.isContentEditable) return true;
    const editable = element?.closest?.("input, textarea, [contenteditable]") as HTMLElement | null;
    if (!editable) {
        return false;
    }
    if (editable.getAttribute("contenteditable")?.toLowerCase() === "false") return false;

    if (editable.tagName.toLowerCase() === "input") {
        const inputType = editable.getAttribute("type")?.toLowerCase();
        if (inputType === "checkbox" || inputType === "radio") {
            return false;
        }
    }

    return !("readOnly" in editable && Boolean((editable as HTMLInputElement | HTMLTextAreaElement).readOnly));
}

export const PopoutKeyboardForwarder = ({popoutWindow}: {popoutWindow: Window}) => {
    React.useEffect(() => {
        if (popoutWindow === window) {
            return () => {};
        }

        const popoutDoc = popoutWindow.document;

        const forwardKeyboardEvent = (event: KeyboardEvent) => {
            if (isEditableTarget(event.target)) {
                return;
            }

            const forwardedEvent = new KeyboardEvent(event.type, getForwardedKeyboardEventInit(event));
            const shouldContinueDefaultHandling = document.dispatchEvent(forwardedEvent);
            if (!shouldContinueDefaultHandling) {
                event.preventDefault();
            }
        };

        const keyboardEventTypes = ["keydown", "keyup"] as const;
        keyboardEventTypes.forEach(eventType => popoutDoc.addEventListener(eventType, forwardKeyboardEvent, true));

        return () => {
            keyboardEventTypes.forEach(eventType => popoutDoc.removeEventListener(eventType, forwardKeyboardEvent, true));
        };
    }, [popoutWindow]);

    return null;
};
