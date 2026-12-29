import {rs} from "@rstest/core";

import {FrameScaling} from "enums";
import {type RenderConfigStore} from "stores/Frame";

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
    handleNumColorsChange: (ev: {type: string; key?: string; currentTarget: {value: string}}) => void;
    handleScalingHovered: (scaling: FrameScaling) => void;
    handleScalingSelected: (scaling: FrameScaling) => void;
    handleScalingDropdownOpenChange: (isOpen: boolean) => void;
    handleColormapHovered: (colormap: string) => void;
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
        setColorMap: rs.fn((newColorMap: string) => {
            renderConfig.colorMap = newColorMap;
        }),
        getScalingParameter: rs.fn(() => 0.3),
        setScalingParameter: rs.fn(),
        numColors: 0,
        setNumColors: rs.fn((numColors: number) => {
            renderConfig.numColors = numColors;
        })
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
});

test("the number of colors is set at the end of the input, and a wrong one is put back", () => {
    const renderConfig = createRenderConfig(FrameScaling.LINEAR);
    const component = createComponent(renderConfig);
    const enter = (value: string, ev: {type: string; key?: string} = {type: "blur"}) => {
        const currentTarget = {value};
        component.handleNumColorsChange({...ev, currentTarget});
        return [renderConfig.numColors, currentTarget.value];
    };

    expect(enter("1", {type: "keydown", key: "1"})).toEqual([0, "1"]);
    expect(enter("12", {type: "keydown", key: "Enter"})).toEqual([12, "12"]);
    expect(enter("1")).toEqual([12, "12"]);
    expect(enter("65")).toEqual([12, "12"]);
    expect(enter("abc")).toEqual([12, "12"]);
    expect(enter("")).toEqual([0, ""]);
    expect(enter("999")).toEqual([0, ""]);
});
