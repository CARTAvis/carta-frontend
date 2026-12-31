import * as React from "react";
import {FormGroup, H6, HTMLSelect, Switch, Tooltip} from "@blueprintjs/core";
import {CARTA} from "carta-protobuf";
import {observer} from "mobx-react";

import {SafeNumericInput, ScrollShadow} from "components/Shared";
import {PointShapeIcon} from "components/Shared/LinePlot/PointShapeIcon";
import {OptionalNumberInputComponent} from "components/Shared/OptionalNumberInput/OptionalNumberInputComponent";
import {HelpType, PointShape} from "enums";
import {AppStore, type DefaultWidgetConfig, TimeSeriesStore, type WidgetProps, WidgetsStore} from "stores";
import type {RegionStore} from "stores/Frame";
import {headerValueOf} from "stores/LightCurve/bands";
import {
    type ApertureBackground,
    canFitPosition,
    hasErrors,
    isBackgroundRing,
    isMeasurable,
    isNoiseRing,
    MAX_BACKGROUND_RADIUS,
    MAX_FIT_RADIUS,
    MAX_NOISE_RADIUS,
    MIN_FIT_RADIUS,
    type NoiseRing,
    PhotometryMethod
} from "stores/Photometry/measurement";
import type {PhotometrySource} from "stores/Photometry/PhotometrySource";
import {getColorForTheme} from "utilities";

import {NearbyRegionsComponent} from "./NearbyRegionsComponent";
import {parsePercent} from "./samplesTable";

import "components/Shared/SettingsForm/SettingsForm.scss";
import "./PhotometrySettingsPanelComponent.scss";

const BACKGROUND_OPTIONS: {value: ApertureBackground; label: string}[] = [
    {value: "ring", label: "Ring around the source"},
    {value: "region", label: "A region"},
    {value: "none", label: "None"}
];

/** Reads a number above 0. Empty text means no value. Returns undefined for other text. */
export function parseGain(text: string): {value: number | undefined} | undefined {
    const plain = text.trim();
    const value = plain ? Number(plain) : undefined;
    return value === undefined || (value > 0 && isFinite(value)) ? {value} : undefined;
}

/** The gain in the headers of the images. It is only shown, because the keyword is not always in electrons for one unit of the image. */
function gainHintOf(): string {
    const texts = new Set(TimeSeriesStore.Instance.measuredElements.map(element => headerValueOf(element, "GAIN")).flatMap(text => (Number(text) > 0 ? `${Number(text)}` : [])));
    const [first] = texts;
    return texts.size ? `The header has GAIN = ${first}${texts.size > 1 ? ", and other values in other images" : ""}. It is not used until you type it.` : "";
}

/** How the chosen source is measured, as far as it is not in the toolbar of the widget */
@observer
export class PhotometrySettingsPanelComponent extends React.Component<WidgetProps> {
    public static get WidgetConfig(): DefaultWidgetConfig {
        return {
            id: "photometry-floating-settings",
            type: "floating-settings",
            minWidth: 400,
            minHeight: 225,
            defaultWidth: 440,
            defaultHeight: 400,
            title: "photometry-settings",
            isCloseable: true,
            parentId: "photometry",
            parentType: "photometry",
            helpType: HelpType.PHOTOMETRY
        };
    }

    private renderAperture(source: PhotometrySource) {
        const {background, backgroundRing, backgroundRegion, backgroundStatistic} = source;
        const [inner, outer] = backgroundRing;
        const setRing = (ring: NoiseRing) => isBackgroundRing(ring) && source.set({backgroundRing: ring});
        const isPossible = (region: RegionStore) => isMeasurable(region) && canFitPosition(region) && region !== source.region?.region;
        const regions = AppStore.Instance.activeFrame?.regionSet?.regions.filter(isPossible) ?? [];
        // It can be one of an image that is not active now.
        const options = backgroundRegion && !regions.includes(backgroundRegion.region) ? [...regions, backgroundRegion.region] : regions;
        const gainHint = gainHintOf();
        return (
            <>
                <FormGroup label="Background" inline={true}>
                    <Tooltip content="Without a background, the pixels around the source give only the noise and the level that is shown." placement="top">
                        <HTMLSelect value={background} options={BACKGROUND_OPTIONS} onChange={ev => source.set({chosenBackground: ev.currentTarget.value as ApertureBackground})} data-testid="photometry-aperture-background" />
                    </Tooltip>
                </FormGroup>
                {background === "region" ? (
                    <FormGroup label="Background region" inline={true}>
                        <HTMLSelect value={backgroundRegion?.region.regionId ?? ""} onChange={ev => source.set({backgroundRegionId: Number(ev.currentTarget.value)})} data-testid="photometry-background-region">
                            {!backgroundRegion && (
                                <option value="" disabled={true}>
                                    {options.length ? "Choose a region" : "No other closed region"}
                                </option>
                            )}
                            {options.map(({regionId, nameString}) => (
                                <option key={regionId} value={regionId}>
                                    {nameString}
                                </option>
                            ))}
                        </HTMLSelect>
                    </FormGroup>
                ) : (
                    <FormGroup label="Ring" labelInfo="(× region)" inline={true}>
                        <div className="settings-form-range">
                            <SafeNumericInput value={inner} min={1} max={outer} stepSize={0.5} minorStepSize={0.1} onValueChange={value => setRing([value, outer])} aria-label="Inner size of the ring" data-testid="photometry-ring-inner" />
                            <span>to</span>
                            <SafeNumericInput
                                value={outer}
                                min={inner}
                                max={MAX_BACKGROUND_RADIUS}
                                stepSize={0.5}
                                minorStepSize={0.1}
                                onValueChange={value => setRing([inner, value])}
                                aria-label="Outer size of the ring"
                                data-testid="photometry-ring-outer"
                            />
                        </div>
                    </FormGroup>
                )}
                <FormGroup label="Statistic" inline={true}>
                    <Tooltip content="The median leaves out pixels that are more than 3 sigma away, such as stars. The mean has all pixels." placement="top">
                        <HTMLSelect
                            value={backgroundStatistic}
                            options={[
                                {value: CARTA.BackgroundStatistic.BACKGROUND_MEDIAN, label: "Median"},
                                {value: CARTA.BackgroundStatistic.BACKGROUND_MEAN, label: "Mean"}
                            ]}
                            onChange={ev => source.set({backgroundStatistic: Number(ev.currentTarget.value)})}
                            data-testid="photometry-background-statistic"
                        />
                    </Tooltip>
                </FormGroup>
                <FormGroup label="Leave out" inline={true}>
                    <NearbyRegionsComponent source={source} isDisabled={false} />
                </FormGroup>
                <FormGroup label="Gain" labelInfo="(e⁻ per unit)" inline={true}>
                    <Tooltip content="Electrons for one unit of the image. With it, the errors have the noise of the photons of the source." placement="top">
                        <OptionalNumberInputComponent value={source.gain} placeholder="None" isDisabled={false} label="Gain" testId="photometry-gain" parse={parseGain} onChange={gain => source.set({gain})} />
                    </Tooltip>
                </FormGroup>
                {gainHint && source.gain === undefined && (
                    <p className="settings-form-note" data-testid="photometry-gain-hint">
                        {gainHint}
                    </p>
                )}
            </>
        );
    }

    render() {
        const widgetStore = WidgetsStore.Instance.photometryWidgets.get(this.props.id);
        if (!widgetStore) {
            return null;
        }
        const {photometry, source} = widgetStore;
        const {sources} = photometry;
        const [innerRadius, outerRadius] = source.noiseRing;
        const setNoiseRing = (noiseRing: NoiseRing) => isNoiseRing(noiseRing, source.fitRadius) && source.set({noiseRing});
        const calibrationHint = (
            <>
                Added to the error from the noise, as if it were independent in each image.
                <br />
                Single images can have another one in the view Images.
            </>
        );
        return (
            <div className="photometry-settings settings-form-panel">
                <ScrollShadow>
                    <div className="settings-form">
                        {sources.length > 1 ? (
                            <FormGroup label="Source" inline={true}>
                                <HTMLSelect
                                    value={source.id}
                                    options={sources.map(({id, name}) => ({value: id, label: name}))}
                                    onChange={ev => photometry.selectSource({id: Number(ev.currentTarget.value)})}
                                    data-testid="photometry-chosen"
                                />
                            </FormGroup>
                        ) : (
                            <p className="settings-form-subject">
                                Settings of <PointShapeIcon shape={PointShape.Circle} color={getColorForTheme(source.color)} /> <b>{source.name}</b>
                            </p>
                        )}
                        {source.hasPositionChoice && (
                            <FormGroup label="Position" inline={true}>
                                <HTMLSelect
                                    value={source.isPositionFitted ? "automatic" : "center"}
                                    options={[
                                        {value: "automatic", label: "Automatic"},
                                        {value: "center", label: "Region center"}
                                    ]}
                                    onChange={ev => source.set({isPositionFitted: ev.currentTarget.value === "automatic"})}
                                    data-testid="photometry-position"
                                />
                            </FormGroup>
                        )}
                        {source.method === PhotometryMethod.Aperture && this.renderAperture(source)}
                        {source.method === PhotometryMethod.PointSource && (
                            <>
                                <FormGroup label="Fit radius" labelInfo="(beams)" inline={true}>
                                    <SafeNumericInput
                                        value={source.fitRadius}
                                        min={MIN_FIT_RADIUS}
                                        max={Math.min(MAX_FIT_RADIUS, innerRadius)}
                                        stepSize={0.5}
                                        minorStepSize={0.1}
                                        onValueChange={value => value >= MIN_FIT_RADIUS && value <= Math.min(MAX_FIT_RADIUS, innerRadius) && source.set({fitRadius: value})}
                                        data-testid="photometry-fit-radius"
                                    />
                                </FormGroup>
                                <FormGroup label="Noise ring" labelInfo="(beams)" inline={true}>
                                    <div className="settings-form-range">
                                        <SafeNumericInput
                                            value={innerRadius}
                                            min={source.fitRadius}
                                            max={outerRadius}
                                            stepSize={0.5}
                                            minorStepSize={0.1}
                                            onValueChange={value => setNoiseRing([value, outerRadius])}
                                            aria-label="Inner radius of the noise ring"
                                            data-testid="photometry-noise-inner"
                                        />
                                        <span>to</span>
                                        <SafeNumericInput
                                            value={outerRadius}
                                            min={innerRadius}
                                            max={MAX_NOISE_RADIUS}
                                            stepSize={0.5}
                                            minorStepSize={0.1}
                                            onValueChange={value => setNoiseRing([innerRadius, value])}
                                            aria-label="Outer radius of the noise ring"
                                            data-testid="photometry-noise-outer"
                                        />
                                    </div>
                                </FormGroup>
                                <FormGroup label="Nearby sources" inline={true}>
                                    <NearbyRegionsComponent source={source} isDisabled={false} />
                                </FormGroup>
                                <FormGroup label="Fit a background" inline={true}>
                                    <Switch checked={source.isBackgroundFitted} onChange={ev => source.set({isBackgroundFitted: ev.currentTarget.checked})} data-testid="photometry-background" />
                                </FormGroup>
                            </>
                        )}
                        {hasErrors(source.method) ? (
                            <>
                                <H6 className="settings-form-section">All sources</H6>
                                <FormGroup label="Calibration error" labelInfo="(%)" inline={true}>
                                    <Tooltip content={calibrationHint} placement="top">
                                        <OptionalNumberInputComponent
                                            value={photometry.calibrationPercent}
                                            placeholder="None"
                                            isDisabled={false}
                                            label="Calibration error"
                                            testId="photometry-calibration"
                                            parse={parsePercent}
                                            onChange={photometry.setCalibrationPercent}
                                        />
                                    </Tooltip>
                                </FormGroup>
                            </>
                        ) : (
                            <p className="settings-form-note">This method has no errors, so there is no S/N.</p>
                        )}
                    </div>
                </ScrollShadow>
            </div>
        );
    }
}
