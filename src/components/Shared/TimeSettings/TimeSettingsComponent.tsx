import * as React from "react";
import {FormGroup, HTMLSelect, Icon, InputGroup, Intent, MenuItem} from "@blueprintjs/core";
import {type ItemPredicate, type ItemRenderer, Suggest} from "@blueprintjs/select";
import {observer} from "mobx-react";
import type {DatedElement, TimeSeriesElement} from "stores";

import {IsoTimePrecision, RelativeTimeReference, RelativeTimeUnit, TimeScale, TimeZoneMode} from "enums";
import type {TimeDisplayStore} from "stores/Widgets";
import {convertMjdToUtc, convertMjdUtcToScale, formatMjdUtcAsIsoInScale, isValidIanaTimeZone, parseIsoInScaleToMjdUtc} from "utilities";

import {SafeNumericInput} from "../SafeNumericInput/SafeNumericInput";

import "./TimeSettingsComponent.scss";

const TIME_ZONE_OPTIONS = [
    {value: TimeZoneMode.UTC, label: "UTC"},
    {value: TimeZoneMode.LOCAL, label: "Browser local time"},
    {value: TimeZoneMode.IANA, label: "Custom IANA time zone"}
];

const TIME_SCALE_OPTIONS = Object.values(TimeScale).map(value => ({value, label: value}));

const BROWSER_IANA_TIME_ZONE: string = (() => {
    try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone || "Unavailable";
    } catch {
        return "Unavailable";
    }
})();

const IANA_TIME_ZONES = typeof Intl.supportedValuesOf === "function" ? Intl.supportedValuesOf("timeZone") : [];

const DEFAULT_CUSTOM_IANA_TIME_ZONE = IANA_TIME_ZONES.includes(BROWSER_IANA_TIME_ZONE) ? BROWSER_IANA_TIME_ZONE : "Asia/Taipei";

const FilterTimeZone: ItemPredicate<string> = (query, timeZone, _index, isExactMatch) => {
    const normalizedTimeZone = timeZone.toLowerCase();
    const normalizedQuery = query.toLowerCase();

    if (isExactMatch) {
        return normalizedTimeZone === normalizedQuery;
    }
    return normalizedTimeZone.includes(normalizedQuery);
};

const RenderTimeZoneOption: ItemRenderer<string> = (timeZone, {handleClick, handleFocus, modifiers}) => {
    if (!modifiers.matchesPredicate) {
        return null;
    }
    return <MenuItem key={timeZone} text={timeZone} active={modifiers.active} disabled={modifiers.disabled} onClick={handleClick} onFocus={handleFocus} />;
};

const RELATIVE_REFERENCE_OPTIONS = [
    {value: RelativeTimeReference.FIRST, label: "First observation"},
    {value: RelativeTimeReference.IMAGE, label: "Chosen time"},
    {value: RelativeTimeReference.CUSTOM, label: "Custom epoch"}
];

const RELATIVE_UNIT_OPTIONS = [
    {value: RelativeTimeUnit.AUTO, label: "Automatic"},
    {value: RelativeTimeUnit.SECOND, label: "Seconds"},
    {value: RelativeTimeUnit.MINUTE, label: "Minutes"},
    {value: RelativeTimeUnit.HOUR, label: "Hours"},
    {value: RelativeTimeUnit.DAY, label: "Days"},
    {value: RelativeTimeUnit.YEAR, label: "Years"}
];

const ISO_PRECISION_OPTIONS = [
    {value: IsoTimePrecision.AUTO, label: "Automatic"},
    {value: IsoTimePrecision.YEAR, label: "Years"},
    {value: IsoTimePrecision.MONTH, label: "Months"},
    {value: IsoTimePrecision.DAY, label: "Days"},
    {value: IsoTimePrecision.HOUR, label: "Hours"},
    {value: IsoTimePrecision.MINUTE, label: "Minutes"},
    {value: IsoTimePrecision.SECOND, label: "Seconds"},
    {value: IsoTimePrecision.MILLISECOND, label: "Milliseconds"},
    {value: IsoTimePrecision.MICROSECOND, label: "Microseconds"}
];

const NUMERIC_PRECISION_OPTIONS = [{value: "auto", label: "Automatic"}, ...Array.from({length: 10}, (_, value) => ({value: value.toString(), label: value.toString()}))];

interface TimeSettingsProps {
    store: TimeDisplayStore;
    /** Automatic times have nothing to choose. Dates have a time zone, and numbers a scale. Relative times have a reference and a unit too. */
    kind: "automatic" | "date" | "number" | "relative";
    /** The times that the user can choose as the reference */
    times: readonly TimeSeriesElement[];
    /** Whether different times are written in the same way */
    hasCollisions: boolean;
    collisionText?: string;
    precisionHint?: string;
    /** The start of the test IDs, such as "animator" */
    testId: string;
}

interface TimeSettingsState {
    relativeReferenceIsoDraft: string | null;
    relativeReferenceIsoInvalid: boolean;
}

/** The settings of times that the widgets with times share: the time zone, the scale, and what relative times are relative to */
@observer
export class TimeSettingsComponent extends React.Component<TimeSettingsProps, TimeSettingsState> {
    private activeIanaTimeZone: string | null = null;

    private get elements(): DatedElement[] {
        return this.props.times.filter((element): element is DatedElement => element.mjdUtc !== undefined);
    }

    state: TimeSettingsState = {
        relativeReferenceIsoDraft: null,
        relativeReferenceIsoInvalid: false
    };

    private handleActiveIanaTimeZoneChange = (timeZone: string | null) => {
        this.activeIanaTimeZone = timeZone;
    };

    private handleIanaTimeZoneKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.key === "Tab" && this.activeIanaTimeZone) {
            this.props.store.setIanaTimeZone(this.activeIanaTimeZone);
        }
    };

    private handleTimeZoneModeChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        const {store} = this.props;

        const timeZoneMode = event.currentTarget.value as TimeZoneMode;
        if (timeZoneMode === TimeZoneMode.IANA) {
            store.setIanaTimeZoneIfUnset(DEFAULT_CUSTOM_IANA_TIME_ZONE);
        }
        store.setTimeZoneMode(timeZoneMode);
    };

    private resetRelativeReferenceIso = () => {
        this.setState({relativeReferenceIsoDraft: null, relativeReferenceIsoInvalid: false});
    };

    private commitRelativeReferenceIso = () => {
        const draft = this.state.relativeReferenceIsoDraft;
        if (draft === null) {
            return;
        }

        const {store} = this.props;

        const mjdUtc = parseIsoInScaleToMjdUtc(draft, store.timeScale);
        if (isFinite(mjdUtc)) {
            store.setRelativeReferenceMjdUtc(mjdUtc);
            this.resetRelativeReferenceIso();
        } else {
            this.setState({relativeReferenceIsoInvalid: true});
        }
    };

    private handleRelativeReferenceIsoKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.key === "Enter") {
            event.preventDefault();
            this.commitRelativeReferenceIso();
        } else if (event.key === "Escape") {
            event.preventDefault();
            this.resetRelativeReferenceIso();
        }
    };

    private handleRelativeReferenceChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        this.resetRelativeReferenceIso();

        const {store} = this.props;

        const {elements} = this;
        const firstElement = elements[0];
        const reference = event.currentTarget.value as RelativeTimeReference;
        store.setRelativeTimeReference(reference);
        const shouldSetImageReference = reference === RelativeTimeReference.IMAGE && !elements.some(element => element.mjdUtc === store.relativeReferenceMjdUtc);
        const shouldSetCustomReference = reference === RelativeTimeReference.CUSTOM && store.relativeReferenceMjdUtc === null;
        if (firstElement && (shouldSetImageReference || shouldSetCustomReference)) {
            store.setRelativeReferenceMjdUtc(firstElement.mjdUtc);
        }
    };

    private handleReferenceImageChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        const element = this.elements[Number(event.currentTarget.value)];
        if (element) {
            this.props.store.setRelativeReferenceMjdUtc(element.mjdUtc);
        }
    };

    private handleReferenceMjdChange = (value: number) => {
        this.resetRelativeReferenceIso();
        const {store} = this.props;
        const mjdUtc = convertMjdToUtc(value, store.timeScale);
        if (isFinite(mjdUtc)) {
            store.setRelativeReferenceMjdUtc(mjdUtc);
        }
    };

    private handleTimeScaleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        this.resetRelativeReferenceIso();
        this.props.store.setTimeScale(event.currentTarget.value as TimeScale);
    };

    private renderZone() {
        const {store, testId} = this.props;
        const hasInvalidIanaTimeZone = store.timeZoneMode === TimeZoneMode.IANA && !isValidIanaTimeZone(store.ianaTimeZone);
        const ianaTimeZoneInputProps = {
            placeholder: `e.g. ${DEFAULT_CUSTOM_IANA_TIME_ZONE}`,
            intent: hasInvalidIanaTimeZone ? Intent.DANGER : Intent.NONE,
            onKeyDown: this.handleIanaTimeZoneKeyDown,
            "data-testid": `${testId}-iana-time-zone`
        };
        return (
            <React.Fragment>
                <FormGroup inline={true} label="Time zone">
                    <HTMLSelect options={TIME_ZONE_OPTIONS} value={store.timeZoneMode} onChange={this.handleTimeZoneModeChange} data-testid={`${testId}-time-zone`} />
                </FormGroup>
                {store.timeZoneMode === TimeZoneMode.LOCAL && (
                    <FormGroup inline={true} label="IANA zone">
                        <InputGroup value={BROWSER_IANA_TIME_ZONE} disabled={true} title="Detected from the browser" data-testid={`${testId}-browser-iana-time-zone`} />
                    </FormGroup>
                )}
                {store.timeZoneMode === TimeZoneMode.IANA && (
                    <FormGroup inline={true} label="IANA zone">
                        <Suggest
                            items={IANA_TIME_ZONES}
                            itemPredicate={FilterTimeZone}
                            itemRenderer={RenderTimeZoneOption}
                            inputValueRenderer={() => store.ianaTimeZone ?? ""}
                            query={store.ianaTimeZone ?? ""}
                            onQueryChange={store.setIanaTimeZone}
                            onItemSelect={store.setIanaTimeZone}
                            onActiveItemChange={this.handleActiveIanaTimeZoneChange}
                            noResults={<MenuItem disabled={true} text="No matching time zones" />}
                            inputProps={ianaTimeZoneInputProps}
                            popoverProps={{popoverClassName: "iana-time-zone-select", minimal: true}}
                        />
                    </FormGroup>
                )}
                {hasInvalidIanaTimeZone && (
                    <div className="time-label-warning">
                        <Icon icon="warning-sign" intent={Intent.WARNING} />
                        <span>Invalid IANA time zone; labels fall back to UTC.</span>
                    </div>
                )}
            </React.Fragment>
        );
    }

    private renderReference() {
        const {store, testId} = this.props;
        const {elements} = this;
        const selectedReferenceImageIndex = elements.findIndex(element => element.mjdUtc === store.relativeReferenceMjdUtc);
        const effectiveReferenceMjdUtc = store.relativeReferenceMjdUtc ?? elements[0]?.mjdUtc;
        const referenceIso = effectiveReferenceMjdUtc === undefined ? "" : formatMjdUtcAsIsoInScale(effectiveReferenceMjdUtc, store.timeScale, 6);
        const referenceMjd = effectiveReferenceMjdUtc === undefined ? undefined : convertMjdUtcToScale(effectiveReferenceMjdUtc, store.timeScale);
        const referenceImageOptions = elements.map((element, index) => {
            const scaledMjd = convertMjdUtcToScale(element.mjdUtc, store.timeScale);
            const scaledIso = formatMjdUtcAsIsoInScale(element.mjdUtc, store.timeScale, 6);
            return {value: index.toString(), label: `${element.frame.filename} — ${scaledIso} ${store.timeScale} — MJD ${scaledMjd.toFixed(6)} ${store.timeScale}`};
        });
        if (referenceImageOptions.length === 0) {
            referenceImageOptions.push({value: "", label: "No times"});
        }

        return (
            <React.Fragment>
                <FormGroup inline={true} label="Reference">
                    <HTMLSelect options={RELATIVE_REFERENCE_OPTIONS} value={store.relativeTimeReference} onChange={this.handleRelativeReferenceChange} data-testid={`${testId}-relative-reference`} />
                </FormGroup>
                {store.relativeTimeReference === RelativeTimeReference.IMAGE && (
                    <FormGroup inline={true} label="Reference time">
                        <HTMLSelect
                            className="reference-image-select"
                            options={referenceImageOptions}
                            value={elements.length > 0 ? Math.max(selectedReferenceImageIndex, 0).toString() : ""}
                            onChange={this.handleReferenceImageChange}
                            disabled={elements.length === 0}
                            data-testid={`${testId}-relative-reference-image`}
                        />
                    </FormGroup>
                )}
                {store.relativeTimeReference === RelativeTimeReference.CUSTOM && (
                    <React.Fragment>
                        <FormGroup
                            inline={true}
                            label="Reference ISO"
                            labelInfo={`(${store.timeScale})`}
                            intent={this.state.relativeReferenceIsoInvalid ? Intent.DANGER : Intent.NONE}
                            helperText={this.state.relativeReferenceIsoInvalid ? `Enter a ${store.timeScale} date-time such as 2026-07-20T12:30:00.000000` : undefined}
                        >
                            <InputGroup
                                value={this.state.relativeReferenceIsoDraft ?? referenceIso}
                                placeholder="YYYY-MM-DDTHH:mm:ss.ssssss"
                                intent={this.state.relativeReferenceIsoInvalid ? Intent.DANGER : Intent.NONE}
                                onChange={event => this.setState({relativeReferenceIsoDraft: event.currentTarget.value, relativeReferenceIsoInvalid: false})}
                                onBlur={this.commitRelativeReferenceIso}
                                onKeyDown={this.handleRelativeReferenceIsoKeyDown}
                                data-testid={`${testId}-relative-reference-iso`}
                            />
                        </FormGroup>
                        <FormGroup inline={true} label="Reference MJD" labelInfo={`(${store.timeScale})`}>
                            <SafeNumericInput fill={true} buttonPosition="none" value={referenceMjd} placeholder={`MJD in ${store.timeScale}`} onValueChange={this.handleReferenceMjdChange} data-testid={`${testId}-relative-reference-mjd`} />
                        </FormGroup>
                    </React.Fragment>
                )}
                <FormGroup inline={true} label="Relative unit">
                    <HTMLSelect options={RELATIVE_UNIT_OPTIONS} value={store.relativeTimeUnit} onChange={event => store.setRelativeTimeUnit(event.currentTarget.value as RelativeTimeUnit)} data-testid={`${testId}-relative-time-unit`} />
                </FormGroup>
            </React.Fragment>
        );
    }

    private handleNumericPrecisionChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        const {value} = event.currentTarget;
        this.props.store.setNumericTimePrecision(value === "auto" ? null : Number(value));
    };

    private renderPrecision() {
        const {store, kind, precisionHint, testId} = this.props;
        const tooltip = {title: precisionHint};
        if (kind === "automatic") {
            return (
                <FormGroup inline={true} label="Precision">
                    <InputGroup value="Automatic" disabled={true} data-testid={`${testId}-compact-precision`} />
                </FormGroup>
            );
        }
        return kind === "date" ? (
            <FormGroup inline={true} label="Precision">
                <HTMLSelect
                    {...tooltip}
                    options={ISO_PRECISION_OPTIONS}
                    value={store.isoTimePrecision}
                    onChange={event => store.setIsoTimePrecision(event.currentTarget.value as IsoTimePrecision)}
                    data-testid={`${testId}-iso-time-precision`}
                />
            </FormGroup>
        ) : (
            <FormGroup inline={true} label="Decimal places">
                <HTMLSelect {...tooltip} options={NUMERIC_PRECISION_OPTIONS} value={store.numericTimePrecision?.toString() ?? "auto"} onChange={this.handleNumericPrecisionChange} data-testid={`${testId}-numeric-time-precision`} />
            </FormGroup>
        );
    }

    private renderScale() {
        const {store, kind, testId} = this.props;
        if (kind === "automatic") {
            return (
                <FormGroup inline={true} label="Scale">
                    <InputGroup value="UTC" disabled={true} data-testid={`${testId}-compact-time-scale`} />
                </FormGroup>
            );
        }
        if (kind === "date") {
            return this.renderZone();
        }
        return (
            <React.Fragment>
                <FormGroup inline={true} label="Scale">
                    <HTMLSelect options={TIME_SCALE_OPTIONS} value={store.timeScale} onChange={this.handleTimeScaleChange} data-testid={`${testId}-time-scale`} />
                </FormGroup>
                {kind === "relative" && this.renderReference()}
            </React.Fragment>
        );
    }

    render() {
        const {hasCollisions, testId} = this.props;
        return (
            <React.Fragment>
                <section data-testid={`${testId}-time-scale-section`}>{this.renderScale()}</section>
                <section data-testid={`${testId}-precision-section`}>
                    {this.renderPrecision()}
                    {hasCollisions && (
                        <div className="time-label-warning">
                            <Icon icon="warning-sign" intent={Intent.WARNING} />
                            <span>{this.props.collisionText ?? "Some observations share a tick label. Increase the precision."}</span>
                        </div>
                    )}
                </section>
            </React.Fragment>
        );
    }
}
