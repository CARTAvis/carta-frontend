> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: ScatterPlotComponentProps

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:22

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

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:54

***

### comments?

```ts
comments?: string[];
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:28

***

### cursorNearestPoint?

```ts
cursorNearestPoint?: object;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:69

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

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:27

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

### darkMode?

```ts
darkMode?: boolean;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:38

***

### data?

```ts
data?: object[];
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:25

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

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:63

***

### dataStat?

```ts
dataStat?: object;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:26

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

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:45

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

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:51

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

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:46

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

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:47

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

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:49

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

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:48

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

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:50

#### Returns

`void`

***

### height?

```ts
height?: number;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:24

***

### imageName?

```ts
imageName?: string;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:39

***

### indicatorInteractionChannel?

```ts
indicatorInteractionChannel?: object;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:67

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

### isGroupSubPlot?

```ts
isGroupSubPlot?: boolean;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:64

***

### lineColor?

```ts
lineColor?: string;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:36

***

### logY?

```ts
logY?: boolean;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:35

***

### mouseEntered?

```ts
mouseEntered?: (value) => void;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:52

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

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:71

***

### opacity?

```ts
opacity?: number;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:37

***

### plotName?

```ts
plotName?: string;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:40

***

### plotType?

```ts
plotType?: PlotType;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:62

***

### pointRadius?

```ts
pointRadius?: number;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:66

***

### scrollZoom?

```ts
scrollZoom?: boolean;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:53

***

### showLegend?

```ts
showLegend?: boolean;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:60

***

### showTopAxis?

```ts
showTopAxis?: boolean;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:43

***

### showXAxisLabel?

```ts
showXAxisLabel?: boolean;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:56

***

### showXAxisTicks?

```ts
showXAxisTicks?: boolean;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:55

***

### showZeroLine?

```ts
showZeroLine?: boolean;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:59

***

### tickTypeX?

```ts
tickTypeX?: TickType;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:41

***

### tickTypeY?

```ts
tickTypeY?: TickType;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:42

***

### topAxisTickFormatter?

```ts
topAxisTickFormatter?: (value, index, values) => string | number;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:44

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

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:70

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

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:23

***

### xLabel?

```ts
xLabel?: string;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:33

***

### xMax?

```ts
xMax?: number;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:30

***

### xMin?

```ts
xMin?: number;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:29

***

### xTickMarkLength?

```ts
xTickMarkLength?: number;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:61

***

### xZeroLineColor?

```ts
xZeroLineColor?: string;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:57

***

### yLabel?

```ts
yLabel?: string;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:34

***

### yMax?

```ts
yMax?: number;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:32

***

### yMin?

```ts
yMin?: number;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:31

***

### yZeroLineColor?

```ts
yZeroLineColor?: string;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:58

***

### zeroLineWidth?

```ts
zeroLineWidth?: number;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:68

***

### zIndex?

```ts
zIndex?: boolean;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:65
