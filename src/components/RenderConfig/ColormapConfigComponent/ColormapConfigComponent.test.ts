import {rs} from "@rstest/core";

import {FrameScaling} from "enums";
import {type RenderConfigStore} from "stores/Frame";
import {type ColormapStyle} from "utilities";

import {ColormapConfigComponent} from "./ColormapConfigComponent";

interface TestableColormapConfigComponent {
    props: {renderConfig: RenderConfigStore};
    renderScalingParameter: (renderConfig: RenderConfigStore) => {
        props: {
            label: string;
            disabled?: boolean;
            children: {props: {scaling: FrameScaling; value?: number; disabled?: boolean}};
        };
    };
    handleScalingHovered: (scaling: FrameScaling) => void;
    handleScalingSelected: (scaling: FrameScaling) => void;
    handleScalingDropdownOpenChange: (isOpen: boolean) => void;
    handleColormapHovered: (colormap: string) => void;
    handleStyleHovered: (style: ColormapStyle) => void;
    handleStyleSelected: (style: ColormapStyle) => void;
    handleColormapSelected: (colormap: string) => void;
    handleColormapDropdownOpenChange: (isOpen: boolean) => void;
    componentDidUpdate: (prevProps: {renderConfig: RenderConfigStore}) => void;
    componentWillUnmount: () => void;
}

function createRenderConfig(scaling: FrameScaling, colorMap: string = "inferno"): RenderConfigStore {
    const renderConfig = {
        scaling,
        colorMap,
        setScaling: rs.fn((newScaling: FrameScaling) => {
            renderConfig.scaling = newScaling;
        }),
        previewScaling: rs.fn((newScaling: FrameScaling) => {
            renderConfig.scaling = newScaling;
        }),
        get colormapStyle(): ColormapStyle {
            return {colormap: renderConfig.colorMap, inverted: renderConfig.isInverted, numColors: renderConfig.numColors, custom: renderConfig.custom};
        },
        isInverted: false,
        numColors: 4,
        custom: {start: "#000000", end: "#ffffff"},
        setColormapStyle: rs.fn(({colormap, inverted: isInverted = false, numColors = 0, custom}: ColormapStyle) => {
            Object.assign(renderConfig, {colorMap: colormap, isInverted, numColors}, custom && {custom});
        }),
        getScalingParameter: rs.fn(() => 0.3),
        setScalingParameter: rs.fn()
    };
    return renderConfig as unknown as RenderConfigStore;
}

function createComponent(renderConfig: RenderConfigStore): TestableColormapConfigComponent {
    return new ColormapConfigComponent({renderConfig}) as unknown as TestableColormapConfigComponent;
}

describe("ColormapConfigComponent scaling preview", () => {
    test("renders parameterless scalings as an empty disabled Gamma control", () => {
        const renderConfig = createRenderConfig(FrameScaling.LINEAR);
        const parameterRow = createComponent(renderConfig).renderScalingParameter(renderConfig);

        expect(parameterRow.props.label).toBe("Gamma");
        expect(parameterRow.props.disabled).toBe(true);
        expect(parameterRow.props.children.props).toMatchObject({scaling: FrameScaling.GAMMA, value: undefined, disabled: true});
    });

    test("reverts the original frame when renderConfig changes during a preview", () => {
        const frameA = createRenderConfig(FrameScaling.LINEAR);
        const frameB = createRenderConfig(FrameScaling.POWER);
        const component = createComponent(frameA);

        component.handleScalingHovered(FrameScaling.SINH);
        expect(frameA.scaling).toBe(FrameScaling.SINH);

        const previousProps = component.props;
        component.props = {renderConfig: frameB};
        component.componentDidUpdate(previousProps);

        expect(frameA.scaling).toBe(FrameScaling.LINEAR);
        expect(frameB.scaling).toBe(FrameScaling.POWER);
    });

    test("does not revert a committed selection", () => {
        const renderConfig = createRenderConfig(FrameScaling.LINEAR);
        const component = createComponent(renderConfig);

        component.handleScalingHovered(FrameScaling.SINH);
        component.handleScalingSelected(FrameScaling.SINH);
        component.handleScalingDropdownOpenChange(false);

        expect(renderConfig.scaling).toBe(FrameScaling.SINH);
    });

    test("reverts an active preview when unmounted", () => {
        const renderConfig = createRenderConfig(FrameScaling.LINEAR);
        const component = createComponent(renderConfig);

        component.handleScalingHovered(FrameScaling.ASINH);
        component.componentWillUnmount();

        expect(renderConfig.scaling).toBe(FrameScaling.LINEAR);
        // A preview must not end the rule for the clip range, as a selection does.
        expect(renderConfig.setScaling).not.toHaveBeenCalled();
    });
});

describe("ColormapConfigComponent colormap preview", () => {
    test("reverts the preview when the dropdown closes", () => {
        const renderConfig = createRenderConfig(FrameScaling.LINEAR, "inferno");
        const component = createComponent(renderConfig);

        component.handleColormapHovered("viridis");
        expect(renderConfig.colorMap).toBe("viridis");

        component.handleColormapDropdownOpenChange(false);

        expect(renderConfig.colorMap).toBe("inferno");
    });

    test("does not revert a committed selection", () => {
        const renderConfig = createRenderConfig(FrameScaling.LINEAR, "inferno");
        const component = createComponent(renderConfig);

        component.handleColormapHovered("viridis");
        component.handleColormapSelected("viridis");
        component.handleColormapDropdownOpenChange(false);

        expect(renderConfig.colorMap).toBe("viridis");
    });

    test("a colormap after a favorite with settings has the settings of the image, and so has a cancelled preview", () => {
        const renderConfig = createRenderConfig(FrameScaling.LINEAR, "inferno");
        const component = createComponent(renderConfig);
        const base = renderConfig.colormapStyle;
        const favorite = {colormap: "custom", inverted: true, numColors: 8, custom: {start: "#ff0000", end: "#0000ff"}};

        component.handleStyleHovered(favorite);
        expect(renderConfig.colormapStyle).toEqual(favorite);
        component.handleColormapHovered("viridis");
        expect(renderConfig.colormapStyle).toEqual({...base, colormap: "viridis"});
        component.handleStyleHovered(favorite);
        component.handleColormapDropdownOpenChange(false);
        expect(renderConfig.colormapStyle).toEqual(base);

        component.handleStyleHovered(favorite);
        component.handleStyleSelected({colormap: "gray", numColors: 3});
        component.handleColormapDropdownOpenChange(false);
        expect(renderConfig.colormapStyle).toEqual({...base, colormap: "gray", numColors: 3});
    });
});
