> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: ScatterPlotComponent

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:83

## Extends

- `unknown`\<[`ScatterPlotComponentProps`](https://cartavis.org/carta-frontend/api/components/Shared/classes/ScatterPlotComponentProps.md)>

## Constructors

### Constructor

```ts
new ScatterPlotComponent(props): ScatterPlotComponent;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:109

#### Parameters

##### props

[`ScatterPlotComponentProps`](https://cartavis.org/carta-frontend/api/components/Shared/classes/ScatterPlotComponentProps.md)

#### Returns

`ScatterPlotComponent`

#### Overrides

`React.Component<ScatterPlotComponentProps>.constructor`

## Properties

### chartArea

```ts
chartArea: ChartArea;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:95

***

### height

```ts
height: number = 0;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:97

***

### interactionMode

```ts
interactionMode: InteractionMode = InteractionMode.NONE;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:99

***

### isMouseEntered

```ts
isMouseEntered: boolean = false;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:98

***

### selectionBoxEnd

```ts
selectionBoxEnd: object;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:93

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

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:92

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

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:96

## Accessors

### isPanning

#### Get Signature

```ts
get isPanning(): boolean;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:105

##### Returns

`boolean`

***

### isSelecting

#### Get Signature

```ts
get isSelecting(): boolean;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:101

##### Returns

`boolean`

***

### zoomMode

#### Get Signature

```ts
get zoomMode(): ZoomMode;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:571

##### Returns

[`ZoomMode`](https://cartavis.org/carta-frontend/api/enums/enumerations/ZoomMode.md)

## Methods

### componentWillUnmount()

```ts
componentWillUnmount(): void;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:114

#### Returns

`void`

***

### endInteractions()

```ts
endInteractions(): void;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:147

#### Returns

`void`

***

### exportData()

```ts
exportData(): void;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:360

#### Returns

`void`

***

### exportImage()

```ts
exportImage(): void;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:332

#### Returns

`void`

***

### hideMouseEnterWidget()

```ts
hideMouseEnterWidget(): void;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:143

#### Returns

`void`

***

### onKeyDown()

```ts
onKeyDown(ev): void;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:166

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

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:151

#### Returns

`void`

***

### onMouseLeave()

```ts
onMouseLeave(): void;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:159

#### Returns

`void`

***

### onMouseMove()

```ts
onMouseMove(): void;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:155

#### Returns

`void`

***

### onPlotRefUpdated()

```ts
onPlotRefUpdated(plotRef): void;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:119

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

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:479

#### Parameters

##### ev

`any`

#### Returns

`void`

***

### onStageDoubleClick()

```ts
onStageDoubleClick(): void;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:473

#### Returns

`void`

***

### onStageMouseDown()

```ts
onStageMouseDown(ev): void;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:461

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

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:394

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

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:509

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

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:543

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

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:631

#### Returns

`any`

***

### resize()

```ts
resize(w, h): void;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:130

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

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:135

#### Returns

`void`

***

### startPanning()

```ts
startPanning(x, y): void;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:448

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

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:442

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

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:123

#### Parameters

##### chartArea

`ChartArea`

#### Returns

`void`

***

### updatePan()

```ts
updatePan(x, y): void;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:457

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

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:453

#### Parameters

##### x

`number`

##### y

`number`

#### Returns

`void`
