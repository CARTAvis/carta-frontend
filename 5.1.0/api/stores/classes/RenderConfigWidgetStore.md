> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: RenderConfigWidgetStore

Defined in: stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:7

## Constructors

### Constructor

```ts
new RenderConfigWidgetStore(): RenderConfigWidgetStore;
```

Defined in: stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:78

#### Returns

`RenderConfigWidgetStore`

## Properties

### cursorX

```ts
cursorX: number;
```

Defined in: stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:12

***

### linePlotInitXYBoundaries

```ts
linePlotInitXYBoundaries: object;
```

Defined in: stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:22

#### maxXVal

```ts
maxXVal: number;
```

#### maxYVal

```ts
maxYVal: number;
```

#### minXVal

```ts
minXVal: number;
```

#### minYVal

```ts
minYVal: number;
```

***

### linePlotPointSize

```ts
linePlotPointSize: number;
```

Defined in: stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:18

***

### lineWidth

```ts
lineWidth: number;
```

Defined in: stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:17

***

### logScaleY

```ts
logScaleY: boolean;
```

Defined in: stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:19

***

### markerTextVisible

```ts
markerTextVisible: boolean;
```

Defined in: stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:20

***

### maxX

```ts
maxX: number;
```

Defined in: stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:9

***

### maxY

```ts
maxY: number;
```

Defined in: stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:11

***

### meanRmsVisible

```ts
meanRmsVisible: boolean;
```

Defined in: stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:21

***

### minX

```ts
minX: number;
```

Defined in: stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:8

***

### minY

```ts
minY: number;
```

Defined in: stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:10

***

### plotType

```ts
plotType: PlotType;
```

Defined in: stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:15

***

### primaryLineColor

```ts
primaryLineColor: string;
```

Defined in: stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:16

## Accessors

### isAutoScaledX

#### Get Signature

```ts
get isAutoScaledX(): boolean;
```

Defined in: stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:90

##### Returns

`boolean`

***

### isAutoScaledY

#### Get Signature

```ts
get isAutoScaledY(): boolean;
```

Defined in: stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:94

##### Returns

`boolean`

## Methods

### clearXBounds()

```ts
clearXBounds(): void;
```

Defined in: stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:29

#### Returns

`void`

***

### clearXYBounds()

```ts
clearXYBounds(): void;
```

Defined in: stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:51

#### Returns

`void`

***

### clearYBounds()

```ts
clearYBounds(): void;
```

Defined in: stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:39

#### Returns

`void`

***

### init()

```ts
init(widgetSettings): void;
```

Defined in: stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:119

#### Parameters

##### widgetSettings

`any`

#### Returns

`void`

***

### initXYBoundaries()

```ts
initXYBoundaries(
   minXVal, 
   maxXVal, 
   minYVal, 
   maxYVal
): void;
```

Defined in: stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:115

#### Parameters

##### minXVal

`number`

##### maxXVal

`number`

##### minYVal

`number`

##### maxYVal

`number`

#### Returns

`void`

***

### setCursor()

```ts
setCursor(cursorVal): void;
```

Defined in: stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:74

#### Parameters

##### cursorVal

`number`

#### Returns

`void`

***

### setLinePlotPointSize()

```ts
setLinePlotPointSize(val): void;
```

Defined in: stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:109

#### Parameters

##### val

`number`

#### Returns

`void`

***

### setLineWidth()

```ts
setLineWidth(val): void;
```

Defined in: stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:103

#### Parameters

##### val

`number`

#### Returns

`void`

***

### setLogScale()

```ts
setLogScale(logScale): void;
```

Defined in: stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:66

#### Parameters

##### logScale

`boolean`

#### Returns

`void`

***

### setMarkerTextVisible()

```ts
setMarkerTextVisible(val): void;
```

Defined in: stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:58

#### Parameters

##### val

`boolean`

#### Returns

`void`

***

### setMeanRmsVisible()

```ts
setMeanRmsVisible(val): void;
```

Defined in: stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:62

#### Parameters

##### val

`boolean`

#### Returns

`void`

***

### setPlotType()

```ts
setPlotType(val): void;
```

Defined in: stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:70

#### Parameters

##### val

[`PlotType`](https://cartavis.org/carta-frontend/5.1.0/api/components/Shared/enumerations/PlotType.md)

#### Returns

`void`

***

### setPrimaryLineColor()

```ts
setPrimaryLineColor(color): void;
```

Defined in: stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:99

#### Parameters

##### color

`string`

#### Returns

`void`

***

### setXBounds()

```ts
setXBounds(minVal, maxVal): void;
```

Defined in: stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:24

#### Parameters

##### minVal

`number`

##### maxVal

`number`

#### Returns

`void`

***

### setXYBounds()

```ts
setXYBounds(
   minX, 
   maxX, 
   minY, 
   maxY
): void;
```

Defined in: stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:44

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

### setYBounds()

```ts
setYBounds(minVal, maxVal): void;
```

Defined in: stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:34

#### Parameters

##### minVal

`number`

##### maxVal

`number`

#### Returns

`void`

***

### toConfig()

```ts
toConfig(): object;
```

Defined in: stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:159

#### Returns

`object`

##### linePlotPointSize

```ts
linePlotPointSize: number;
```

##### lineWidth

```ts
lineWidth: number;
```

##### logScaleY

```ts
logScaleY: boolean;
```

##### markerTextVisible

```ts
markerTextVisible: boolean;
```

##### maxXVal

```ts
maxXVal: number;
```

##### maxYVal

```ts
maxYVal: number;
```

##### meanRmsVisible

```ts
meanRmsVisible: boolean;
```

##### minXVal

```ts
minXVal: number;
```

##### minYVal

```ts
minYVal: number;
```

##### plotType

```ts
plotType: PlotType;
```

##### primaryLineColor

```ts
primaryLineColor: string;
```
