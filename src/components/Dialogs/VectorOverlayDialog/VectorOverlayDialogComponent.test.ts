import {rs} from "@rstest/core";

rs.mock("components/Dialogs", () => ({DraggableDialogComponent: rs.fn()}));
rs.mock("components/Shared", () => ({
    ClearableNumericInputComponent: rs.fn(),
    ColormapComponent: rs.fn(),
    ColorPickerComponent: rs.fn(),
    DataSourceSelectComponent: rs.fn(),
    SafeNumericInput: rs.fn(),
    ScrollShadow: rs.fn()
}));
rs.mock("icons/CustomIcons", () => ({CustomIcon: {}}));
rs.mock("stores", () => ({AppStore: {Instance: {activeFrame: null, dialogStore: {registerSettingsHandler: rs.fn(() => () => {})}}}}));
rs.mock("utilities", () => ({SWATCH_COLORS: [], toExponential: (value: number) => value.toExponential(3)}));

import {CARTA} from "carta-protobuf";
import {observable, runInAction} from "mobx";

import {ClearableNumericInputComponent, type ClearableNumericInputProps} from "components/Shared/ClearableNumericInput/ClearableNumericInputComponent";
import {VectorOverlaySource} from "enums";
import {AppStore} from "stores";
import {type VectorOverlayConfigStore} from "stores/Frame";

import {VectorOverlayDialogComponent} from "./VectorOverlayDialogComponent";

interface TestableVectorOverlayDialogComponent {
    colormapPreviewSession: unknown;
    handleColormapHovered: (config: VectorOverlayConfigStore, colormap: string) => void;
    handleColormapSelected: (config: VectorOverlayConfigStore, colormap: string) => void;
    handleColormapDropdownOpenChange: (isOpen: boolean) => void;
    componentWillUnmount: () => void;
}

function createConfig(colormap: string = "inferno"): VectorOverlayConfigStore {
    const config = {
        colormap,
        setColormap: rs.fn((newColormap: string) => (config.colormap = newColormap))
    };
    return config as unknown as VectorOverlayConfigStore;
}

function createComponent(): TestableVectorOverlayDialogComponent {
    const component = Object.create(VectorOverlayDialogComponent.prototype) as TestableVectorOverlayDialogComponent;
    component.colormapPreviewSession = null;
    (component as unknown as {disposers: unknown[]}).disposers = [];
    (component as unknown as {unregisterSettingsHandler: () => void}).unregisterSettingsHandler = () => {};
    return component;
}

describe("VectorOverlayDialogComponent colormap preview", () => {
    test("reverts the preview when the dropdown closes", () => {
        const config = createConfig();
        const component = createComponent();

        component.handleColormapHovered(config, "viridis");
        expect(config.colormap).toBe("viridis");

        component.handleColormapDropdownOpenChange(false);
        expect(config.colormap).toBe("inferno");
    });

    test("keeps a committed colormap selection", () => {
        const config = createConfig();
        const component = createComponent();

        component.handleColormapHovered(config, "viridis");
        component.handleColormapSelected(config, "magma");
        component.handleColormapDropdownOpenChange(false);

        expect(config.colormap).toBe("magma");
    });

    test("reverts the previous frame before previewing another frame", () => {
        const firstConfig = createConfig();
        const secondConfig = createConfig("plasma");
        const component = createComponent();

        component.handleColormapHovered(firstConfig, "viridis");
        component.handleColormapHovered(secondConfig, "magma");

        expect(firstConfig.colormap).toBe("inferno");
        expect(secondConfig.colormap).toBe("magma");
    });

    test("reverts an active preview when unmounted", () => {
        const config = createConfig();
        const component = createComponent();

        component.handleColormapHovered(config, "viridis");
        component.componentWillUnmount();

        expect(config.colormap).toBe("inferno");
    });
});

describe("VectorOverlayDialogComponent settings", () => {
    test("shows the settings that a restore applies to the active image after it opens", () => {
        const config = observable({
            angularSource: VectorOverlaySource.Current,
            intensitySource: VectorOverlaySource.Current,
            pixelAveraging: 4,
            isFractionalIntensity: false,
            threshold: 0,
            isThresholdEnabled: false,
            isDebiasing: false,
            qError: 0,
            uError: 0,
            thresholdOption: CARTA.PolarizationType.Plinear
        });
        (AppStore.Instance as any).activeFrame = {vectorOverlayConfig: config};
        const dialog = new VectorOverlayDialogComponent({appStore: AppStore.Instance} as any) as any;

        runInAction(() => {
            config.pixelAveraging = 8;
            config.threshold = 0.5;
            config.isThresholdEnabled = true;
            config.isDebiasing = true;
            config.qError = 0.5;
            config.uError = 0.25;
        });

        expect(dialog.pixelAveraging).toBe(8);
        expect(dialog.threshold).toBe(0.5);
        expect(dialog.isThresholdEnabled).toBe(true);
        expect(dialog.isDebiasing).toBe(true);
        expect(dialog.qError).toBe(0.5);
        expect(dialog.uError).toBe(0.25);
        dialog.componentWillUnmount();
        (AppStore.Instance as any).activeFrame = null;
    });
});

describe("VectorOverlayDialogComponent settings that are not applied", () => {
    const createFrame = () => ({
        vectorOverlayConfig: observable({
            angularSource: VectorOverlaySource.Current,
            intensitySource: VectorOverlaySource.Current,
            pixelAveraging: 4,
            isFractionalIntensity: false,
            threshold: 0,
            isThresholdEnabled: false,
            isDebiasing: false,
            qError: 0,
            uError: 0,
            thresholdOption: CARTA.PolarizationType.Plinear
        })
    });

    afterEach(() => {
        (AppStore.Instance as any).activeFrame = null;
    });

    test("gives nothing when the dialog shows the settings of the active image, and the changed settings otherwise", () => {
        const frame = createFrame();
        (AppStore.Instance as any).activeFrame = frame;
        const dialog = new VectorOverlayDialogComponent({appStore: AppStore.Instance} as any) as any;
        expect(dialog.captureUnappliedSettings()).toBeUndefined();

        runInAction(() => (dialog.pixelAveraging = 8));

        expect(dialog.captureUnappliedSettings()).toEqual({frame, values: expect.objectContaining({pixelAveraging: 8, thresholdOption: CARTA.PolarizationType.Plinear})});
        dialog.componentWillUnmount();
    });

    test("shows the saved settings for the active image, and the settings of the image for another image", () => {
        const frame = createFrame();
        (AppStore.Instance as any).activeFrame = frame;
        const dialog = new VectorOverlayDialogComponent({appStore: AppStore.Instance} as any) as any;

        dialog.applyUnappliedSettings({frame, values: {pixelAveraging: 8, debiasing: true, thresholdOption: 99}});
        expect(dialog.pixelAveraging).toBe(8);
        expect(dialog.isDebiasing).toBe(true);
        expect(dialog.thresholdOption).toBe(CARTA.PolarizationType.Plinear);

        dialog.applyUnappliedSettings({frame: createFrame(), values: {pixelAveraging: 16}});
        expect(dialog.pixelAveraging).toBe(4);
        dialog.componentWillUnmount();
    });
});

describe("VectorOverlayDialogComponent intensity range", () => {
    // The automatic range of the data, as the inputs show it when the user set no limits.
    const dataRange = {min: 0.8, max: 6.6};

    function renderIntensityInputs() {
        const config = {
            intensityMin: undefined as number | undefined,
            intensityMax: undefined as number | undefined,
            isFractionalIntensity: false,
            setIntensityRange: rs.fn((min: number | undefined, max: number | undefined) => {
                config.intensityMin = min;
                config.intensityMax = max;
            })
        };
        (AppStore.Instance as any).activeFrame = {vectorOverlayConfig: config, vectorOverlayStore: {intensityRange: dataRange}, headerUnit: ""};
        const element = (Object.create(VectorOverlayDialogComponent.prototype) as any).renderIntensityParameters();
        (AppStore.Instance as any).activeFrame = null;

        const inputs: Record<string, ClearableNumericInputProps> = {};
        const visit = (node: any) => {
            if (!node?.props) {
                return;
            }
            if (node.props.label === "Min" || node.props.label === "Max") {
                inputs[node.props.label] = node.props;
            }
            [node.props.children].flat().forEach(visit);
        };
        visit(element);
        return {config, min: inputs["Min"], max: inputs["Max"]};
    }

    test("leaving an input without editing it keeps the automatic limit automatic", () => {
        const {config, min, max} = renderIntensityInputs();
        expect(min.value).toBe(dataRange.min);
        expect(max.value).toBe(dataRange.max);

        for (const props of [min, max]) {
            const input = new ClearableNumericInputComponent(props);
            input.handleChange({type: "blur", currentTarget: {value: String(props.value)}});
        }

        expect(config.setIntensityRange).not.toHaveBeenCalled();
        expect(config.intensityMin).toBeUndefined();
        expect(config.intensityMax).toBeUndefined();
    });

    test("retyping the automatic limit pins it until reset", () => {
        const {config, min, max} = renderIntensityInputs();
        for (const props of [min, max]) {
            const input = new ClearableNumericInputComponent(props);
            const numeric = input.render().props.children[0];
            numeric.props.onValueChange?.(props.value, String(props.value), null);
            input.handleChange({type: "keydown", key: "Enter", currentTarget: {value: String(props.value)}});
        }
        expect(config.intensityMin).toBe(dataRange.min);
        expect(config.intensityMax).toBe(dataRange.max);
        min.onValueCleared();
        expect(config.intensityMin).toBeUndefined();
        expect(config.intensityMax).toBe(dataRange.max);
    });

    test("an edited value sets that limit and keeps the other", () => {
        const {config, min, max} = renderIntensityInputs();

        max.onValueChanged(5);
        expect(config.intensityMin).toBeUndefined();
        expect(config.intensityMax).toBe(5);

        min.onValueChanged(1);
        expect(config.intensityMin).toBe(1);
        expect(config.intensityMax).toBe(5);
    });
});
