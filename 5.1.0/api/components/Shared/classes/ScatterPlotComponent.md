> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: ScatterPlotComponent

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:85

## Extends

- `unknown`\<[`ScatterPlotComponentProps`](https://cartavis.org/carta-frontend/5.1.0/api/components/Shared/classes/ScatterPlotComponentProps.md)>

## Constructors

### Constructor

```ts
new ScatterPlotComponent(props): ScatterPlotComponent;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:111

#### Parameters

##### props

[`ScatterPlotComponentProps`](https://cartavis.org/carta-frontend/5.1.0/api/components/Shared/classes/ScatterPlotComponentProps.md)

#### Returns

`ScatterPlotComponent`

#### Overrides

`React.Component<ScatterPlotComponentProps>.constructor`

## Properties

### chartArea

```ts
chartArea: ChartArea;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:97

***

### height

```ts
height: number = 0;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:99

***

### interactionMode

```ts
interactionMode: InteractionMode = InteractionMode.NONE;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:101

***

### isMouseEntered

```ts
isMouseEntered: boolean = false;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:100

***

### selectionBoxEnd

```ts
selectionBoxEnd: object;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:95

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

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:94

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

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:98

## Accessors

### isPanning

#### Get Signature

```ts
get isPanning(): boolean;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:107

##### Returns

`boolean`

***

### isSelecting

#### Get Signature

```ts
get isSelecting(): boolean;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:103

##### Returns

`boolean`

***

### zoomMode

#### Get Signature

```ts
get zoomMode(): ZoomMode;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:513

##### Returns

[`ZoomMode`](https://cartavis.org/carta-frontend/5.1.0/api/components/Shared/enumerations/ZoomMode.md)

## Methods

### endInteractions()

```ts
endInteractions(): void;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:144

#### Returns

`void`

***

### exportData()

```ts
exportData(): void;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:317

#### Returns

`void`

***

### exportImage()

```ts
exportImage(): void;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:293

#### Returns

`void`

***

### hideMouseEnterWidget()

```ts
hideMouseEnterWidget(): void;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:140

#### Returns

`void`

***

### onKeyDown()

```ts
onKeyDown(ev): void;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:163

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

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:148

#### Returns

`void`

***

### onMouseLeave()

```ts
onMouseLeave(): void;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:156

#### Returns

`void`

***

### onMouseMove()

```ts
onMouseMove(): void;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:152

#### Returns

`void`

***

### onPlotRefUpdated()

```ts
onPlotRefUpdated(plotRef): void;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:116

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

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:422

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

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:416

#### Returns

`void`

***

### onStageMouseDown()

```ts
onStageMouseDown(ev): void;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:404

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

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:351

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

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:449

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

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:485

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

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:573

#### Returns

`any`

***

### resize()

```ts
resize(w, h): void;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:127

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

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:132

#### Returns

`void`

***

### startPanning()

```ts
startPanning(x, y): void;
```

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:391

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

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:385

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

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:120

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

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:400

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

Defined in: components/Shared/ScatterPlot/ScatterPlotComponent.tsx:396

#### Parameters

##### x

`number`

##### y

`number`

#### Returns

`void`
