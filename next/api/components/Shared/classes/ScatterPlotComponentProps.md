> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: ScatterPlotComponentProps

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:20](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L20)

## Constructors

### Constructor

```ts
new ScatterPlotComponentProps(): ScatterPlotComponentProps;
```

#### Returns

`ScatterPlotComponentProps`

## Properties

### colorRangeEnd?

```ts
colorRangeEnd?: number;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:54](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L54)

***

### comments?

```ts
comments?: string[];
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:26](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L26)

***

### cursorHitRadius?

```ts
cursorHitRadius?: number;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:72](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L72)

***

### cursorIndicatorStyle?

```ts
cursorIndicatorStyle?: "ring" | "crosshair";
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:71](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L71)

***

### cursorNearestPoint?

```ts
cursorNearestPoint?: object;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:69](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L69)

#### x

```ts
x: number;
```

#### y

```ts
y: number;
```

***

### cursorNearestPointAt?

```ts
cursorNearestPointAt?: (x, y) => 
  | {
  x: number;
  y: number;
}
  | undefined;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:70](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L70)

#### Parameters

##### x

`number`

##### y

`number`

#### Returns

\| \{
`x`: `number`;
`y`: `number`;
}
\| `undefined`

***

### cursorXY?

```ts
cursorXY?: object;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:25](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L25)

#### image

```ts
image: Point3D;
```

#### profiler

```ts
profiler: Point3D;
```

#### unit

```ts
unit: string;
```

***

### customExportData?

```ts
customExportData?: () => void;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:83](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L83)

#### Returns

`void`

***

### customExportImage?

```ts
customExportImage?: () => void;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:82](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L82)

#### Returns

`void`

***

### data?

```ts
data?: object[];
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:23](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L23)

#### x

```ts
x: number;
```

#### y

```ts
y: number;
```

#### z?

```ts
z?: number;
```

***

### dataBackgroundColor?

```ts
dataBackgroundColor?: string[];
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:63](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L63)

***

### dataStat?

```ts
dataStat?: object;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:24](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L24)

#### mean

```ts
mean: number;
```

#### rms

```ts
rms: number;
```

***

### dragAction?

```ts
dragAction?: false | DragMode;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:76](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L76)

***

### exportRightPadding?

```ts
exportRightPadding?: number;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:84](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L84)

***

### exportTitle?

```ts
exportTitle?: string;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:39](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L39)

***

### extraPluginOptions?

```ts
extraPluginOptions?: any;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:81](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L81)

***

### graphClicked?

```ts
graphClicked?: (x, y, data) => void;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:44](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L44)

#### Parameters

##### x

`number`

##### y

`number`

##### data

`object`\[]

#### Returns

`void`

***

### graphCursorMoved?

```ts
graphCursorMoved?: (x, y) => void;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:51](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L51)

#### Parameters

##### x

`number`

##### y

`number`

#### Returns

`void`

***

### graphRightClicked?

```ts
graphRightClicked?: (x) => void;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:45](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L45)

#### Parameters

##### x

`number`

#### Returns

`void`

***

### graphSelectionReset?

```ts
graphSelectionReset?: () => void;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:50](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L50)

#### Returns

`void`

***

### graphZoomedX?

```ts
graphZoomedX?: (xMin, xMax) => void;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:46](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L46)

#### Parameters

##### xMin

`number`

##### xMax

`number`

#### Returns

`void`

***

### graphZoomedXY?

```ts
graphZoomedXY?: (xMin, xMax, yMin, yMax) => void;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:48](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L48)

#### Parameters

##### xMin

`number`

##### xMax

`number`

##### yMin

`number`

##### yMax

`number`

#### Returns

`void`

***

### graphZoomedY?

```ts
graphZoomedY?: (yMin, yMax) => void;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:47](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L47)

#### Parameters

##### yMin

`number`

##### yMax

`number`

#### Returns

`void`

***

### graphZoomReset?

```ts
graphZoomReset?: () => void;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:49](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L49)

#### Returns

`void`

***

### height?

```ts
height?: number;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:22](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L22)

***

### imageName?

```ts
imageName?: string;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:37](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L37)

***

### indicatorInteractionChannel?

```ts
indicatorInteractionChannel?: object;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:67](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L67)

#### currentChannel

```ts
currentChannel: Point3D;
```

#### hoveredChannel

```ts
hoveredChannel: Point3D;
```

#### start

```ts
start: boolean;
```

***

### isDarkMode?

```ts
isDarkMode?: boolean;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:36](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L36)

***

### isGroupSubPlot?

```ts
isGroupSubPlot?: boolean;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:64](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L64)

***

### isLogY?

```ts
isLogY?: boolean;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:33](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L33)

***

### isZIndex?

```ts
isZIndex?: boolean;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:65](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L65)

***

### lineColor?

```ts
lineColor?: string;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:34](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L34)

***

### mouseEntered?

```ts
mouseEntered?: (value) => void;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:52](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L52)

#### Parameters

##### value

`boolean`

#### Returns

`void`

***

### multiPlotPropsMap?

```ts
multiPlotPropsMap?: Map<string, MultiPlotProps>;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:74](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L74)

***

### onBoxSelected?

```ts
onBoxSelected?: (xMin, xMax, yMin, yMax) => void;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:77](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L77)

#### Parameters

##### xMin

`number`

##### xMax

`number`

##### yMin

`number`

##### yMax

`number`

#### Returns

`void`

***

### onLassoSelected?

```ts
onLassoSelected?: (polygonGraphCoords) => void;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:78](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L78)

#### Parameters

##### polygonGraphCoords

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[]

#### Returns

`void`

***

### opacity?

```ts
opacity?: number;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:35](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L35)

***

### plotName?

```ts
plotName?: string;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:38](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L38)

***

### plotType?

```ts
plotType?: PlotType;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:62](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L62)

***

### pointRadius?

```ts
pointRadius?: number;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:66](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L66)

***

### renderOverlay?

```ts
renderOverlay?: (width, height, chartArea) => ReactNode;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:79](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L79)

#### Parameters

##### width

`number`

##### height

`number`

##### chartArea

`any`

#### Returns

`ReactNode`

***

### shouldAlignChartAreaRight?

```ts
shouldAlignChartAreaRight?: boolean;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:75](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L75)

***

### shouldScrollZoom?

```ts
shouldScrollZoom?: boolean;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:53](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L53)

***

### shouldShowLegend?

```ts
shouldShowLegend?: boolean;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:60](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L60)

***

### shouldShowTopAxis?

```ts
shouldShowTopAxis?: boolean;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:42](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L42)

***

### shouldShowXAxisLabel?

```ts
shouldShowXAxisLabel?: boolean;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:56](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L56)

***

### shouldShowXAxisTicks?

```ts
shouldShowXAxisTicks?: boolean;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:55](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L55)

***

### shouldShowZeroLine?

```ts
shouldShowZeroLine?: boolean;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:59](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L59)

***

### tickTypeX?

```ts
tickTypeX?: TickType;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:40](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L40)

***

### tickTypeY?

```ts
tickTypeY?: TickType;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:41](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L41)

***

### toolbarChildren?

```ts
toolbarChildren?: any;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:80](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L80)

***

### topAxisTickFormatter?

```ts
topAxisTickFormatter?: (value, index, values) => string | number;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:43](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L43)

#### Parameters

##### value

`number`

##### index

`number`

##### values

`Tick`\[]

#### Returns

`string` | `number`

***

### updateChartArea?

```ts
updateChartArea?: (chartArea) => void;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:73](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L73)

#### Parameters

##### chartArea

`ChartArea`

#### Returns

`void`

***

### width?

```ts
width?: number;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:21](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L21)

***

### xLabel?

```ts
xLabel?: string;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:31](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L31)

***

### xMax?

```ts
xMax?: number;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:28](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L28)

***

### xMin?

```ts
xMin?: number;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:27](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L27)

***

### xTickMarkLength?

```ts
xTickMarkLength?: number;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:61](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L61)

***

### xZeroLineColor?

```ts
xZeroLineColor?: string;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:57](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L57)

***

### yLabel?

```ts
yLabel?: string;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:32](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L32)

***

### yMax?

```ts
yMax?: number;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:30](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L30)

***

### yMin?

```ts
yMin?: number;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:29](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L29)

***

### yZeroLineColor?

```ts
yZeroLineColor?: string;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:58](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L58)

***

### zeroLineWidth?

```ts
zeroLineWidth?: number;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:68](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L68)
