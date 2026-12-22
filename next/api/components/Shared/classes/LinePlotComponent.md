> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: LinePlotComponent

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:143](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L143)

## Extends

- `unknown`\<[`LinePlotComponentProps`](https://cartavis.org/carta-frontend/next/api/components/Shared/classes/LinePlotComponentProps.md)>

## Constructors

### Constructor

```ts
new LinePlotComponent(props): LinePlotComponent;
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:233](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L233)

#### Parameters

##### props

[`LinePlotComponentProps`](https://cartavis.org/carta-frontend/next/api/components/Shared/classes/LinePlotComponentProps.md)

#### Returns

`LinePlotComponent`

#### Overrides

`React.Component<LinePlotComponentProps>.constructor`

## Properties

### chartArea

```ts
chartArea: ChartArea;
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:155](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L155)

***

### height

```ts
height: number = 0;
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:158](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L158)

***

### hoveredMarker

```ts
hoveredMarker: LineMarker;
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:156](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L156)

***

### interactionMode

```ts
interactionMode: InteractionMode = InteractionMode.NONE;
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:159](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L159)

***

### isMarkerDragging

```ts
isMarkerDragging: boolean = false;
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:164](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L164)

***

### isMouseEntered

```ts
isMouseEntered: boolean = false;
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:163](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L163)

***

### panStart

```ts
panStart: number = 0;
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:160](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L160)

***

### selectionBoxEnd

```ts
selectionBoxEnd: object;
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:162](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L162)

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

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:161](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L161)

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

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:157](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L157)

## Accessors

### cursorShape

#### Get Signature

```ts
get cursorShape(): string;
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:219](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L219)

##### Returns

`string`

***

### isPanning

#### Get Signature

```ts
get isPanning(): boolean;
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:170](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L170)

##### Returns

`boolean`

***

### isSelecting

#### Get Signature

```ts
get isSelecting(): boolean;
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:166](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L166)

##### Returns

`boolean`

***

### zoomMode

#### Get Signature

```ts
get zoomMode(): ZoomMode;
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:202](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L202)

##### Returns

[`ZoomMode`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/ZoomMode.md)

## Methods

### componentDidMount()

```ts
componentDidMount(): void;
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:178](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L178)

#### Returns

`void`

***

### componentDidUpdate()

```ts
componentDidUpdate(): void;
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:174](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L174)

#### Returns

`void`

***

### componentWillUnmount()

```ts
componentWillUnmount(): void;
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:182](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L182)

#### Returns

`void`

***

### dragBoundsFuncHorizontal()

```ts
dragBoundsFuncHorizontal(pos, marker): object;
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:344](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L344)

#### Parameters

##### pos

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

##### marker

[`LineMarker`](https://cartavis.org/carta-frontend/next/api/components/Shared/interfaces/LineMarker.md)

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

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:332](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L332)

#### Parameters

##### pos

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

##### marker

[`LineMarker`](https://cartavis.org/carta-frontend/next/api/components/Shared/interfaces/LineMarker.md)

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

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:414](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L414)

#### Returns

`void`

***

### exportData()

```ts
exportData(): void;
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:730](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L730)

#### Returns

`void`

***

### exportImage()

```ts
exportImage(): void;
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:638](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L638)

#### Returns

`void`

***

### hideMouseEnterWidget()

```ts
hideMouseEnterWidget(): void;
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:325](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L325)

#### Returns

`void`

***

### onKeyDown()

```ts
onKeyDown(ev): void;
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:598](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L598)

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

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:360](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L360)

#### Returns

`void`

***

### onMarkerDragged()

```ts
onMarkerDragged(ev, marker): void;
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:364](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L364)

#### Parameters

##### ev

`KonvaEventObject`\<`DragEvent`>

##### marker

[`LineMarker`](https://cartavis.org/carta-frontend/next/api/components/Shared/interfaces/LineMarker.md)

#### Returns

`void`

***

### onMarkerDragStart()

```ts
onMarkerDragStart(): void;
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:356](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L356)

#### Returns

`void`

***

### onMouseEnter()

```ts
onMouseEnter(): void;
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:604](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L604)

#### Returns

`void`

***

### onMouseLeave()

```ts
onMouseLeave(): void;
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:612](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L612)

#### Returns

`void`

***

### onMouseMove()

```ts
onMouseMove(): void;
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:608](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L608)

#### Returns

`void`

***

### onPlotRefUpdated()

```ts
onPlotRefUpdated(plotRef): void;
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:292](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L292)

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

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:515](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L515)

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

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:564](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L564)

#### Returns

`void`

***

### onStageMouseDown()

```ts
onStageMouseDown(ev): void;
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:402](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L402)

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

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:486](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L486)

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

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:418](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L418)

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

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:557](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L557)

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

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:570](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L570)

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

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:1215](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L1215)

#### Returns

`any`

***

### resize()

```ts
resize(w, h): void;
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:313](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L313)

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

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:387](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L387)

#### Parameters

##### marker

[`LineMarker`](https://cartavis.org/carta-frontend/next/api/components/Shared/interfaces/LineMarker.md)

#### Returns

`void`

***

### showMouseEnterWidget()

```ts
showMouseEnterWidget(): void;
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:318](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L318)

#### Returns

`void`

***

### startPanning()

```ts
startPanning(x): void;
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:397](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L397)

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

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:391](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L391)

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

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:296](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L296)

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

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:482](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L482)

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

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:478](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Shared/LinePlot/LinePlotComponent.tsx#L478)

#### Parameters

##### x

`number`

##### y

`number`

#### Returns

`void`
