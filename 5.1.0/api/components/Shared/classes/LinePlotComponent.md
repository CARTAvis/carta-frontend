> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: LinePlotComponent

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:145

## Extends

- `unknown`\<[`LinePlotComponentProps`](https://cartavis.org/carta-frontend/5.1.0/api/components/Shared/classes/LinePlotComponentProps.md)>

## Constructors

### Constructor

```ts
new LinePlotComponent(props): LinePlotComponent;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:204

#### Parameters

##### props

[`LinePlotComponentProps`](https://cartavis.org/carta-frontend/5.1.0/api/components/Shared/classes/LinePlotComponentProps.md)

#### Returns

`LinePlotComponent`

#### Overrides

`React.Component<LinePlotComponentProps>.constructor`

## Properties

### chartArea

```ts
chartArea: ChartArea;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:154

***

### height

```ts
height: number = 0;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:157

***

### hoveredMarker

```ts
hoveredMarker: LineMarker;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:155

***

### interactionMode

```ts
interactionMode: InteractionMode = InteractionMode.NONE;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:158

***

### isMarkerDragging

```ts
isMarkerDragging: boolean = false;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:163

***

### isMouseEntered

```ts
isMouseEntered: boolean = false;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:162

***

### panStart

```ts
panStart: number = 0;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:159

***

### selectionBoxEnd

```ts
selectionBoxEnd: object;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:161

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

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:160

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

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:156

## Accessors

### cursorShape

#### Get Signature

```ts
get cursorShape(): string;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:190

##### Returns

`string`

***

### isPanning

#### Get Signature

```ts
get isPanning(): boolean;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:169

##### Returns

`boolean`

***

### isSelecting

#### Get Signature

```ts
get isSelecting(): boolean;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:165

##### Returns

`boolean`

***

### zoomMode

#### Get Signature

```ts
get zoomMode(): ZoomMode;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:173

##### Returns

[`ZoomMode`](https://cartavis.org/carta-frontend/5.1.0/api/components/Shared/enumerations/ZoomMode.md)

## Methods

### dragBoundsFuncHorizontal()

```ts
dragBoundsFuncHorizontal(pos, marker): object;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:300

#### Parameters

##### pos

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

##### marker

[`LineMarker`](https://cartavis.org/carta-frontend/5.1.0/api/components/Shared/interfaces/LineMarker.md)

#### Returns

`object`

##### x

```ts
x: number = 0;
```

##### y

```ts
y: number;
```

***

### dragBoundsFuncVertical()

```ts
dragBoundsFuncVertical(pos, marker): object;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:288

#### Parameters

##### pos

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

##### marker

[`LineMarker`](https://cartavis.org/carta-frontend/5.1.0/api/components/Shared/interfaces/LineMarker.md)

#### Returns

`object`

##### x

```ts
x: number;
```

##### y

```ts
y: number = 0;
```

***

### endInteractions()

```ts
endInteractions(): void;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:366

#### Returns

`void`

***

### exportData()

```ts
exportData(): void;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:644

#### Returns

`void`

***

### exportImage()

```ts
exportImage(): void;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:562

#### Returns

`void`

***

### hideMouseEnterWidget()

```ts
hideMouseEnterWidget(): void;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:281

#### Returns

`void`

***

### onKeyDown()

```ts
onKeyDown(ev): void;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:522

#### Parameters

##### ev

`KeyboardEvent`

#### Returns

`void`

***

### onMarkerDragEnd()

```ts
onMarkerDragEnd(): void;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:316

#### Returns

`void`

***

### onMarkerDragged()

```ts
onMarkerDragged(ev, marker): void;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:320

#### Parameters

##### ev

`KonvaEventObject`\<`DragEvent`>

##### marker

[`LineMarker`](https://cartavis.org/carta-frontend/5.1.0/api/components/Shared/interfaces/LineMarker.md)

#### Returns

`void`

***

### onMarkerDragStart()

```ts
onMarkerDragStart(): void;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:312

#### Returns

`void`

***

### onMouseEnter()

```ts
onMouseEnter(): void;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:528

#### Returns

`void`

***

### onMouseLeave()

```ts
onMouseLeave(): void;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:536

#### Returns

`void`

***

### onMouseMove()

```ts
onMouseMove(): void;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:532

#### Returns

`void`

***

### onPlotRefUpdated()

```ts
onPlotRefUpdated(plotRef): void;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:261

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

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:453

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

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:495

#### Returns

`void`

***

### onStageMouseDown()

```ts
onStageMouseDown(ev): void;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:354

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

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:428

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

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:370

#### Parameters

##### ev

`any`

#### Returns

`void`

***

### onStageRightClick()

```ts
onStageRightClick(ev): void;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:488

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

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:501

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

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:1073

#### Returns

`any`

***

### resize()

```ts
resize(w, h): void;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:269

#### Parameters

##### w

`any`

##### h

`any`

#### Returns

`void`

***

### setHoveredMarker()

```ts
setHoveredMarker(marker): void;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:339

#### Parameters

##### marker

[`LineMarker`](https://cartavis.org/carta-frontend/5.1.0/api/components/Shared/interfaces/LineMarker.md)

#### Returns

`void`

***

### showMouseEnterWidget()

```ts
showMouseEnterWidget(): void;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:274

#### Returns

`void`

***

### startPanning()

```ts
startPanning(x): void;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:349

#### Parameters

##### x

`number`

#### Returns

`void`

***

### startSelection()

```ts
startSelection(x, y): void;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:343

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

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:265

#### Parameters

##### chartArea

`ChartArea`

#### Returns

`void`

***

### updatePan()

```ts
updatePan(x): void;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:424

#### Parameters

##### x

`number`

#### Returns

`void`

***

### updateSelection()

```ts
updateSelection(x, y): void;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:420

#### Parameters

##### x

`number`

##### y

`number`

#### Returns

`void`
