> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: ScatterPlotComponentProps

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:20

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

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:52

***

### comments?

```ts
comments?: string[];
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:26

***

### cursorNearestPoint?

```ts
cursorNearestPoint?: object;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:67

#### x

```ts
x: number;
```

#### y

```ts
y: number;
```

***

### cursorXY?

```ts
cursorXY?: object;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:25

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

### data?

```ts
data?: object[];
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:23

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

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:61

***

### dataStat?

```ts
dataStat?: object;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:24

#### mean

```ts
mean: number;
```

#### rms

```ts
rms: number;
```

***

### graphClicked?

```ts
graphClicked?: (x, y, data) => void;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:43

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

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:49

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

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:44

#### Parameters

##### x

`number`

#### Returns

`void`

***

### graphZoomedX?

```ts
graphZoomedX?: (xMin, xMax) => void;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:45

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

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:47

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

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:46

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

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:48

#### Returns

`void`

***

### height?

```ts
height?: number;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:22

***

### imageName?

```ts
imageName?: string;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:37

***

### indicatorInteractionChannel?

```ts
indicatorInteractionChannel?: object;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:65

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

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:36

***

### isGroupSubPlot?

```ts
isGroupSubPlot?: boolean;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:62

***

### isLogY?

```ts
isLogY?: boolean;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:33

***

### isZIndex?

```ts
isZIndex?: boolean;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:63

***

### lineColor?

```ts
lineColor?: string;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:34

***

### mouseEntered?

```ts
mouseEntered?: (value) => void;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:50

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

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:69

***

### opacity?

```ts
opacity?: number;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:35

***

### plotName?

```ts
plotName?: string;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:38

***

### plotType?

```ts
plotType?: PlotType;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:60

***

### pointRadius?

```ts
pointRadius?: number;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:64

***

### shouldScrollZoom?

```ts
shouldScrollZoom?: boolean;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:51

***

### shouldShowLegend?

```ts
shouldShowLegend?: boolean;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:58

***

### shouldShowTopAxis?

```ts
shouldShowTopAxis?: boolean;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:41

***

### shouldShowXAxisLabel?

```ts
shouldShowXAxisLabel?: boolean;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:54

***

### shouldShowXAxisTicks?

```ts
shouldShowXAxisTicks?: boolean;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:53

***

### shouldShowZeroLine?

```ts
shouldShowZeroLine?: boolean;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:57

***

### tickTypeX?

```ts
tickTypeX?: TickType;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:39

***

### tickTypeY?

```ts
tickTypeY?: TickType;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:40

***

### topAxisTickFormatter?

```ts
topAxisTickFormatter?: (value, index, values) => string | number;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:42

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

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:68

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

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:21

***

### xLabel?

```ts
xLabel?: string;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:31

***

### xMax?

```ts
xMax?: number;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:28

***

### xMin?

```ts
xMin?: number;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:27

***

### xTickMarkLength?

```ts
xTickMarkLength?: number;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:59

***

### xZeroLineColor?

```ts
xZeroLineColor?: string;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:55

***

### yLabel?

```ts
yLabel?: string;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:32

***

### yMax?

```ts
yMax?: number;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:30

***

### yMin?

```ts
yMin?: number;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:29

***

### yZeroLineColor?

```ts
yZeroLineColor?: string;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:56

***

### zeroLineWidth?

```ts
zeroLineWidth?: number;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:66
