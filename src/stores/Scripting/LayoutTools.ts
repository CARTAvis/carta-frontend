import {flowResult} from "mobx";

import {PresetLayout} from "models";
import {type AppStore} from "stores";
import {isValidLayoutName, MAX_LAYOUT} from "stores/LayoutStore/LayoutStore";

import {ScriptingError} from "./ScriptingJob";

export interface ScriptingLayouts {
    /** The layout that was applied or saved last. The user can have moved widgets since. Null for the layout of a workspace. */
    current: string | null;
    layouts: {name: string; isPreset: boolean}[];
}

export interface SaveLayoutOptions {
    /** Replaces a saved layout of the same name. */
    canOverwrite?: boolean;
}

export function listLayouts({layoutStore}: AppStore): ScriptingLayouts {
    return {
        current: layoutStore.currentLayoutName || null,
        layouts: layoutStore.orderedLayoutNames.map(name => ({name, isPreset: PresetLayout.isPreset(name)}))
    };
}

/** @throws A `ScriptingError` when there is no such layout. */
function checkExists({layoutStore}: AppStore, name: unknown) {
    if (typeof name !== "string" || !layoutStore.layoutExists(name)) {
        throw new ScriptingError("unknown_layout", `There is no layout "${name}". The layouts are: ${layoutStore.orderedLayoutNames.join(", ")}`, "name");
    }
}

/**
 * Applies a layout. It replaces every widget.
 *
 * @throws A `ScriptingError` when there is no such layout, or when it cannot be applied.
 */
export function applyLayout(appStore: AppStore, name: string): void {
    checkExists(appStore, name);
    if (!appStore.layoutStore.applyLayout(name)) {
        throw new ScriptingError("request_failed", `The layout "${name}" could not be applied`);
    }
}

/**
 * Saves the present layout for the user, who keeps it after the session.
 *
 * @throws A `ScriptingError` when the name cannot be used or is taken, when the user has too many layouts, when an image view is popped
 *         out, or when the storage fails.
 */
export async function saveLayout({layoutStore}: AppStore, name: string, {canOverwrite = false}: SaveLayoutOptions = {}): Promise<void> {
    if (typeof name !== "string" || !name.trim() || !isValidLayoutName(name)) {
        throw new ScriptingError("invalid_name", "A layout name cannot be empty, and cannot contain ~ ` ! * ( ) - + = [ . ' ? < > / | \\ : ; or &", "name");
    }
    if (PresetLayout.isPreset(name)) {
        throw new ScriptingError("invalid_name", `"${name}" is a layout of CARTA, which cannot be replaced`, "name");
    }
    if (layoutStore.layoutExists(name)) {
        if (!canOverwrite) {
            throw new ScriptingError("layout_exists", `There is already a layout "${name}"`, "name");
        }
    } else if (layoutStore.numSavedLayouts >= MAX_LAYOUT) {
        throw new ScriptingError("save_blocked", `There are already ${MAX_LAYOUT} saved layouts, the most that a user can have. Delete one first`);
    }
    if (layoutStore.hasPopoutWidget) {
        throw new ScriptingError("save_blocked", "The layout cannot be saved while an image view is in a window of its own");
    }
    layoutStore.setLayoutToBeSaved(name);
    let isSaved: boolean;
    try {
        isSaved = await flowResult(layoutStore.saveLayout(canOverwrite));
    } catch (err) {
        // Another window can have saved the name since.
        throw new ScriptingError("layout_exists", (err as Error).message, "name");
    }
    if (!isSaved) {
        throw new ScriptingError("storage_failed", `The layout "${name}" could not be saved`);
    }
}

/**
 * Deletes a layout that the user has saved.
 *
 * @throws A `ScriptingError` when there is no such layout, when it is one of CARTA, or when the storage fails.
 */
export async function deleteLayout(appStore: AppStore, name: string): Promise<void> {
    checkExists(appStore, name);
    if (PresetLayout.isPreset(name)) {
        throw new ScriptingError("invalid_name", `"${name}" is a layout of CARTA, which cannot be deleted`, "name");
    }
    if (!(await flowResult(appStore.layoutStore.removeLayout(name)))) {
        throw new ScriptingError("storage_failed", `The layout "${name}" could not be deleted`);
    }
}
