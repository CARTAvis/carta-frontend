import * as React from "react";
import {FormGroup, HTMLSelect, Label, type OptionProps, Switch} from "@blueprintjs/core";
import type {ColorResult} from "@uiw/react-color";
import {CARTA} from "carta-protobuf";
import * as _ from "lodash";
import {observer} from "mobx-react";

import {ColorPickerComponent, PointShapeSelectComponent, SafeNumericInput} from "components/Shared";
import {AppearanceControl, Font, FontStyle} from "enums";
import {AppStore} from "stores";
import {type CompassAnnotationStore, type PointAnnotationStore, REGION_STYLE_RULES as rules, RegionStore, type RulerAnnotationStore, type TextAnnotationStore, type VectorAnnotationStore} from "stores/Frame";
import {clamp, SWATCH_COLORS} from "utilities";
import {CROSSHAIR_CORNERS, hasCrosshairCorner, isCrosshair, pointWidthFor} from "utilities/region/pointShapes";
import {limitsOf} from "utilities/settings/settingRules";

import "./AppearanceForm.scss";

interface AppearanceFormProps {
    region: RegionStore;
    darkTheme: boolean;
    visibleControls?: Set<AppearanceControl>;
    // Group mode: invoke handler on every target region. When omitted, the form operates on `props.region` only.
    applyToTargets?: (handler: (region: RegionStore) => void) => void;
}

@observer
export class AppearanceForm extends React.Component<AppearanceFormProps> {
    private static readonly AppearanceChangeDelay = 100;

    private static readonly TextAlignmentOptions: OptionProps[] = [
        {value: CARTA.TextAnnotationPosition.CENTER, label: "Center"},
        {value: CARTA.TextAnnotationPosition.UPPER_LEFT, label: "Upper left"},
        {value: CARTA.TextAnnotationPosition.UPPER_RIGHT, label: "Upper right"},
        {value: CARTA.TextAnnotationPosition.LOWER_LEFT, label: "Lower left"},
        {value: CARTA.TextAnnotationPosition.LOWER_RIGHT, label: "Lower right"},
        {value: CARTA.TextAnnotationPosition.TOP, label: "Top"},
        {value: CARTA.TextAnnotationPosition.BOTTOM, label: "Bottom"},
        {value: CARTA.TextAnnotationPosition.LEFT, label: "Left"},
        {value: CARTA.TextAnnotationPosition.RIGHT, label: "Right"}
    ];

    private static readonly DefaultControls = [AppearanceControl.Color, AppearanceControl.LineWidth, AppearanceControl.DashLength];

    private static readonly RegionControls = new Map<CARTA.RegionType, AppearanceControl[]>([
        [CARTA.RegionType.POINT, [AppearanceControl.Color]],
        [CARTA.RegionType.ANNPOINT, [AppearanceControl.Color, AppearanceControl.Point]],
        [CARTA.RegionType.ANNTEXT, [AppearanceControl.Color, AppearanceControl.Font, AppearanceControl.TextAlignment]],
        [CARTA.RegionType.ANNCOMPASS, [AppearanceControl.Color, AppearanceControl.LineWidth, AppearanceControl.DashLength, AppearanceControl.Font, AppearanceControl.Compass]],
        [CARTA.RegionType.ANNRULER, [AppearanceControl.Color, AppearanceControl.LineWidth, AppearanceControl.DashLength, AppearanceControl.Font, AppearanceControl.Ruler]],
        [CARTA.RegionType.ANNVECTOR, [AppearanceControl.Color, AppearanceControl.LineWidth, AppearanceControl.DashLength, AppearanceControl.VectorPointer]]
    ]);

    public static getControlsForRegion(region: RegionStore): Set<AppearanceControl> {
        return new Set(AppearanceForm.RegionControls.get(region.regionType) ?? AppearanceForm.DefaultControls);
    }

    private static intersectControls(left: Set<AppearanceControl>, right: Set<AppearanceControl>): Set<AppearanceControl> {
        return new Set(Array.from(left).filter(control => right.has(control)));
    }

    public static getCommonControls(regions: RegionStore[]): Set<AppearanceControl> {
        if (!regions.length) {
            return new Set();
        }

        const [firstControls, ...remainingControls] = regions.map(region => AppearanceForm.getControlsForRegion(region));
        return remainingControls.reduce((commonControls, controls) => AppearanceForm.intersectControls(commonControls, controls), firstControls);
    }

    private apply = (handler: (region: RegionStore) => void) => {
        if (this.props.applyToTargets) {
            this.props.applyToTargets(handler);
        } else if (this.props.region) {
            handler(this.props.region);
        }
    };

    private handleLineWidthChange = _.throttle((value: number) => {
        if (this.props.region) {
            const clampedValue = clamp(value, RegionStore.MIN_LINE_WIDTH, RegionStore.MAX_LINE_WIDTH);
            this.apply(region => region.setLineWidth(clampedValue));
        }
    }, AppearanceForm.AppearanceChangeDelay);

    private handleDashLengthChange = _.throttle((value: number) => {
        if (this.props.region) {
            const clampedValue = clamp(value, 0, RegionStore.MAX_DASH_LENGTH);
            this.apply(region => region.setDashLength(clampedValue));
        }
    }, AppearanceForm.AppearanceChangeDelay);

    private handlePointShapeChange = (item: CARTA.PointAnnotationShape) => {
        const {pointAnnotationShape, pointAnnotationWidth} = AppStore.Instance.preferenceStore;
        this.apply(region => {
            const point = region as PointAnnotationStore;
            if (isCrosshair(item) !== isCrosshair(point.pointShape)) {
                point.setPointWidth(pointWidthFor(item, {shape: pointAnnotationShape, width: pointAnnotationWidth}));
            }
            point.setPointShape(item);
        });
        const activeFrame = AppStore.Instance.activeFrame;
        if (activeFrame) {
            const frame = activeFrame.spatialReference ?? activeFrame;
            frame.pointShapeCache = item;
        }
    };

    private renderCrosshairControls({pointShape, pointGap, lineWidth}: PointAnnotationStore) {
        if (!isCrosshair(pointShape)) {
            return null;
        }
        return (
            <>
                <FormGroup inline={true} label="Gap" labelInfo="(%)">
                    <SafeNumericInput
                        data-testid="region-dialog-point-gap-input"
                        placeholder="Gap"
                        {...limitsOf(rules.point.pointGap)}
                        value={pointGap}
                        stepSize={1}
                        onValueChange={gap => this.apply(r => (r as PointAnnotationStore).setPointGap(gap))}
                    />
                </FormGroup>
                {hasCrosshairCorner(pointShape) && (
                    <FormGroup inline={true} label="Corner">
                        <HTMLSelect data-testid="region-dialog-point-corner-select" options={[...CROSSHAIR_CORNERS]} value={pointShape} onChange={ev => this.handlePointShapeChange(Number(ev.target.value))} />
                    </FormGroup>
                )}
                <FormGroup inline={true} label="Line width" labelInfo="(px)">
                    <SafeNumericInput placeholder="Line width" {...limitsOf(rules.point.lineWidth)} value={lineWidth} stepSize={0.5} onValueChange={this.handleLineWidthChange} data-testid="region-dialog-line-width-input" />
                </FormGroup>
            </>
        );
    }

    private static getCompassArrowheadSelection(region: CompassAnnotationStore) {
        if (region.hasNorthArrowhead && region.hasEastArrowhead) return "both";
        if (region.hasEastArrowhead) return "east";
        return "north";
    }

    private handleCompassAnnotationArrowhead = (selection: string) => {
        this.apply(region => {
            const compass = region as CompassAnnotationStore;
            compass.setNorthArrowhead(selection !== "east");
            compass.setEastArrowhead(selection !== "north");
        });
    };

    public render() {
        const region = this.props.region;
        if (!region || !region.isValid) {
            return null;
        }
        const visibleControls = this.props.visibleControls ?? AppearanceForm.getControlsForRegion(region);

        return (
            <div className="appearance-form" data-testid="region-dialog-appearance-form">
                {visibleControls.has(AppearanceControl.Color) && (
                    <FormGroup label="Color" inline={true}>
                        <ColorPickerComponent
                            data-testid="region-dialog-color-button"
                            color={region.color}
                            presetColors={SWATCH_COLORS}
                            setColor={(color: ColorResult) => this.apply(r => r.setColor(color.hex))}
                            disableAlpha={true}
                            darkTheme={this.props.darkTheme}
                        />
                    </FormGroup>
                )}
                {visibleControls.has(AppearanceControl.LineWidth) && (
                    <FormGroup inline={true} label="Line width" labelInfo="(px)">
                        <SafeNumericInput placeholder="Line width" {...limitsOf(rules.region.lineWidth)} value={region.lineWidth} stepSize={0.5} onValueChange={this.handleLineWidthChange} data-testid="region-dialog-line-width-input" />
                    </FormGroup>
                )}
                {visibleControls.has(AppearanceControl.DashLength) && (
                    <FormGroup inline={true} label="Dash length" labelInfo="(px)">
                        <SafeNumericInput data-testid="region-dialog-dash-length-input" placeholder="Dash length" {...limitsOf(rules.region.dashLength)} value={region.dashLength} stepSize={1} onValueChange={this.handleDashLengthChange} />
                    </FormGroup>
                )}
                {visibleControls.has(AppearanceControl.Font) && (
                    <>
                        <FormGroup inline={true} label="Font size" labelInfo="(px)">
                            <SafeNumericInput
                                data-testid="region-dialog-font-size-input"
                                placeholder="Font size"
                                {...limitsOf(rules.text.fontSize)}
                                value={(region as TextAnnotationStore)?.fontSize}
                                stepSize={1}
                                onValueChange={value => this.apply(r => (r as TextAnnotationStore).setFontSize(value))}
                            />
                        </FormGroup>
                        <FormGroup inline={true} label="Font">
                            <HTMLSelect
                                data-testid="region-dialog-font-select"
                                options={Object.values(Font)}
                                value={(this.props.region as TextAnnotationStore).font}
                                onChange={ev => this.apply(r => (r as TextAnnotationStore).setFont(ev.target.value as Font))}
                            />
                        </FormGroup>
                        <FormGroup inline={true} label="Font style">
                            <HTMLSelect
                                data-testid="region-dialog-font-style-select"
                                options={Object.values(FontStyle)}
                                value={(this.props.region as TextAnnotationStore).fontStyle}
                                onChange={ev => this.apply(r => (r as TextAnnotationStore).setFontStyle(ev.target.value as FontStyle))}
                            />
                        </FormGroup>
                    </>
                )}
                {visibleControls.has(AppearanceControl.Point) && (
                    <>
                        <FormGroup inline={true} label="Shape">
                            <PointShapeSelectComponent data-testid="region-dialog-point-shape-button" handleChange={this.handlePointShapeChange} pointShape={(region as PointAnnotationStore).pointShape} />
                        </FormGroup>
                        <FormGroup inline={true} label="Size" labelInfo="(px)">
                            <SafeNumericInput
                                data-testid="region-dialog-point-size-input"
                                placeholder="Point size"
                                {...limitsOf(rules.point.pointWidth)}
                                value={(region as PointAnnotationStore).pointWidth}
                                stepSize={0.5}
                                onValueChange={width => this.apply(r => (r as PointAnnotationStore).setPointWidth(width))}
                            />
                        </FormGroup>
                        {this.renderCrosshairControls(region as PointAnnotationStore)}
                    </>
                )}
                {visibleControls.has(AppearanceControl.VectorPointer) && (
                    <>
                        <FormGroup inline={true} label="Arrowhead length" labelInfo="(px)">
                            <SafeNumericInput
                                data-testid="region-dialog-vector-arrowhead-length-input"
                                placeholder="Length"
                                {...limitsOf(rules.vector.pointerLength)}
                                value={(region as VectorAnnotationStore).pointerLength}
                                stepSize={1}
                                onValueChange={value => this.apply(r => (r as VectorAnnotationStore).setPointerLength(value))}
                            />
                        </FormGroup>
                        <FormGroup inline={true} label="Arrowhead width" labelInfo="(px)">
                            <SafeNumericInput
                                data-testid="region-dialog-vector-arrowhead-width-input"
                                placeholder="Width"
                                {...limitsOf(rules.vector.pointerWidth)}
                                value={(region as VectorAnnotationStore).pointerWidth}
                                stepSize={1}
                                onValueChange={value => this.apply(r => (r as VectorAnnotationStore).setPointerWidth(value))}
                            />
                        </FormGroup>
                    </>
                )}
                {visibleControls.has(AppearanceControl.Compass) && (
                    <>
                        <Label>North label offset</Label>
                        <FormGroup inline={true} label="X" labelInfo="(px)">
                            <SafeNumericInput
                                data-testid="region-dialog-north-label-x-offset-input"
                                placeholder="North label X offset"
                                {...limitsOf(rules.compass.northTextOffset)}
                                value={(this.props.region as CompassAnnotationStore).northTextOffset.x}
                                stepSize={0.5}
                                onValueChange={value => this.apply(r => (r as CompassAnnotationStore).setNorthTextOffset(value, true))}
                            />
                        </FormGroup>
                        <FormGroup inline={true} label="Y" labelInfo="(px)">
                            <SafeNumericInput
                                data-testid="region-dialog-north-label-y-offset-input"
                                placeholder="North label Y offset"
                                {...limitsOf(rules.compass.northTextOffset)}
                                value={(this.props.region as CompassAnnotationStore).northTextOffset.y}
                                stepSize={0.5}
                                onValueChange={value => this.apply(r => (r as CompassAnnotationStore).setNorthTextOffset(value, false))}
                            />
                        </FormGroup>
                        <Label>East label offset</Label>
                        <FormGroup inline={true} label="X" labelInfo="(px)">
                            <SafeNumericInput
                                data-testid="region-dialog-east-label-x-offset-input"
                                placeholder="East label X offset"
                                {...limitsOf(rules.compass.eastTextOffset)}
                                value={(this.props.region as CompassAnnotationStore).eastTextOffset.x}
                                stepSize={0.5}
                                onValueChange={value => this.apply(r => (r as CompassAnnotationStore).setEastTextOffset(value, true))}
                            />
                        </FormGroup>
                        <FormGroup inline={true} label="Y" labelInfo="(px)">
                            <SafeNumericInput
                                data-testid="region-dialog-east-label-y-offset-input"
                                placeholder="East label Y offset"
                                {...limitsOf(rules.compass.eastTextOffset)}
                                value={(this.props.region as CompassAnnotationStore).eastTextOffset.y}
                                stepSize={0.5}
                                onValueChange={value => this.apply(r => (r as CompassAnnotationStore).setEastTextOffset(value, false))}
                            />
                        </FormGroup>
                        <FormGroup inline={true} label="Show arrowhead">
                            <HTMLSelect
                                data-testid="region-dialog-compass-arrowhead-select"
                                value={AppearanceForm.getCompassArrowheadSelection(region as CompassAnnotationStore)}
                                onChange={ev => this.handleCompassAnnotationArrowhead(ev.target.value)}
                            >
                                <option value={"north"}>North</option>
                                <option value={"east"}>East</option>
                                <option value={"both"}>Both</option>
                            </HTMLSelect>
                        </FormGroup>
                        <FormGroup inline={true} label="Arrowhead length" labelInfo="(px)">
                            <SafeNumericInput
                                data-testid="region-dialog-compass-arrowhead-length-input"
                                placeholder="Length"
                                {...limitsOf(rules.vector.pointerLength)}
                                value={(region as CompassAnnotationStore).pointerLength}
                                stepSize={1}
                                onValueChange={value => this.apply(r => (r as CompassAnnotationStore).setPointerLength(value))}
                            />
                        </FormGroup>
                        <FormGroup inline={true} label="Arrowhead width" labelInfo="(px)">
                            <SafeNumericInput
                                data-testid="region-dialog-compass-arrowhead-width-input"
                                placeholder="Width"
                                {...limitsOf(rules.vector.pointerWidth)}
                                value={(region as CompassAnnotationStore).pointerWidth}
                                stepSize={1}
                                onValueChange={value => this.apply(r => (r as CompassAnnotationStore).setPointerWidth(value))}
                            />
                        </FormGroup>
                    </>
                )}
                {visibleControls.has(AppearanceControl.Ruler) && (
                    <>
                        <FormGroup inline={true} label="Number of decimals">
                            <SafeNumericInput
                                data-testid="region-dialog-ruler-decimals-input"
                                placeholder="Number of decimals"
                                {...limitsOf(rules.ruler.decimals)}
                                value={(region as RulerAnnotationStore).decimals}
                                stepSize={1}
                                onValueChange={value => this.apply(r => (r as RulerAnnotationStore).setDecimals(value))}
                            />
                        </FormGroup>
                        <FormGroup inline={true} label="Show auxiliary lines">
                            <Switch
                                data-testid="region-dialog-ruler-auxiliary-lines-switch"
                                checked={(region as RulerAnnotationStore).isAuxiliaryLineVisible}
                                onChange={(ev: React.ChangeEvent<HTMLInputElement>) => this.apply(r => (r as RulerAnnotationStore).setAuxiliaryLineVisible(ev.target.checked))}
                            />
                        </FormGroup>
                        <FormGroup inline={true} label="Auxiliary lines dash length" labelInfo="(px)">
                            <SafeNumericInput
                                data-testid="region-dialog-ruler-auxiliary-dash-length-input"
                                disabled={!(region as RulerAnnotationStore).isAuxiliaryLineVisible}
                                placeholder="Dash length"
                                {...limitsOf(rules.ruler.auxiliaryLineDashLength)}
                                value={(region as RulerAnnotationStore).auxiliaryLineDashLength}
                                stepSize={1}
                                onValueChange={value => this.apply(r => (r as RulerAnnotationStore).setAuxiliaryLineDashLength(value))}
                            />
                        </FormGroup>
                        <FormGroup inline={true} label="Text X offset" labelInfo="(px)">
                            <SafeNumericInput
                                data-testid="region-dialog-ruler-text-x-offset-input"
                                placeholder="Text X offset"
                                {...limitsOf(rules.ruler.textOffset)}
                                value={(region as RulerAnnotationStore).textOffset.x}
                                stepSize={1}
                                onValueChange={value => this.apply(r => (r as RulerAnnotationStore).setTextOffset(value, true))}
                            />
                        </FormGroup>
                        <FormGroup inline={true} label="Text Y offset" labelInfo="(px)">
                            <SafeNumericInput
                                data-testid="region-dialog-ruler-text-y-offset-input"
                                placeholder="Text Y offset"
                                {...limitsOf(rules.ruler.textOffset)}
                                value={(region as RulerAnnotationStore).textOffset.y}
                                stepSize={1}
                                onValueChange={value => this.apply(r => (r as RulerAnnotationStore).setTextOffset(value, false))}
                            />
                        </FormGroup>
                        <FormGroup inline={true} label="Show auxiliary labels">
                            <Switch
                                data-testid="region-dialog-ruler-auxiliary-labels-switch"
                                disabled={!(region as RulerAnnotationStore).isAuxiliaryLineVisible}
                                checked={(region as RulerAnnotationStore).isAuxiliaryTextVisible}
                                onChange={(ev: React.ChangeEvent<HTMLInputElement>) => this.apply(r => (r as RulerAnnotationStore).setAuxiliaryTextVisible(ev.target.checked))}
                            />
                        </FormGroup>
                        <FormGroup inline={true} label="X label X offset" labelInfo="(px)">
                            <SafeNumericInput
                                data-testid="region-dialog-ruler-x-label-x-offset-input"
                                disabled={!(region as RulerAnnotationStore).isAuxiliaryTextVisible}
                                placeholder="X label X offset"
                                {...limitsOf(rules.ruler.xTextOffset)}
                                value={(region as RulerAnnotationStore).xTextOffset.x}
                                stepSize={1}
                                onValueChange={value => this.apply(r => (r as RulerAnnotationStore).setXTextOffset(value, true))}
                            />
                        </FormGroup>
                        <FormGroup inline={true} label="X label Y offset" labelInfo="(px)">
                            <SafeNumericInput
                                data-testid="region-dialog-ruler-x-label-y-offset-input"
                                disabled={!(region as RulerAnnotationStore).isAuxiliaryTextVisible}
                                placeholder="X label Y offset"
                                {...limitsOf(rules.ruler.xTextOffset)}
                                value={(region as RulerAnnotationStore).xTextOffset.y}
                                stepSize={1}
                                onValueChange={value => this.apply(r => (r as RulerAnnotationStore).setXTextOffset(value, false))}
                            />
                        </FormGroup>
                        <FormGroup inline={true} label="Y label X offset" labelInfo="(px)">
                            <SafeNumericInput
                                data-testid="region-dialog-ruler-y-label-x-offset-input"
                                disabled={!(region as RulerAnnotationStore).isAuxiliaryTextVisible}
                                placeholder="Y label X offset"
                                {...limitsOf(rules.ruler.yTextOffset)}
                                value={(region as RulerAnnotationStore).yTextOffset.x}
                                stepSize={1}
                                onValueChange={value => this.apply(r => (r as RulerAnnotationStore).setYTextOffset(value, true))}
                            />
                        </FormGroup>
                        <FormGroup inline={true} label="Y label Y offset" labelInfo="(px)">
                            <SafeNumericInput
                                data-testid="region-dialog-ruler-y-label-y-offset-input"
                                disabled={!(region as RulerAnnotationStore).isAuxiliaryTextVisible}
                                placeholder="Y label Y offset"
                                {...limitsOf(rules.ruler.yTextOffset)}
                                value={(region as RulerAnnotationStore).yTextOffset.y}
                                stepSize={1}
                                onValueChange={value => this.apply(r => (r as RulerAnnotationStore).setYTextOffset(value, false))}
                            />
                        </FormGroup>
                    </>
                )}
                {visibleControls.has(AppearanceControl.TextAlignment) && (
                    <FormGroup label="Text alignment" inline={true}>
                        <HTMLSelect
                            data-testid="region-dialog-text-alignment-select"
                            options={AppearanceForm.TextAlignmentOptions}
                            value={(region as TextAnnotationStore).position}
                            onChange={ev => this.apply(r => (r as TextAnnotationStore).setPosition(parseInt(ev.target.value)))}
                        />
                    </FormGroup>
                )}
            </div>
        );
    }
}
