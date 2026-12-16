> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: LinePlotComponent

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:129

## Extends

- `unknown`\<[`LinePlotComponentProps`](https://cartavis.org/carta-frontend/api/components/Shared/classes/LinePlotComponentProps.md)>

## Constructors

### Constructor

```ts
new LinePlotComponent(props): LinePlotComponent;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:219

#### Parameters

##### props

[`LinePlotComponentProps`](https://cartavis.org/carta-frontend/api/components/Shared/classes/LinePlotComponentProps.md)

#### Returns

`LinePlotComponent`

#### Overrides

`React.Component<LinePlotComponentProps>.constructor`

## Properties

### chartArea

```ts
chartArea: ChartArea;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:141

***

### height

```ts
height: number = 0;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:144

***

### hoveredMarker

```ts
hoveredMarker: LineMarker;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:142

***

### interactionMode

```ts
interactionMode: InteractionMode = InteractionMode.NONE;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:145

***

### isMarkerDragging

```ts
isMarkerDragging: boolean = false;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:150

***

### isMouseEntered

```ts
isMouseEntered: boolean = false;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:149

***

### panStart

```ts
panStart: number = 0;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:146

***

### selectionBoxEnd

```ts
selectionBoxEnd: object;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:148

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

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:147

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

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:143

## Accessors

### cursorShape

#### Get Signature

```ts
get cursorShape(): string;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:205

##### Returns

`string`

***

### isPanning

#### Get Signature

```ts
get isPanning(): boolean;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:156

##### Returns

`boolean`

***

### isSelecting

#### Get Signature

```ts
get isSelecting(): boolean;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:152

##### Returns

`boolean`

***

### zoomMode

#### Get Signature

```ts
get zoomMode(): ZoomMode;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:188

##### Returns

[`ZoomMode`](https://cartavis.org/carta-frontend/api/enums/enumerations/ZoomMode.md)

## Methods

### componentDidMount()

```ts
componentDidMount(): void;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:164

#### Returns

`void`

***

### componentDidUpdate()

```ts
componentDidUpdate(): void;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:160

#### Returns

`void`

***

### componentWillUnmount()

```ts
componentWillUnmount(): void;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:168

#### Returns

`void`

***

### dragBoundsFuncHorizontal()

```ts
dragBoundsFuncHorizontal(pos, marker): object;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:330

#### Parameters

##### pos

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

##### marker

[`LineMarker`](https://cartavis.org/carta-frontend/api/components/Shared/interfaces/LineMarker.md)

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

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:318

#### Parameters

##### pos

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

##### marker

[`LineMarker`](https://cartavis.org/carta-frontend/api/components/Shared/interfaces/LineMarker.md)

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

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:400

#### Returns

`void`

***

### exportData()

```ts
exportData(): void;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:717

#### Returns

`void`

***

### exportImage()

```ts
exportImage(): void;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:624

#### Returns

`void`

***

### hideMouseEnterWidget()

```ts
hideMouseEnterWidget(): void;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:311

#### Returns

`void`

***

### onKeyDown()

```ts
onKeyDown(ev): void;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:584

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

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:346

#### Returns

`void`

***

### onMarkerDragged()

```ts
onMarkerDragged(ev, marker): void;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:350

#### Parameters

##### ev

`KonvaEventObject`\<`DragEvent`>

##### marker

[`LineMarker`](https://cartavis.org/carta-frontend/api/components/Shared/interfaces/LineMarker.md)

#### Returns

`void`

***

### onMarkerDragStart()

```ts
onMarkerDragStart(): void;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:342

#### Returns

`void`

***

### onMouseEnter()

```ts
onMouseEnter(): void;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:590

#### Returns

`void`

***

### onMouseLeave()

```ts
onMouseLeave(): void;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:598

#### Returns

`void`

***

### onMouseMove()

```ts
onMouseMove(): void;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:594

#### Returns

`void`

***

### onPlotRefUpdated()

```ts
onPlotRefUpdated(plotRef): void;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:278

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

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:501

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

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:550

#### Returns

`void`

***

### onStageMouseDown()

```ts
onStageMouseDown(ev): void;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:388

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

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:472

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

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:404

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

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:543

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

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:556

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

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:1181

#### Returns

`any`

***

### resize()

```ts
resize(w, h): void;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:299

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

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:373

#### Parameters

##### marker

[`LineMarker`](https://cartavis.org/carta-frontend/api/components/Shared/interfaces/LineMarker.md)

#### Returns

`void`

***

### showMouseEnterWidget()

```ts
showMouseEnterWidget(): void;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:304

#### Returns

`void`

***

### startPanning()

```ts
startPanning(x): void;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:383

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

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:377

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

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:282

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

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:468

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

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:464

#### Parameters

##### x

`number`

##### y

`number`

#### Returns

`void`
