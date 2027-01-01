import Ajv from "ajv";
import {pick, pickBy} from "lodash";

import {createFlexLayoutModel, extractAbstractConfig, getComponentTabJson, getImageViewWeight, type LayoutPersistence, PresetLayout} from "models";
import {AppStore, CatalogStore, type WidgetConfig} from "stores";
import {findDeep} from "utilities";
import {describeValue, leaveOutInvalid, type LeftOutValue, settingNameOf} from "utilities/schema/leaveOutInvalid";

/* eslint-disable @typescript-eslint/naming-convention */
const layoutSchema = require("carta-schemas/layout_schema_2.json");
const workspaceSchema = require("carta-schemas/workspace_schema_100.json");
/* eslint-enable @typescript-eslint/naming-convention */

export class LayoutConfig {
    public static layoutValidator = new Ajv({useDefaults: "empty", strictTypes: false}).compile(layoutSchema);
    /** Validates the layout copy of a workspace, by the definition of the layout in the workspace schema. */
    public static workspaceLayoutValidator = new Ajv({useDefaults: "empty", strictTypes: false, allErrors: true}).compile({$ref: "#/definitions/layout", definitions: workspaceSchema.definitions});
    public static currentSchemaVersion = 2;

    public static getPresetConfig = (presetName: string) => {
        if (!presetName) {
            return null;
        }

        const config = PresetLayout.PRESET_CONFIGS.get(presetName);
        if (!config) {
            return null;
        }

        const imageViewerHeight = getImageViewWeight(); // modify WidgetsStore.ts as well if changing this
        const imageViewerWidth = 60;

        return {
            layoutVersion: LayoutConfig.currentSchemaVersion,
            docked: {
                type: "row",
                content: [
                    {
                        type: "column",
                        width: imageViewerWidth,
                        content: [
                            {type: "component", id: "image-view", height: imageViewerHeight},
                            {...config.leftBottomContent, height: 100 - imageViewerHeight}
                        ]
                    },
                    {
                        type: "column",
                        width: 100 - imageViewerWidth,
                        content: config.rightColumnContent
                    }
                ]
            },
            floating: []
        };
    };

    public static upgradeLayout = (layout: {layoutVersion: 1 | 2; docked: any; floating: any}) => {
        // Upgrade to V2 if required
        if (layout.layoutVersion === 1) {
            const spatialProfileWidgets = findDeep(layout, item => item.id === "spatial-profiler");
            for (const widget of spatialProfileWidgets) {
                if (widget.coord) {
                    if (!widget.widgetSettings) {
                        widget.widgetSettings = {};
                    }
                    widget.widgetSettings.coordinate = widget.coord;
                    delete widget.coord;
                }
            }
            layout.layoutVersion = 2;
        }

        // Upgrade floating widgets to consistent type
        if (layout.floating && Array.isArray(layout.floating)) {
            // Remove floating settings widget in order to be backward compatible
            layout.floating = layout.floating.filter(floatingWidget => floatingWidget?.id !== "floating-settings");
            for (const widget of layout.floating) {
                if (widget.type !== "component") {
                    // Store widget type as id, to be consistent with docked widgets
                    widget.id = widget.type;
                    widget.type = "component";
                }
            }
        }
    };

    /**
     * Prepares a layout that is about to replace the live layout.
     *
     * A regular layout is applied as it is. It is upgraded and validated
     * when it is loaded from the server or the local storage. A preset layout is in the current form.
     *
     * The layout copy of a workspace is upgraded and validated without changing the caller's object.
     * Layout validation applies defaults, so validating the copy in place would mutate the
     * workspace. It is validated by the definition of the layout in the workspace schema, before the
     * current layout is cleared. A setting that is not valid is left out, and does not stop the rest.
     *
     * @param problems - receives the settings that are left out.
     * @returns the layout to apply, or undefined when there is none or the layout copy of a workspace is not valid.
     */
    public static prepareLayout = (layout: {layoutVersion?: number; docked?: any; floating?: any[]} | undefined | null, persistence: LayoutPersistence, problems: string[] = []): any | undefined => {
        if (!layout) {
            return undefined;
        }
        if (persistence !== "workspace") {
            return layout;
        }

        let candidate: any;
        try {
            candidate = JSON.parse(JSON.stringify(layout));
        } catch (err) {
            console.error("Layout preparation failed:", err);
            return undefined;
        }

        LayoutConfig.upgradeLayout(candidate);
        LayoutConfig.leaveOutInvalidSettings(candidate).forEach(left => problems.push(`The setting ${settingNameOf(left)} is not restored: its value ${describeValue(left)} ${left.reason}`));
        if (!LayoutConfig.workspaceLayoutValidator(candidate)) {
            console.error("Layout validation failed:", LayoutConfig.workspaceLayoutValidator.errors);
            return undefined;
        }
        return candidate;
    };

    /** Removes the settings that a workspace does not allow from its layout, as far as the layout is still complete without them. Returns what was removed. */
    public static leaveOutInvalidSettings(layout: object): LeftOutValue[] {
        return leaveOutInvalid(layout, LayoutConfig.workspaceLayoutValidator);
    }

    // Note: layoutConfig is formalized(modified) during validation if valid
    public static isUserLayoutValid = (layoutName: string, layoutConfig: any): boolean => {
        if (!layoutName || !layoutConfig) {
            return false;
        }
        // exclude conflict with presets
        if (PresetLayout.isPreset(layoutName)) {
            return false;
        }

        const isValidLayout = LayoutConfig.layoutValidator(layoutConfig);
        if (isValidLayout) {
            return true;
        } else {
            console.log(LayoutConfig.layoutValidator.errors);
            return false;
        }
    };

    /**
     * Converts the app's abstract layout config into a FlexLayout IJsonModel.
     * Also collects component configs for initializing widget stores.
     *
     * @param persistence - the kind of layout.
     */
    public static createFlexLayoutModelJson = (dockedConfig: any, componentConfigs: any[], persistence: LayoutPersistence) => {
        // Convert the abstract config to FlexLayout model JSON first — this assigns unique IDs
        const modelJson = createFlexLayoutModel({type: dockedConfig.type, content: dockedConfig.content}, persistence);
        // Then collect component configs (uses _assignedId set by createFlexLayoutModel)
        LayoutConfig.collectComponentConfigs(dockedConfig.content, componentConfigs);
        return modelJson;
    };

    /**
     * Recursively collects component configs from the abstract layout tree.
     * Each component config has: id, props, widgetSettings, and plotType for a catalog plot in a layout
     * saved before its type moved into its widget settings.
     */
    private static collectComponentConfigs = (content: any[], componentConfigs: any[]) => {
        if (!content || !Array.isArray(content)) {
            return;
        }

        for (const child of content) {
            if (!child.type) {
                continue;
            }

            if (child.type === "stack" || child.type === "row" || child.type === "column") {
                if (child.content) {
                    LayoutConfig.collectComponentConfigs(child.content, componentConfigs);
                }
            } else if (child.type === "component" && child.id) {
                const widgetType = child.id.replace(/-\d+$/, "");
                const tabJson = getComponentTabJson(widgetType);
                if (tabJson) {
                    // Use the unique ID assigned by createFlexLayoutModel if available
                    const assignedId = child._assignedId || child.id;
                    const componentConfig: any = {
                        id: widgetType,
                        component: widgetType,
                        props: {appStore: AppStore.Instance, id: assignedId, docked: true}
                    };
                    if (child.widgetSettings) {
                        componentConfig.widgetSettings = child.widgetSettings;
                    }
                    if (child.plotType) {
                        componentConfig.plotType = child.plotType;
                    }
                    componentConfigs.push(componentConfig);
                }
            }
        }
    };

    /**
     * Creates the abstract config from the current FlexLayout model for saving. It names none of the
     * session's images.
     *
     * @param persistence - the kind of layout. A regular layout keeps no maximized stack. It saves
     *                      the floating widgets in the order of the list of floating widgets, without
     *                      the PV Preview Viewers. The layout
     *                      copy of a workspace also keeps the own ID of each widget and the settings
     *                      that only a workspace needs, and a maximized stack. It saves the floating
     *                      widgets in their stacking order.
     */
    public static createConfigToSave = (appStore: AppStore, modelJson: any, persistence: LayoutPersistence) => {
        if (!appStore || !modelJson) {
            return null;
        }

        const isWorkspace = persistence === "workspace";
        // Extract abstract config from FlexLayout model JSON
        const abstractConfig = extractAbstractConfig(modelJson, persistence);

        const configToSave = {
            layoutVersion: LayoutConfig.currentSchemaVersion,
            docked: abstractConfig,
            floating: [] as any[]
        };

        // Enrich docked widgets with widget settings
        LayoutConfig.enrichSaveConfig(appStore, configToSave.docked, persistence);
        if (!isWorkspace) {
            // A regular layout has no preview to show.
            LayoutConfig.removeDockedPvPreviews(configToSave.docked);
        }

        // The layout copy of a workspace saves the floating widgets from the bottom one to the top
        // one. A layout adds them again in this order, and each widget it adds is put on top. So they
        // are stacked as they were.
        const floatingWidgets = [...(appStore.widgetsStore.floatingWidgets ?? [])];
        if (isWorkspace) {
            const zIndexManager = appStore.zIndexManager;
            const zIndexOf = (config: WidgetConfig): number => zIndexManager?.findIndex(config.componentId ? config.componentId : config.id) ?? 0;
            floatingWidgets.sort((a, b) => zIndexOf(a) - zIndexOf(b));
        }
        floatingWidgets.forEach((config: WidgetConfig) => {
            // skip saving floating settings panel
            if (config?.type === "floating-settings" || (config?.type === "pv-preview" && !isWorkspace)) {
                return;
            }
            const floatingConfig: any = {
                type: "component",
                id: config.type,
                // 0 is at the left or top edge. What is not known is left out.
                ...pickBy(pick(config, ["defaultWidth", "defaultHeight", "defaultX", "defaultY"]), Number.isFinite)
            };
            // add widget settings
            const widgetSettingsConfig = LayoutConfig.widgetSettingsToSave(appStore, config.type, config.id, persistence);
            if (widgetSettingsConfig) {
                floatingConfig.widgetSettings = widgetSettingsConfig;
            }
            // A regular layout keeps the type of a catalog plot beside its settings.
            const plotType = isWorkspace ? undefined : LayoutConfig.catalogPlotTypeOf(appStore, config.type, config.id);
            if (plotType) {
                floatingConfig.plotType = plotType;
            }
            configToSave.floating.push(floatingConfig);
        });

        return configToSave;
    };

    /**
     * Removes the PV Preview Viewers that name no PV generator from a docked layout. Removes a
     * container that is left empty, because a layout does not accept an empty one. Keeps the shown
     * tab of a stack on the same widget.
     *
     * @returns whether the container still has content.
     */
    public static removeDockedPvPreviews(container: {content?: any[]; activeItemIndex?: number}): boolean {
        if (!Array.isArray(container.content)) {
            return true;
        }
        const isPvPreview = (item: any) => item?.type === "component" && typeof item.id === "string" && /(^|-)pv-preview$/.test(item.id) && typeof item.widgetSettings?.pvGeneratorId !== "string";
        const kept: any[] = [];
        let activeIndex = container.activeItemIndex ?? 0;
        container.content.forEach((item, index) => {
            const isKept = !isPvPreview(item) && (item?.type === "component" || LayoutConfig.removeDockedPvPreviews(item));
            if (isKept) {
                kept.push(item);
            } else if (index < (container.activeItemIndex ?? 0)) {
                activeIndex--;
            }
        });
        container.content = kept;
        if (container.activeItemIndex !== undefined) {
            activeIndex = Math.min(Math.max(activeIndex, 0), kept.length - 1);
            if (activeIndex > 0) {
                container.activeItemIndex = activeIndex;
            } else {
                delete container.activeItemIndex;
            }
        }
        return kept.length > 0;
    }

    /** Returns the settings that a layout saves for a widget, or undefined when the widget saves none. */
    private static widgetSettingsToSave = (appStore: AppStore, widgetType: string, instanceId: string, persistence: LayoutPersistence): object | undefined => {
        return appStore.widgetsStore.toWidgetSettingsConfig(widgetType, instanceId, persistence) ?? undefined;
    };

    /** Returns the type of the plot that a catalog plot widget shows, or undefined for any other widget. */
    private static catalogPlotTypeOf = (appStore: AppStore, widgetType: string, instanceId: string): string | undefined => {
        if (widgetType !== "catalog-plot") {
            return undefined;
        }
        return CatalogStore.Instance.widgetBindings.layoutSettingsFor(instanceId)?.plotType ?? appStore.widgetsStore.catalogPlotWidgets.get(instanceId)?.plotType;
    };

    /**
     * Recursively enriches the abstract config with widget settings from current widget stores. The
     * settings are made again from the widget stores. So a regular layout does not keep the settings
     * that a tab got from the layout copy of a workspace.
     */
    private static enrichSaveConfig = (appStore: AppStore, node: any, persistence: LayoutPersistence) => {
        if (!node || !node.content) {
            return;
        }

        for (const child of node.content) {
            if (child.type === "stack" || child.type === "row" || child.type === "column") {
                LayoutConfig.enrichSaveConfig(appStore, child, persistence);
            } else if (child.type === "component" && child.id) {
                // Use the original instance ID for widget store lookups (e.g. "catalog-plot-0")
                // since child.id is the collapsed base type (e.g. "catalog-plot")
                const instanceId = child._instanceId || child.id;
                const widgetType = child.id.replace(/(-component)?-\d+$/, "");
                const widgetSettingsConfig = LayoutConfig.widgetSettingsToSave(appStore, widgetType, instanceId, persistence);
                if (widgetSettingsConfig) {
                    child.widgetSettings = widgetSettingsConfig;
                } else {
                    delete child.widgetSettings;
                }
                const plotType = persistence === "workspace" ? undefined : LayoutConfig.catalogPlotTypeOf(appStore, widgetType, instanceId);
                if (plotType) {
                    child.plotType = plotType;
                }
                // Clean up internal field so it doesn't persist in saved layouts
                delete child._instanceId;
            }
        }
    };

    /**
     * Legacy compatibility: Collects component configs from abstract layout tree.
     * Used when applying a layout to initialize widget stores before creating the FlexLayout model.
     *
     * @param persistence - the kind of layout. Only the layout copy of a workspace keeps a stack maximized.
     */
    public static createConfigToApply = (newParentContent: any, parentContent: any, componentConfigs: any[], persistence: LayoutPersistence) => {
        if (!newParentContent || !Array.isArray(newParentContent) || !parentContent || !Array.isArray(parentContent)) {
            return;
        }

        parentContent.forEach(child => {
            if (child.type) {
                if (child.type === "stack" || child.type === "row" || child.type === "column") {
                    const simpleChild: any = {
                        type: child.type,
                        content: []
                    };
                    if (child.type === "stack" && child.activeItemIndex >= 0 && child.activeItemIndex < child.content?.length) {
                        simpleChild.activeItemIndex = child.activeItemIndex;
                    }
                    if (persistence === "workspace" && child.type === "stack" && child.maximized === true) {
                        simpleChild.maximized = true;
                    }
                    if (child.width) {
                        simpleChild.width = child.width;
                    }
                    if (child.height) {
                        simpleChild.height = child.height;
                    }
                    newParentContent.push(simpleChild);
                    if (child.content) {
                        LayoutConfig.createConfigToApply(simpleChild.content, child.content, componentConfigs, persistence);
                    }
                } else if (child.type === "component" && child.id) {
                    const widgetType = child.id.replace(/-\d+$/, "");
                    const tabJson = getComponentTabJson(widgetType);
                    if (tabJson) {
                        const componentConfig: any = {
                            ...tabJson,
                            id: widgetType,
                            props: {appStore: AppStore.Instance, id: "", docked: true}
                        };
                        if (child.width) {
                            componentConfig.width = child.width;
                        }
                        if (child.height) {
                            componentConfig.height = child.height;
                        }
                        if (child.widgetSettings) {
                            componentConfig.widgetSettings = child.widgetSettings;
                        }
                        if (child.plotType) {
                            componentConfig.plotType = child.plotType;
                        }
                        componentConfigs.push(componentConfig);
                        newParentContent.push({
                            type: child.type,
                            id: child.id,
                            width: child.width,
                            height: child.height,
                            widgetSettings: child.widgetSettings,
                            plotType: child.plotType
                        });
                    }
                }
            }
        });
    };
}
