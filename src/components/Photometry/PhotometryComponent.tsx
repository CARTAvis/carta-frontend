import * as React from "react";
import {Button, ButtonGroup, FormGroup, HTMLSelect, NonIdealState, ProgressBar, Tooltip} from "@blueprintjs/core";
import {observer} from "mobx-react";

import {ScrollingRow} from "components/Shared/ScrollingRow/ScrollingRow";
import {HelpType, RegionId} from "enums";
import {AppStore, type DefaultWidgetConfig, PhotometryStore, type WidgetProps} from "stores";
import {AUTOMATIC_METHOD, isMeasurable, METHOD_LABELS, noteOf, PhotometryMethod, REGION_STATISTICS} from "stores/Photometry/measurement";
import type {SourceSettings} from "stores/Photometry/PhotometrySource";
import {MAX_SOURCES} from "stores/Photometry/PhotometryStore";
import {type PhotometryView, PhotometryWidgetStore} from "stores/Widgets";
import {exportTsvFile} from "utilities";

import {MeasurementDetailsComponent, MeasurementWarningsComponent} from "./MeasurementDetailsComponent";
import {PhotometryImagesComponent} from "./PhotometryImagesComponent";
import {PhotometrySourcesComponent} from "./PhotometrySourcesComponent";

import "./PhotometryComponent.scss";

const VIEWS: readonly {view: PhotometryView; text: string; hint: string}[] = [
    {view: "sources", text: "Sources", hint: "All sources in the image on the screen"},
    {view: "images", text: "Images", hint: "The chosen source in all images"}
];

/** Measures the brightness of sources in regions, in one image or in a time series */
@observer
export class PhotometryComponent extends React.Component<WidgetProps> {
    public static get WidgetConfig(): DefaultWidgetConfig {
        return {
            id: "photometry",
            type: "photometry",
            minWidth: 400,
            minHeight: 200,
            defaultWidth: 840,
            defaultHeight: 300,
            title: "Photometry",
            isCloseable: true,
            helpType: HelpType.PHOTOMETRY
        };
    }

    private readonly widgetStore: PhotometryWidgetStore;
    private stopMeasuring: (() => void) | undefined;

    constructor(props: WidgetProps) {
        super(props);
        const {widgetsStore} = AppStore.Instance;
        let id = props.id;
        if (!props.docked && id === PhotometryComponent.WidgetConfig.type) {
            const newId = widgetsStore.addWidget(PhotometryComponent.WidgetConfig.type);
            if (newId) {
                widgetsStore.changeWidgetId(props.id, newId);
                id = newId;
            }
        }
        const known = widgetsStore.photometryWidgets.get(id);
        this.widgetStore = known ?? new PhotometryWidgetStore();
        if (!known) {
            widgetsStore.photometryWidgets.set(id, this.widgetStore);
        }
    }

    componentDidMount() {
        this.stopMeasuring = PhotometryStore.Instance.keepMeasured();
    }

    componentWillUnmount() {
        this.stopMeasuring?.();
    }

    private exportData = () => exportTsvFile(AppStore.Instance.activeFrame?.filename ?? "images", "photometry", this.widgetStore.table);

    private renderToolbar() {
        const {source, photometry, view, setView} = this.widgetStore;
        const {sources, addSource, removeSource} = photometry;
        const regions = AppStore.Instance.activeFrame?.regionSet?.regions.filter(isMeasurable) ?? [];
        // The region can be one of an image that is not active now.
        const regionOptions = source.region && source.regionId !== RegionId.ACTIVE && !regions.includes(source.region.region) ? [...regions, source.region.region] : regions;
        const isFull = sources.length >= MAX_SOURCES;
        return (
            <ScrollingRow className="photometry-toolbar" isDraggable={true}>
                <FormGroup label="Region" inline={true}>
                    <HTMLSelect value={source.regionId} onChange={ev => source.set({regionId: parseInt(ev.currentTarget.value)})} data-testid="photometry-region">
                        <option value={RegionId.ACTIVE}>Active</option>
                        {regionOptions.map(({regionId, nameString}) => (
                            <option key={regionId} value={regionId}>
                                {nameString}
                            </option>
                        ))}
                    </HTMLSelect>
                </FormGroup>
                <FormGroup label="Method" inline={true}>
                    <HTMLSelect
                        value={source.chosenMethod === PhotometryMethod.Statistics ? source.statistic : source.chosenMethod}
                        onChange={ev => {
                            const {value} = ev.currentTarget;
                            const isStatistic = REGION_STATISTICS.some(statistic => `${statistic.value}` === value);
                            source.set(isStatistic ? {chosenMethod: PhotometryMethod.Statistics, statistic: parseInt(value)} : {chosenMethod: value as SourceSettings["chosenMethod"]});
                        }}
                        data-testid="photometry-method"
                    >
                        <option value={AUTOMATIC_METHOD}>Automatic ({METHOD_LABELS[source.automaticMethod].toLowerCase()})</option>
                        <option value={PhotometryMethod.PointSource}>{METHOD_LABELS[PhotometryMethod.PointSource]}</option>
                        <option value={PhotometryMethod.Aperture}>{METHOD_LABELS[PhotometryMethod.Aperture]}</option>
                        <optgroup label="Pixels of the region">
                            {REGION_STATISTICS.map(({value, label}) => (
                                <option key={value} value={value}>
                                    {label}
                                </option>
                            ))}
                        </optgroup>
                    </HTMLSelect>
                </FormGroup>
                {source.polarizationOptions && (
                    <FormGroup label="Polarization" inline={true}>
                        <HTMLSelect
                            value={source.coordinate}
                            onChange={ev => source.set({coordinate: ev.currentTarget.value})}
                            options={[{value: "z", label: "Current"}, ...source.polarizationOptions]}
                            data-testid="photometry-polarization"
                        />
                    </FormGroup>
                )}
                <Tooltip content={isFull ? `There can be ${MAX_SOURCES} sources` : "Add a source"}>
                    <Button icon="plus" variant="minimal" aria-label="Add a source" onClick={() => addSource(source.settings)} disabled={isFull} data-testid="photometry-add" />
                </Tooltip>
                <Tooltip content={sources.length > 1 ? "Remove the chosen source, also from the light curves" : "The last source stays"}>
                    <Button icon="minus" variant="minimal" aria-label="Remove the chosen source" onClick={() => removeSource(source)} disabled={sources.length === 1} data-testid="photometry-remove" />
                </Tooltip>
                <div className="photometry-toolbar-end">
                    {view === "images" && (
                        <Tooltip content="Export the table of the chosen source">
                            <Button icon="th" variant="minimal" aria-label="Export the table of the chosen source" onClick={this.exportData} disabled={!source.samples.length} data-testid="photometry-export" />
                        </Tooltip>
                    )}
                    <ButtonGroup>
                        {VIEWS.map(({view: shown, text, hint}) => (
                            <Button key={shown} size="small" text={text} title={hint} active={view === shown} onClick={() => setView(shown)} data-testid={`photometry-view-${shown}`} />
                        ))}
                    </ButtonGroup>
                </div>
            </ScrollingRow>
        );
    }

    private renderTable() {
        const {widgetStore} = this;
        const {view, source} = widgetStore;
        if (view === "sources") {
            return <PhotometrySourcesComponent widgetStore={widgetStore} />;
        }
        return source.samples.length ? <PhotometryImagesComponent widgetStore={widgetStore} /> : <NonIdealState icon="selection" title="No image" description={source.error} />;
    }

    /** What the line below the table tells of the chosen source */
    private get statusText(): string {
        const {widgetStore} = this;
        const {source, view} = widgetStore;
        if (source.error) {
            return source.error;
        }
        if (view === "images") {
            return `${source.regionName} · ${widgetStore.countText}`;
        }
        const sample = widgetStore.currentSampleOf(source);
        return sample ? [source.regionName, widgetStore.timeTextOf(sample.element), noteOf(sample) ?? sample.element.frame.filename].filter(part => part).join(" · ") : "";
    }

    render() {
        const {source, photometry, details, warnings} = this.widgetStore;
        const {progress} = source;
        const name = photometry.sources.length > 1 ? source.name : "";
        return (
            <div className="photometry-widget">
                {this.renderToolbar()}
                <div className="photometry-progress">{progress !== undefined && <ProgressBar value={progress} intent="primary" />}</div>
                <div className="photometry-content">{this.renderTable()}</div>
                <div className="photometry-status">
                    <MeasurementWarningsComponent warnings={warnings} name={name} testId="photometry" />
                    <span className="photometry-status-text" title={this.statusText} data-testid="photometry-status">
                        {this.statusText}
                    </span>
                    <MeasurementDetailsComponent details={details} warnings={warnings} name={name} testId="photometry" />
                </div>
            </div>
        );
    }
}
