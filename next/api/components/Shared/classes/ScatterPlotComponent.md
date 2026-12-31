> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: ScatterPlotComponent

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:100](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L100)

## Extends

- `unknown`\<[`ScatterPlotComponentProps`](https://cartavis.org/carta-frontend/next/api/components/Shared/classes/ScatterPlotComponentProps.md)>

## Constructors

### Constructor

```ts
new ScatterPlotComponent(props): ScatterPlotComponent;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:136](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L136)

#### Parameters

##### props

[`ScatterPlotComponentProps`](https://cartavis.org/carta-frontend/next/api/components/Shared/classes/ScatterPlotComponentProps.md)

#### Returns

`ScatterPlotComponent`

#### Overrides

`React.Component<ScatterPlotComponentProps>.constructor`

## Properties

### chartArea

```ts
chartArea: any = undefined;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:118](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L118)

***

### height

```ts
height: number = 0;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:120](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L120)

***

### interactionMode

```ts
interactionMode: InteractionMode = InteractionMode.NONE;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:122](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L122)

***

### isMouseEntered

```ts
isMouseEntered: boolean = false;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:121](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L121)

***

### lassoPoints

```ts
lassoPoints: number[] = [];
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:115](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L115)

***

### selectionBoxEnd

```ts
selectionBoxEnd: object;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:114](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L114)

#### x

```ts
x: number = 0;
```

#### y

```ts
y: number = 0;
```

***

### selectionBoxStart

```ts
selectionBoxStart: object;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:113](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L113)

#### x

```ts
x: number = 0;
```

#### y

```ts
y: number = 0;
```

***

### width

```ts
width: number = 0;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:119](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L119)

## Accessors

### isLassoSelecting

#### Get Signature

```ts
get isLassoSelecting(): boolean;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:132](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L132)

##### Returns

`boolean`

***

### isPanning

#### Get Signature

```ts
get isPanning(): boolean;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:128](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L128)

##### Returns

`boolean`

***

### isSelecting

#### Get Signature

```ts
get isSelecting(): boolean;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:124](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L124)

##### Returns

`boolean`

***

### zoomMode

#### Get Signature

```ts
get zoomMode(): ZoomMode;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:753](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L753)

##### Returns

[`ZoomMode`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/ZoomMode.md)

## Methods

### componentWillUnmount()

```ts
componentWillUnmount(): void;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:141](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L141)

#### Returns

`void`

***

### endInteractions()

```ts
endInteractions(): void;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:175](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L175)

#### Returns

`void`

***

### exportData()

```ts
exportData(): void;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:429](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L429)

#### Returns

`void`

***

### exportImage()

```ts
exportImage(): void;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:389](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L389)

#### Returns

`void`

***

### hideMouseEnterWidget()

```ts
hideMouseEnterWidget(): void;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:171](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L171)

#### Returns

`void`

***

### onKeyDown()

```ts
onKeyDown(ev): void;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:218](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L218)

#### Parameters

##### ev

`KeyboardEvent`

#### Returns

`void`

***

### onMouseEnter()

```ts
onMouseEnter(): void;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:203](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L203)

#### Returns

`void`

***

### onMouseLeave()

```ts
onMouseLeave(): void;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:211](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L211)

#### Returns

`void`

***

### onMouseMove()

```ts
onMouseMove(): void;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:207](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L207)

#### Returns

`void`

***

### onPlotRefUpdated()

```ts
onPlotRefUpdated(plotRef): void;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:147](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L147)

#### Parameters

##### plotRef

`any`

#### Returns

`void`

***

### onStageClick()

```ts
onStageClick(ev): void;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:598](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L598)

#### Parameters

##### ev

`any`

#### Returns

`void`

***

### onStageDoubleClick()

```ts
onStageDoubleClick(mousePoint, nearestPoint?): void;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:589](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L589)

#### Parameters

##### mousePoint

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

##### nearestPoint?

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

#### Returns

`void`

***

### onStageMouseDown()

```ts
onStageMouseDown(ev): void;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:546](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L546)

#### Parameters

##### ev

`any`

#### Returns

`void`

***

### onStageMouseMove()

```ts
onStageMouseMove(ev): void;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:467](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L467)

#### Parameters

##### ev

`any`

#### Returns

`void`

***

### onStageMouseUp()

```ts
onStageMouseUp(ev): void;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:708](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L708)

#### Parameters

##### ev

`any`

#### Returns

`void`

***

### onStageWheel()

```ts
onStageWheel(ev): void;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:725](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L725)

#### Parameters

##### ev

`any`

#### Returns

`void`

***

### render()

```ts
render(): any;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:826](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L826)

#### Returns

`any`

***

### resize()

```ts
resize(w, h): void;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:158](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L158)

#### Parameters

##### w

`any`

##### h

`any`

#### Returns

`void`

***

### showMouseEnterWidget()

```ts
showMouseEnterWidget(): void;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:163](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L163)

#### Returns

`void`

***

### startLassoSelection()

```ts
startLassoSelection(x, y): void;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:529](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L529)

#### Parameters

##### x

`number`

##### y

`number`

#### Returns

`void`

***

### startPanning()

```ts
startPanning(x, y): void;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:524](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L524)

#### Parameters

##### x

`number`

##### y

`number`

#### Returns

`void`

***

### startSelection()

```ts
startSelection(x, y): void;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:518](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L518)

#### Parameters

##### x

`number`

##### y

`number`

#### Returns

`void`

***

### updateChart()

```ts
updateChart(chartArea): void;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:151](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L151)

#### Parameters

##### chartArea

`ChartArea`

#### Returns

`void`

***

### updateLassoSelection()

```ts
updateLassoSelection(x, y): void;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:538](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L538)

#### Parameters

##### x

`number`

##### y

`number`

#### Returns

`void`

***

### updatePan()

```ts
updatePan(x, y): void;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:542](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L542)

#### Parameters

##### x

`number`

##### y

`number`

#### Returns

`void`

***

### updateSelection()

```ts
updateSelection(x, y): void;
```

Defined in: [src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx:534](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/components/Shared/ScatterPlot/ScatterPlotComponent.tsx#L534)

#### Parameters

##### x

`number`

##### y

`number`

#### Returns

`void`
