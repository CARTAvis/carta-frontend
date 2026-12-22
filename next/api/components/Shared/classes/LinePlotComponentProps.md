> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: LinePlotComponentProps

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:67](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L67)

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

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:114](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L114)

***

### comments?

```ts
comments?: string[];
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:72](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L72)

***

### data?

```ts
data?: Point2D[];
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:71](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L71)

***

### exportCommentsGenerator?

```ts
exportCommentsGenerator?: (plotKey, plot) => string[] | undefined;
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:125](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L125)

#### Parameters

##### plotKey

`string`

##### plot

`MultiPlotProps`

#### Returns

`string`\[] | `undefined`

***

### exportTitle?

```ts
exportTitle?: string;
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:85](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L85)

***

### fullResolutionData?

```ts
fullResolutionData?: Point2D[];
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:124](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L124)

***

### graphClicked?

```ts
graphClicked?: (x) => void;
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:91](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L91)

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

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:97](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L97)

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

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:92](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L92)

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

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:93](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L93)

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

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:95](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L95)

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

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:94](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L94)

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

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:96](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L96)

#### Returns

`void`

***

### height?

```ts
height?: number;
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:69](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L69)

***

### imageName?

```ts
imageName?: string;
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:83](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L83)

***

### insideBoxes?

```ts
insideBoxes?: LinePlotInsideBoxMarker[];
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:120](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L120)

***

### insideTexts?

```ts
insideTexts?: LinePlotInsideTextMarker[];
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:121](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L121)

***

### isDarkMode?

```ts
isDarkMode?: boolean;
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:82](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L82)

***

### isGroupSubPlot?

```ts
isGroupSubPlot?: boolean;
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:107](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L107)

***

### isLogY?

```ts
isLogY?: boolean;
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:79](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L79)

***

### isSelectingInsideBox?

```ts
isSelectingInsideBox?: boolean;
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:117](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L117)

***

### isZIndex?

```ts
isZIndex?: boolean;
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:108](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L108)

***

### lineColor?

```ts
lineColor?: string;
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:80](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L80)

***

### markers?

```ts
markers?: LineMarker[];
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:88](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L88)

***

### mouseEntered?

```ts
mouseEntered?: (value) => void;
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:111](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L111)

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

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:113](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L113)

***

### multiColorSingleLineColors?

```ts
multiColorSingleLineColors?: string[];
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:112](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L112)

***

### multiPlotPropsMap?

```ts
multiPlotPropsMap?: Map<string, MultiPlotProps>;
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:123](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L123)

***

### opacity?

```ts
opacity?: number;
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:81](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L81)

***

### order?

```ts
order?: number;
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:122](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L122)

***

### plotName?

```ts
plotName?: string;
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:84](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L84)

***

### plotType?

```ts
plotType?: PlotType;
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:106](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L106)

***

### pointRadius?

```ts
pointRadius?: number;
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:109](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L109)

***

### selectingMode?

```ts
selectingMode?: LinePlotSelectingMode;
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:115](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L115)

***

### setSelectedInsideBox?

```ts
setSelectedInsideBox?: (minX, maxX, minY, maxY) => void;
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:118](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L118)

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

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:119](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L119)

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

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:116](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L116)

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

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:98](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L98)

***

### shouldShowLegend?

```ts
shouldShowLegend?: boolean;
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:104](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L104)

***

### shouldShowTopAxis?

```ts
shouldShowTopAxis?: boolean;
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:89](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L89)

***

### shouldShowXAxisLabel?

```ts
shouldShowXAxisLabel?: boolean;
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:100](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L100)

***

### shouldShowXAxisTicks?

```ts
shouldShowXAxisTicks?: boolean;
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:99](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L99)

***

### shouldShowYAxisLabel?

```ts
shouldShowYAxisLabel?: boolean;
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:102](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L102)

***

### shouldShowYAxisTicks?

```ts
shouldShowYAxisTicks?: boolean;
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:101](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L101)

***

### testId?

```ts
testId?: string;
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:70](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L70)

***

### tickTypeX?

```ts
tickTypeX?: TickType;
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:86](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L86)

***

### tickTypeY?

```ts
tickTypeY?: TickType;
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:87](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L87)

***

### topAxisTickFormatter?

```ts
topAxisTickFormatter?: (value, index, values) => string | number;
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:90](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L90)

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

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:68](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L68)

***

### xLabel?

```ts
xLabel?: string;
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:77](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L77)

***

### xMax?

```ts
xMax?: number;
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:74](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L74)

***

### xMin?

```ts
xMin?: number;
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:73](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L73)

***

### xTickMarkLength?

```ts
xTickMarkLength?: number;
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:105](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L105)

***

### yLabel?

```ts
yLabel?: string;
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:78](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L78)

***

### yMax?

```ts
yMax?: number;
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:76](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L76)

***

### yMin?

```ts
yMin?: number;
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:75](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L75)

***

### yZeroLineColor?

```ts
yZeroLineColor?: string;
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:103](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L103)

***

### zeroLineWidth?

```ts
zeroLineWidth?: number;
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:110](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L110)
