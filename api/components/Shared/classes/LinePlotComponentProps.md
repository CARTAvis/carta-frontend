> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: LinePlotComponentProps

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:54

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

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:100

***

### comments?

```ts
comments?: string[];
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:59

***

### data?

```ts
data?: Point2D[];
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:58

***

### exportCommentsGenerator?

```ts
exportCommentsGenerator?: (plotKey, plot) => string[] | undefined;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:111

#### Parameters

##### plotKey

`string`

##### plot

`MultiPlotProps`

#### Returns

`string`\[] | `undefined`

***

### fullResolutionData?

```ts
fullResolutionData?: Point2D[];
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:110

***

### graphClicked?

```ts
graphClicked?: (x) => void;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:77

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

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:83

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

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:78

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

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:79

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

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:81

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

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:80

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

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:82

#### Returns

`void`

***

### height?

```ts
height?: number;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:56

***

### imageName?

```ts
imageName?: string;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:70

***

### insideBoxes?

```ts
insideBoxes?: LinePlotInsideBoxMarker[];
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:106

***

### insideTexts?

```ts
insideTexts?: LinePlotInsideTextMarker[];
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:107

***

### isDarkMode?

```ts
isDarkMode?: boolean;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:69

***

### isGroupSubPlot?

```ts
isGroupSubPlot?: boolean;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:93

***

### isLogY?

```ts
isLogY?: boolean;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:66

***

### isSelectingInsideBox?

```ts
isSelectingInsideBox?: boolean;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:103

***

### isZIndex?

```ts
isZIndex?: boolean;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:94

***

### lineColor?

```ts
lineColor?: string;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:67

***

### markers?

```ts
markers?: LineMarker[];
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:74

***

### mouseEntered?

```ts
mouseEntered?: (value) => void;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:97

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

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:99

***

### multiColorSingleLineColors?

```ts
multiColorSingleLineColors?: string[];
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:98

***

### multiPlotPropsMap?

```ts
multiPlotPropsMap?: Map<string, MultiPlotProps>;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:109

***

### opacity?

```ts
opacity?: number;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:68

***

### order?

```ts
order?: number;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:108

***

### plotName?

```ts
plotName?: string;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:71

***

### plotType?

```ts
plotType?: PlotType;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:92

***

### pointRadius?

```ts
pointRadius?: number;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:95

***

### selectingMode?

```ts
selectingMode?: LinePlotSelectingMode;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:101

***

### setSelectedInsideBox?

```ts
setSelectedInsideBox?: (minX, maxX, minY, maxY) => void;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:104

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

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:105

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

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:102

#### Parameters

##### min

`number`

##### max

`number`

#### Returns

`void`

***

### shouldScrollZoom?

```ts
shouldScrollZoom?: boolean;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:84

***

### shouldShowLegend?

```ts
shouldShowLegend?: boolean;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:90

***

### shouldShowTopAxis?

```ts
shouldShowTopAxis?: boolean;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:75

***

### shouldShowXAxisLabel?

```ts
shouldShowXAxisLabel?: boolean;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:86

***

### shouldShowXAxisTicks?

```ts
shouldShowXAxisTicks?: boolean;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:85

***

### shouldShowYAxisLabel?

```ts
shouldShowYAxisLabel?: boolean;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:88

***

### shouldShowYAxisTicks?

```ts
shouldShowYAxisTicks?: boolean;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:87

***

### testId?

```ts
testId?: string;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:57

***

### tickTypeX?

```ts
tickTypeX?: TickType;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:72

***

### tickTypeY?

```ts
tickTypeY?: TickType;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:73

***

### topAxisTickFormatter?

```ts
topAxisTickFormatter?: (value, index, values) => string | number;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:76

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

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:55

***

### xLabel?

```ts
xLabel?: string;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:64

***

### xMax?

```ts
xMax?: number;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:61

***

### xMin?

```ts
xMin?: number;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:60

***

### xTickMarkLength?

```ts
xTickMarkLength?: number;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:91

***

### yLabel?

```ts
yLabel?: string;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:65

***

### yMax?

```ts
yMax?: number;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:63

***

### yMin?

```ts
yMin?: number;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:62

***

### yZeroLineColor?

```ts
yZeroLineColor?: string;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:89

***

### zeroLineWidth?

```ts
zeroLineWidth?: number;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:96
