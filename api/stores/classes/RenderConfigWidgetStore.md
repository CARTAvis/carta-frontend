> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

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
cursorX: number = 0;
```

Defined in: stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:12

***

### isLogScaleY

```ts
isLogScaleY: boolean = true;
```

Defined in: stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:19

***

### isMarkerTextVisible

```ts
isMarkerTextVisible: boolean = true;
```

Defined in: stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:20

***

### isMeanRmsVisible

```ts
isMeanRmsVisible: boolean = true;
```

Defined in: stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:21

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
linePlotPointSize: number = 1.5;
```

Defined in: stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:18

***

### lineWidth

```ts
lineWidth: number = 1;
```

Defined in: stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:17

***

### maxX

```ts
maxX: number | undefined = undefined;
```

Defined in: stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:9

***

### maxY

```ts
maxY: number | undefined = undefined;
```

Defined in: stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:11

***

### minX

```ts
minX: number | undefined = undefined;
```

Defined in: stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:8

***

### minY

```ts
minY: number | undefined = undefined;
```

Defined in: stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:10

***

### plotType

```ts
plotType: PlotType = PlotType.STEPS;
```

Defined in: stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:15

***

### primaryLineColor

```ts
primaryLineColor: string = "auto-blue";
```

Defined in: stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:16

## Accessors

### isAutoScaledX

#### Get Signature

```ts
get isAutoScaledX(): boolean;
```

Defined in: stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:82

##### Returns

`boolean`

***

### isAutoScaledY

#### Get Signature

```ts
get isAutoScaledY(): boolean;
```

Defined in: stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:86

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

Defined in: stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:111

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

Defined in: stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:107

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

Defined in: stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:101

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

Defined in: stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:95

#### Parameters

##### val

`number`

#### Returns

`void`

***

### setLogScale()

```ts
setLogScale(isLogScale): void;
```

Defined in: stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:66

#### Parameters

##### isLogScale

`boolean`

#### Returns

`void`

***

### setMarkerTextVisible()

```ts
setMarkerTextVisible(isMarkerTextVisible): void;
```

Defined in: stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:58

#### Parameters

##### isMarkerTextVisible

`boolean`

#### Returns

`void`

***

### setMeanRmsVisible()

```ts
setMeanRmsVisible(isMeanRmsVisible): void;
```

Defined in: stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:62

#### Parameters

##### isMeanRmsVisible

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

[`PlotType`](https://cartavis.org/carta-frontend/api/enums/enumerations/PlotType.md)

#### Returns

`void`

***

### setPrimaryLineColor()

```ts
setPrimaryLineColor(color): void;
```

Defined in: stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:91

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

Defined in: stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:151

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
