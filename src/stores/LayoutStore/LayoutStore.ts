import {Actions, type BorderNode, DockLocation, type DropInfo, type ILayoutApi, Model, type Node, type TabNode} from "flexlayout-react";
import {action, computed, flow, makeObservable, observable} from "mobx";

import {AppToaster, SuccessToast} from "components/Shared";
import {LayoutDialogMode, PreferenceKeys} from "enums";
import {isOtherSpelling, LayoutConfig, type LayoutPersistence, PresetLayout, UserDataExistsError, UserDataWriteError} from "models";
import {ApiService} from "services";
import {AlertStore, AppStore} from "stores";

/** The number of layouts that a user can save. */
export const MAX_LAYOUT = 10;

const LAYOUT_NAME_REGEX = /^[^~`!*()\-+=[.'?<>/|\\:;&]+$/;

/** Returns whether a layout can be saved under the name. */
export function isValidLayoutName(name: string): boolean {
    return LAYOUT_NAME_REGEX.test(name);
}

export class LayoutStore {
    private static staticInstance: LayoutStore;

    public static get Instance() {
        if (!LayoutStore.staticInstance) {
            LayoutStore.staticInstance = new LayoutStore();
        }
        return LayoutStore.staticInstance;
    }

    public static readonly TOASTER_TIMEOUT = 1500;
    private layoutNameToBeSaved: string;

    @observable layoutModel: Model | null = null;
    /**
     * Counts the changes inside `layoutModel`. MobX does not see a change inside the FlexLayout model, such as a pop-out,
     * so a computed value that reads the model also reads this count.
     */
    @observable private layoutRevision = 0;
    @observable currentLayoutName: string;
    @observable private layouts: any = {};
    @observable hasServerSupport: boolean = false;
    @observable layoutDialogMode: LayoutDialogMode | undefined = LayoutDialogMode.Layout;

    // Reference to the FlexLayout Layout component (set from App.tsx)
    public layoutRef: React.RefObject<ILayoutApi | null> = {current: null};

    private constructor() {
        makeObservable<LayoutStore, "layouts">(this);
        this.initLayoutsFromPresets();
    }

    public layoutExists = (layoutName: string): boolean => {
        return layoutName.length > 0 && this.allLayoutNames.includes(layoutName);
    };

    public setLayoutToBeSaved = (layoutName: string) => {
        this.layoutNameToBeSaved = layoutName ? layoutName : "Empty";
    };

    /**
     * Loads the layouts of the user. Returns whether they could be loaded.
     * @param request - The layouts, if they have been asked for already
     */
    @flow.bound *fetchLayouts(request = ApiService.Instance.getLayouts()) {
        try {
            const userLayouts = yield request;
            for (const name of Object.keys(userLayouts)) {
                if (name) {
                    this.layouts[name] = userLayouts[name];
                }
            }
            return true;
        } catch (err) {
            AlertStore.Instance.showAlert("Loading user-defined layout failed!");
            console.error(err);
            return false;
        }
    }

    private initLayoutsFromPresets = () => {
        PresetLayout.PRESETS.forEach(presetName => {
            const presetConfig = LayoutConfig.getPresetConfig(presetName);
            if (presetConfig) {
                this.layouts[presetName] = presetConfig;
            }
        });
    };

    @computed get allLayoutNames(): string[] {
        return this.layouts ? Object.keys(this.layouts) : [];
    }

    @computed get userLayoutNames(): string[] {
        return this.layouts ? Object.keys(this.layouts).filter(layoutName => !PresetLayout.isPreset(layoutName)) : [];
    }

    @computed get orderedLayoutNames(): string[] {
        const orderedLayouts = [...PresetLayout.PRESETS];
        return this.userLayoutNames?.length ? orderedLayouts.concat(this.userLayoutNames) : orderedLayouts;
    }

    @computed get numSavedLayouts(): number {
        return this.userLayoutNames.length;
    }

    @computed get hasPopoutWidget(): boolean {
        // Read the count, so that the value is worked out again after a widget pops out or docks.
        void this.layoutRevision;
        if (!this.layoutModel) {
            return false;
        }
        // The model always has the main layout. Each other layout, such as a popout window, adds one more.
        return this.layoutModel.getLayouts().size > 1;
    }

    private clearCurrentLayout = () => {
        const appStore = AppStore.Instance;
        appStore.widgetsStore.removeFloatingWidgets();
        appStore.widgetsStore.clearDockedWidgets();
        this.layoutModel?.removeChangeListener(this.countLayoutModelChange);
        this.layoutModel = null;
    };

    @action private countLayoutModelChange = () => {
        this.layoutRevision++;
    };

    @action applyLayout = (layoutName: string): boolean => {
        if (!layoutName || !this.layoutExists(layoutName)) {
            AlertStore.Instance.showAlert(`Applying layout failed! Layout ${layoutName} not found.`);
            return false;
        }
        return this.applyLayoutConfig(this.layouts[layoutName], layoutName);
    };

    /**
     * Put a layout config in place, replacing every widget the session is showing.
     *
     * @param config - the layout: a saved layout, or the layout copy of a workspace.
     * @param layoutName - the saved layout it came from, or "" for the layout copy of a workspace.
     * @param persistence - the kind of layout. A regular layout is applied as it is. The
     *                      layout copy of a workspace is validated by the workspace schema, and also
     *                      applies what only a workspace keeps, such as the image view grid and the
     *                      WCS overlay.
     * @param problems - receives what could not be applied as the layout saved it. Only the layout
     *                   copy of a workspace can have such problems.
     * @returns whether the layout could be applied.
     */
    @action applyLayoutConfig = (config: {docked?: any; floating?: any[]} | undefined | null, layoutName: string = "", persistence: LayoutPersistence = "regular", problems: string[] = []): boolean => {
        const preparedConfig = LayoutConfig.prepareLayout(config, persistence, problems);
        if (!preparedConfig) {
            return false;
        }

        const appStore = AppStore.Instance;
        // generate docked config & collect docked components
        const dockedConfig = {
            type: preparedConfig.docked.type,
            content: []
        };
        // Build abstract config tree (don't collect component configs here — they'll be collected with unique IDs below)
        LayoutConfig.createConfigToApply(dockedConfig.content, preparedConfig.docked.content, [], persistence);

        // Create FlexLayout model first — this assigns unique IDs via _assignedId on abstract config nodes
        const dockedComponentConfigs: any[] = [];
        const modelJson = LayoutConfig.createFlexLayoutModelJson(dockedConfig, dockedComponentConfigs, persistence);

        this.clearCurrentLayout();
        appStore.widgetsStore.clearPopoutPositions();

        // Init widget stores using pre-assigned unique IDs so they match the FlexLayout model's tab node IDs
        problems.push(...appStore.widgetsStore.initWidgets(dockedComponentConfigs, preparedConfig.floating ?? [], persistence));

        // A docked PV Preview Viewer names its PV generator. The PV generator gets its layout ID in
        // `initWidgets` above.
        const orphanPvPreviews = persistence === "workspace" ? appStore.widgetsStore.attachDockedPvPreviews(modelJson) : [];
        const nextLayoutModel = Model.fromJson(modelJson);
        nextLayoutModel.setOnAllowDrop((_dragNode: Node, dropInfo: DropInfo) => {
            return !(dropInfo.className === "flexlayout__outline_rect_edge" && (dropInfo.location === DockLocation.TOP || dropInfo.location === DockLocation.BOTTOM));
        });
        orphanPvPreviews.forEach(id => nextLayoutModel.doAction(Actions.deleteTab(id)));
        // The model calls its listeners after each action.
        nextLayoutModel.addChangeListener(this.countLayoutModelChange);

        this.layoutModel = nextLayoutModel;

        appStore.widgetsStore.updateImageWidgetTitle();
        this.currentLayoutName = layoutName;

        return true;
    };

    /**
     * Returns whether the layout shows no widget of the kind `component`, for example when the widget
     * is closed, behind another tab, in a closed border, or hidden by another maximized tab set.
     * Returns false when there is no layout yet, because it is then not known. The layout marks the
     * selected tab of each tab set as shown when it draws it, so call this after the layout is drawn.
     */
    public isComponentHidden = (component: string): boolean => {
        const model = this.layoutModel;
        if (!model) {
            return false;
        }
        let isShown = false;
        model.visitNodes(node => {
            if (node.getType() !== "tab" || (node as TabNode).getComponent() !== component || !(node as TabNode).isVisible()) {
                return;
            }
            const parent = node.getParent();
            const maximized = model.getMaximizedTabset(node.getLayoutId());
            if (parent?.getType() === "tabset" && maximized && maximized !== parent) {
                return;
            }
            if (parent?.getType() === "border" && !(parent as BorderNode).isShowing()) {
                return;
            }
            isShown = true;
        });
        return !isShown;
    };

    /**
     * The layout the session is showing.
     *
     * @param persistence - the kind of layout to write. A workspace writes its own copy of the layout.
     */
    public currentLayoutConfig = (persistence: LayoutPersistence = "regular"): {layoutVersion: number; docked: any; floating: any[]} | undefined => {
        const modelJson = this.layoutModel?.toJson();
        if (!modelJson?.layout) {
            return undefined;
        }
        return LayoutConfig.createConfigToSave(AppStore.Instance, modelJson, persistence) ?? undefined;
    };

    /**
     * Saves the current layout under the name to be saved. Returns whether it was saved.
     *
     * @throws A `UserDataExistsError` when there is one with the name and `canOverwrite` is false. Another window can have saved it.
     */
    @flow.bound *saveLayout(canOverwrite: boolean = false) {
        const appStore = AppStore.Instance;
        if (!this.layouts || !this.layoutNameToBeSaved || !this.layoutModel) {
            appStore.alertStore.showAlert("Save layout failed! Empty layouts or name.");
            return false;
        }

        if (PresetLayout.isPreset(this.layoutNameToBeSaved)) {
            appStore.alertStore.showAlert("Layout name cannot be the same as system presets.");
            return false;
        }

        if (!this.layoutExists(this.layoutNameToBeSaved) && this.numSavedLayouts >= MAX_LAYOUT) {
            appStore.alertStore.showAlert(`Maximum user-defined layout quota exceeded! (${MAX_LAYOUT} layouts)`);
            return false;
        }

        const currentModelJson = this.layoutModel.toJson();
        if (!currentModelJson || !currentModelJson.layout) {
            appStore.alertStore.showAlert("Saving layout failed! Something is wrong with current layout.");
            return false;
        }

        if (this.hasPopoutWidget) {
            appStore.alertStore.showAlert("Cannot save layout while an image view is popped out. Please dock it first.");
            return false;
        }

        const configToSave = LayoutConfig.createConfigToSave(appStore, currentModelJson, "regular");
        if (!configToSave) {
            appStore.alertStore.showAlert("Saving layout failed! Creating layout configuration for saving failed.");
            return false;
        }

        // Only expose a layout to the layout list and dynamic mappings once storage accepts it.
        const layoutName = this.layoutNameToBeSaved;
        let reason: string | undefined;
        try {
            const success = yield appStore.apiService.setLayout(layoutName, configToSave, canOverwrite);
            if (success) {
                this.layouts[layoutName] = configToSave;
                this.currentLayoutName = layoutName;
                // The disks of macOS and Windows take "Mine" and "mine" for the same name, so the save can have replaced the other one.
                const other = this.userLayoutNames.find(known => isOtherSpelling(known, layoutName));
                if (other) {
                    const stored = yield appStore.apiService.getLayouts();
                    if (stored && !(other in stored)) {
                        delete this.layouts[other];
                    }
                }
                AppToaster.show(SuccessToast("layout-grid", `Layout ${layoutName} saved successfully.`, LayoutStore.TOASTER_TIMEOUT));
                return true;
            }
        } catch (err) {
            if (err instanceof UserDataExistsError) {
                throw err;
            }
            console.error(err);
            reason = err instanceof UserDataWriteError ? err.message : undefined;
        }
        AlertStore.Instance.showAlert(reason ? `Saving user-defined layout failed! ${reason}` : "Saving user-defined layout failed!");
        return false;
    }

    @flow.bound *renameLayout(oldName: string, newName: string) {
        const appStore = AppStore.Instance;
        const dynamicLayout = appStore.dynamicLayoutStore;

        if (!this.layouts || !newName || !this.layoutModel) {
            appStore.alertStore.showAlert("Save layout failed! Empty layouts or name.");
            return;
        }

        if (PresetLayout.isPreset(newName)) {
            appStore.alertStore.showAlert("Layout name cannot be the same as system presets.");
            return;
        }

        if (this.layoutExists(newName)) {
            appStore.alertStore.showAlert("Layout name already exists.");
            return;
        }

        if (!oldName || !this.layoutExists(oldName)) {
            appStore.alertStore.showAlert(`Cannot rename layout ${oldName}! It does not exist.`);
            return;
        }

        // save layout to layouts[] & server/local storage
        const configToSave = this.layouts[oldName];
        try {
            const saved = yield appStore.apiService.setLayout(newName, configToSave);
            if (!saved) {
                this.handleRenameResult(oldName, newName, false);
                return;
            }

            // The new copy remains in storage even if removing the original fails.
            this.layouts[newName] = configToSave;
            const removed = yield appStore.apiService.clearLayout(oldName);
            if (!removed) {
                this.handleRenameResult(oldName, newName, false);
                return;
            }
        } catch (err) {
            console.error(err);
            this.handleRenameResult(oldName, newName, false, err instanceof UserDataWriteError ? err.message : undefined);
            return;
        }

        delete this.layouts[oldName];
        this.handleRenameResult(oldName, newName, true);
        yield dynamicLayout.modifyLayoutMapping(oldName, newName);
    }

    /** @param reason - why the storage refused the save under the new name, for the user */
    private handleRenameResult = (oldName: string, newName: string, isSuccessful: boolean, reason?: string) => {
        if (isSuccessful) {
            AppToaster.show(SuccessToast("layout-grid", `Layout ${oldName} renamed to ${newName} successfully.`, LayoutStore.TOASTER_TIMEOUT));
            if (oldName === this.currentLayoutName) {
                this.currentLayoutName = newName;
            }
            this.replaceStartupLayout(oldName, newName);
        } else {
            AlertStore.Instance.showAlert(reason ? `Renaming user-defined layout failed! ${reason}` : "Renaming user-defined layout failed!");
        }
    };

    @flow.bound *deleteLayout(layoutName: string) {
        const appStore = AppStore.Instance;

        if (!layoutName || !this.layoutExists(layoutName)) {
            appStore.alertStore.showAlert(`Cannot delete layout ${layoutName}! It does not exist.`);
            return;
        }

        const confirmed = yield appStore.alertStore.showInteractiveAlert(`Do you delete layout ${layoutName}?`);
        if (confirmed) {
            yield this.removeLayout(layoutName);
        }
    }

    /** Deletes a layout without asking the user. Returns whether it was deleted. */
    @flow.bound *removeLayout(layoutName: string) {
        const {apiService, dynamicLayoutStore} = AppStore.Instance;
        try {
            const success = yield apiService.clearLayout(layoutName);
            if (success) {
                delete this.layouts[layoutName];
                yield dynamicLayoutStore.deleteLayoutMappingByLayoutName(layoutName);
            }
            this.handleDeleteResult(layoutName, success);
            return Boolean(success);
        } catch (err) {
            console.error(err);
            this.handleDeleteResult(layoutName, false);
            return false;
        }
    }

    /** Keeps the layout that a session starts with valid when that layout is deleted or gets another name. */
    private replaceStartupLayout = (oldName: string, newName: string) => {
        const {preferenceStore} = AppStore.Instance;
        if (preferenceStore.layout === oldName) {
            preferenceStore.setPreference(PreferenceKeys.LAYOUT, newName);
        }
    };

    private handleDeleteResult = (layoutName: string, isSuccessful: boolean) => {
        if (isSuccessful) {
            AppToaster.show(SuccessToast("layout-grid", `Layout ${layoutName} deleted successfully.`, LayoutStore.TOASTER_TIMEOUT));
            if (layoutName === this.currentLayoutName) {
                this.currentLayoutName = "";
            }
            this.replaceStartupLayout(layoutName, PresetLayout.DEFAULT);
        } else {
            AlertStore.Instance.showAlert("Deleting user-defined layout failed!");
        }
    };
}
