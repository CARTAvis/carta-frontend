import * as React from "react";
import {NonIdealState} from "@blueprintjs/core";
import {CARTA} from "carta-protobuf";
import {action, makeObservable, observable} from "mobx";
import {observer} from "mobx-react";

import {ResizeDetector, SimpleTableComponent} from "components/Shared";
import {HelpType, ImageType} from "enums";
import {AppStore, type DefaultWidgetConfig, type WidgetProps} from "stores";
import {type FrameStore} from "stores/Frame";
import {formatNumber, getNumberFormat, toFixed} from "utilities";

import "./CursorInfoComponent.scss";

@observer
export class CursorInfoComponent extends React.Component<WidgetProps> {
    public static get WidgetConfig(): DefaultWidgetConfig {
        return {
            id: "cursor-info",
            type: "cursor-info",
            minWidth: 350,
            minHeight: 180,
            defaultWidth: 650,
            defaultHeight: 180,
            title: "Cursor Info",
            isCloseable: true,
            helpType: HelpType.CURSOR_INFO
        };
    }

    private columnWidths: number[] = [90, 95, 50, 95, 95, 128, 70, 95];

    @observable width: number = 0;
    @observable height: number = 0;

    constructor(props: any) {
        super(props);
        makeObservable(this);
    }

    @action private onResize = (width: number, height: number) => {
        this.width = width;
        this.height = height;
    };

    private onColumnWidthChanged = (index: number, size: number) => {
        if (!Number.isInteger(index) || index < 0 || index >= this.columnWidths.length || size <= 0) {
            return;
        }
        this.columnWidths[index] = size;
    };

    private genValueContent = (frame: FrameStore): React.ReactNode => {
        if (!frame?.cursorInfo?.isInsideImage || frame?.cursorValue === undefined) {
            return "-";
        }

        let valueString = frame.requiredUnit === "%" ? toFixed(frame.cursorValue.value, 1) : `${frame.cursorValue.value >= 0 ? " " : ""}${formatNumber(frame.cursorValue.value, frame.pixelValueDecimals(frame.cursorValue.value) + 1)}`;
        if (isNaN(frame.cursorValue.value)) {
            valueString = "NaN";
        }
        if (!frame.isCursorValueCurrent) {
            valueString += "*";
        }
        return frame.requiredUnit === undefined || !frame.requiredUnit.length ? (
            valueString
        ) : (
            <React.Fragment>
                {valueString}
                <br />
                {frame.shownUnit}
            </React.Fragment>
        );
    };

    private genWorldCoordContent = (frame: FrameStore): React.ReactNode => {
        const infoWCS = frame?.cursorInfo?.infoWCS;
        if (!infoWCS) {
            return "-";
        }

        return (
            <React.Fragment>
                {infoWCS.x}
                <br />
                {infoWCS.y}
            </React.Fragment>
        );
    };

    private genImageCoordContent = (frame: FrameStore): React.ReactNode => {
        const x = frame?.cursorInfo?.posImageSpace?.x;
        const y = frame?.cursorInfo?.posImageSpace?.y;
        if (x === undefined || y === undefined || !isFinite(x) || !isFinite(y) || (x === -Number.MAX_VALUE && y === -Number.MAX_VALUE)) {
            return "-";
        }

        const decimals = Math.max(3, getNumberFormat().extraCoordinateDigits);
        return (
            <React.Fragment>
                {toFixed(x, decimals)}
                <br />
                {toFixed(y, decimals)}
            </React.Fragment>
        );
    };

    private genZCoordContent = (frame: FrameStore): React.ReactNode => {
        if (frame?.spectralInfo?.spectralString) {
            const zCoordString: React.ReactNode[] = [];
            zCoordString.push(frame.spectralInfo.spectralString.replace(/\w+\s\(/, "")?.replace(/\):\s/, "\u000A"));
            if (frame.spectralInfo.freqString) {
                zCoordString.push(<br key={0} />);
                zCoordString.push(frame.spectralInfo.freqString.replace(/\w+:\s/, "\u000A"));
            }
            if (frame.spectralInfo.velocityString) {
                zCoordString.push(<br key={1} />);
                zCoordString.push(frame.spectralInfo.velocityString.replace(/\w+:\s/, "\u000A"));
            }
            return <React.Fragment>{zCoordString}</React.Fragment>;
        } else {
            return "NaN";
        }
    };

    render() {
        const appStore = AppStore.Instance;
        const imageNum = appStore.imageViewConfigStore.imageNum;
        const frame = appStore.hoveredFrame ?? appStore.activeFrame;

        if (imageNum <= 0 || !frame) {
            return (
                <div className="region-list-widget">
                    <NonIdealState icon={"folder-open"} title={"No file loaded"} description={"Load a file using the menu"} />
                </div>
            );
        }

        const columnNames = ["Image", "Value", "WCS", "XY (World)", "XY (Image)", "Z", "Channel", "Polarization"];
        const dataType = CARTA.ColumnType.String;
        const columnHeaders = columnNames.map((name, index) => new CARTA.CatalogHeader({name: name, dataType, columnIndex: index}));

        const imageNames = appStore.imageViewConfigStore.imageNames;
        const values = Array(imageNum).fill("-");
        const systems = Array(imageNum).fill("-");
        const worldCoords = Array(imageNum).fill("-");
        const imageCoords = Array(imageNum).fill("-");
        const zCoords = Array(imageNum).fill("-");
        const channels = Array(imageNum).fill("-");
        const stokes = Array(imageNum).fill("-");

        const showFrames = frame.spatialReference ? [frame.spatialReference, ...frame.spatialReference.secondarySpatialImages] : [frame, ...frame.secondarySpatialImages];
        const showFileIds = showFrames.map(frame => frame?.frameInfo?.fileId).filter(id => id !== undefined);
        appStore.frames.forEach(frame => {
            const index = appStore.imageViewConfigStore.getImageListIndex(ImageType.FRAME, frame.id);

            if (showFileIds.includes(frame.frameInfo.fileId)) {
                values[index] = this.genValueContent(frame);
                const isWithoutWcs = frame.isNormalImage && !frame.isValidWcs;
                systems[index] = (isWithoutWcs ? undefined : appStore.overlaySettings.global.explicitSystem) ?? "-";
                worldCoords[index] = this.genWorldCoordContent(frame);
                imageCoords[index] = this.genImageCoordContent(frame);
            }

            zCoords[index] = this.genZCoordContent(frame);
            channels[index] = frame.requiredChannel;
            stokes[index] = frame.requiredPolarizationInfo;
        });

        const columnsData = new Map<number, any>([
            [0, {dataType, data: imageNames}],
            [1, {dataType, data: values}],
            [2, {dataType, data: systems}],
            [3, {dataType, data: worldCoords}],
            [4, {dataType, data: imageCoords}],
            [5, {dataType, data: zCoords}],
            [6, {dataType, data: channels}],
            [7, {dataType, data: stokes}]
        ]);

        return (
            <ResizeDetector onResize={this.onResize}>
                <div className="cursor-info-widget">
                    {this.width > 0 && ( // prevent row index header not rendering
                        <SimpleTableComponent
                            dataset={columnsData}
                            columnHeaders={columnHeaders}
                            numVisibleRows={imageNum}
                            columnWidths={this.columnWidths}
                            onColumnWidthChanged={this.onColumnWidthChanged}
                            areGhostCellsEnabled={false}
                            defaultRowHeight={40}
                            isIndexZero={true}
                            boldIndex={[appStore.activeImageIndex]}
                            tooltipIndex={0}
                            cellRendererDependencies={[imageNames, values, systems, worldCoords, imageCoords, zCoords, channels, stokes]}
                        />
                    )}
                </div>
            </ResizeDetector>
        );
    }
}
