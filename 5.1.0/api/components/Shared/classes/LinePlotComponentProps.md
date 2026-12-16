> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: LinePlotComponentProps

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:72

## Constructors

### Constructor

```ts
new LinePlotComponentProps(): LinePlotComponentProps;
```

#### Returns

`LinePlotComponentProps`

## Properties

### borderWidth?

```ts
borderWidth?: number;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:117

***

### comments?

```ts
comments?: string[];
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:76

***

### darkMode?

```ts
darkMode?: boolean;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:86

***

### data?

```ts
data?: Point2D[];
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:75

***

### fullResolutionData?

```ts
fullResolutionData?: Point2D[];
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:127

***

### graphClicked?

```ts
graphClicked?: (x) => void;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:94

#### Parameters

##### x

`number`

#### Returns

`void`

***

### graphCursorMoved?

```ts
graphCursorMoved?: (x) => void;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:100

#### Parameters

##### x

`number`

#### Returns

`void`

***

### graphRightClicked?

```ts
graphRightClicked?: (x) => void;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:95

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

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:96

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

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:98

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

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:97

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

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:99

#### Returns

`void`

***

### height?

```ts
height?: number;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:74

***

### imageName?

```ts
imageName?: string;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:87

***

### insideBoxes?

```ts
insideBoxes?: LinePlotInsideBoxMarker[];
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:123

***

### insideTexts?

```ts
insideTexts?: LinePlotInsideTextMarker[];
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:124

***

### isGroupSubPlot?

```ts
isGroupSubPlot?: boolean;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:110

***

### isSelectingInsideBox?

```ts
isSelectingInsideBox?: boolean;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:120

***

### lineColor?

```ts
lineColor?: string;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:84

***

### logY?

```ts
logY?: boolean;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:83

***

### markers?

```ts
markers?: LineMarker[];
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:91

***

### mouseEntered?

```ts
mouseEntered?: (value) => void;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:114

#### Parameters

##### value

`boolean`

#### Returns

`void`

***

### multiColorMultiLinesColors?

```ts
multiColorMultiLinesColors?: Map<string, string[]>;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:116

***

### multiColorSingleLineColors?

```ts
multiColorSingleLineColors?: string[];
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:115

***

### multiPlotPropsMap?

```ts
multiPlotPropsMap?: Map<string, MultiPlotProps>;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:126

***

### opacity?

```ts
opacity?: number;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:85

***

### order?

```ts
order?: number;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:125

***

### plotName?

```ts
plotName?: string;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:88

***

### plotType?

```ts
plotType?: PlotType;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:109

***

### pointRadius?

```ts
pointRadius?: number;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:112

***

### scrollZoom?

```ts
scrollZoom?: boolean;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:101

***

### selectingMode?

```ts
selectingMode?: LinePlotSelectingMode;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:118

***

### setSelectedInsideBox?

```ts
setSelectedInsideBox?: (minX, maxX, minY, maxY) => void;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:121

#### Parameters

##### minX

`number`

##### maxX

`number`

##### minY

`number`

##### maxY

`number`

#### Returns

`void`

***

### setSelectedLine?

```ts
setSelectedLine?: (startX, endX, startY, endY) => void;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:122

#### Parameters

##### startX

`number`

##### endX

`number`

##### startY

`number`

##### endY

`number`

#### Returns

`void`

***

### setSelectedRange?

```ts
setSelectedRange?: (min, max) => void;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:119

#### Parameters

##### min

`number`

##### max

`number`

#### Returns

`void`

***

### showLegend?

```ts
showLegend?: boolean;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:107

***

### showTopAxis?

```ts
showTopAxis?: boolean;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:92

***

### showXAxisLabel?

```ts
showXAxisLabel?: boolean;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:103

***

### showXAxisTicks?

```ts
showXAxisTicks?: boolean;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:102

***

### showYAxisLabel?

```ts
showYAxisLabel?: boolean;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:105

***

### showYAxisTicks?

```ts
showYAxisTicks?: boolean;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:104

***

### tickTypeX?

```ts
tickTypeX?: TickType;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:89

***

### tickTypeY?

```ts
tickTypeY?: TickType;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:90

***

### topAxisTickFormatter?

```ts
topAxisTickFormatter?: (value, index, values) => string | number;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:93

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

### width?

```ts
width?: number;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:73

***

### xLabel?

```ts
xLabel?: string;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:81

***

### xMax?

```ts
xMax?: number;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:78

***

### xMin?

```ts
xMin?: number;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:77

***

### xTickMarkLength?

```ts
xTickMarkLength?: number;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:108

***

### yLabel?

```ts
yLabel?: string;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:82

***

### yMax?

```ts
yMax?: number;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:80

***

### yMin?

```ts
yMin?: number;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:79

***

### yZeroLineColor?

```ts
yZeroLineColor?: string;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:106

***

### zeroLineWidth?

```ts
zeroLineWidth?: number;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:113

***

### zIndex?

```ts
zIndex?: boolean;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:111
