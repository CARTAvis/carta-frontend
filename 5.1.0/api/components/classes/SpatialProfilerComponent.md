> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: SpatialProfilerComponent

Defined in: components/SpatialProfiler/SpatialProfilerComponent.tsx:25

## Extends

- `unknown`\<[`WidgetProps`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/WidgetProps.md)>

## Constructors

### Constructor

```ts
new SpatialProfilerComponent(props): SpatialProfilerComponent;
```

Defined in: components/SpatialProfiler/SpatialProfilerComponent.tsx:317

#### Parameters

##### props

[`WidgetProps`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/WidgetProps.md)

#### Returns

`SpatialProfilerComponent`

#### Overrides

`React.Component<WidgetProps>.constructor`

## Properties

### autoScaleHorizontalMax

```ts
autoScaleHorizontalMax: number;
```

Defined in: components/SpatialProfiler/SpatialProfilerComponent.tsx:47

***

### autoScaleHorizontalMin

```ts
autoScaleHorizontalMin: number;
```

Defined in: components/SpatialProfiler/SpatialProfilerComponent.tsx:46

***

### height

```ts
height: number;
```

Defined in: components/SpatialProfiler/SpatialProfilerComponent.tsx:43

***

### onGraphCursorMoved

```ts
onGraphCursorMoved: any;
```

Defined in: components/SpatialProfiler/SpatialProfilerComponent.tsx:532

***

### width

```ts
width: number;
```

Defined in: components/SpatialProfiler/SpatialProfilerComponent.tsx:42

## Accessors

### exportHeader

#### Get Signature

```ts
get exportHeader(): string[];
```

Defined in: components/SpatialProfiler/SpatialProfilerComponent.tsx:273

##### Returns

`string`\[]

***

### frame

#### Get Signature

```ts
get frame(): FrameStore;
```

Defined in: components/SpatialProfiler/SpatialProfilerComponent.tsx:70

##### Returns

[`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md)

***

### lineAxis

#### Get Signature

```ts
get lineAxis(): object;
```

Defined in: components/SpatialProfiler/SpatialProfilerComponent.tsx:282

##### Returns

`object`

###### label

```ts
label: string;
```

###### max

```ts
max: number;
```

###### min

```ts
min: number;
```

###### unit

```ts
unit: string;
```

***

### nearestCursorPoint

#### Get Signature

```ts
get nearestCursorPoint(): Point2D;
```

Defined in: components/SpatialProfiler/SpatialProfilerComponent.tsx:293

##### Returns

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

***

### plotData

#### Get Signature

```ts
get plotData(): object;
```

Defined in: components/SpatialProfiler/SpatialProfilerComponent.tsx:78

##### Returns

`object`

###### fullResolutionValues

```ts
fullResolutionValues: Point2D[];
```

###### smoothingValues

```ts
smoothingValues: Point2D[];
```

###### values

```ts
values: Point2D[];
```

###### xMax

```ts
xMax: number;
```

###### xMin

```ts
xMin: number;
```

###### yMax

```ts
yMax: number;
```

###### yMean

```ts
yMean: number;
```

###### yMin

```ts
yMin: number;
```

###### yRms

```ts
yRms: number;
```

###### ySmoothedMean

```ts
ySmoothedMean: number;
```

###### ySmoothedRms

```ts
ySmoothedRms: number;
```

***

### pointInfo

#### Get Signature

```ts
get pointInfo(): object;
```

Defined in: components/SpatialProfiler/SpatialProfilerComponent.tsx:300

##### Returns

`object`

###### infoWCS

```ts
infoWCS: any;
```

###### posImageSpace

```ts
posImageSpace: Point2D;
```

###### posWCS

```ts
posWCS: any;
```

###### precision

```ts
precision: Point2D;
```

***

### profileStore

#### Get Signature

```ts
get profileStore(): SpatialProfileStore;
```

Defined in: components/SpatialProfiler/SpatialProfilerComponent.tsx:61

##### Returns

[`SpatialProfileStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/SpatialProfileStore.md)

***

### widgetStore

#### Get Signature

```ts
get widgetStore(): SpatialProfileWidgetStore;
```

Defined in: components/SpatialProfiler/SpatialProfilerComponent.tsx:49

##### Returns

[`SpatialProfileWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/SpatialProfileWidgetStore.md)

***

### WIDGET_CONFIG

#### Get Signature

```ts
get static WIDGET_CONFIG(): DefaultWidgetConfig;
```

Defined in: components/SpatialProfiler/SpatialProfilerComponent.tsx:26

##### Returns

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/5.1.0/api/stores/interfaces/DefaultWidgetConfig.md)

## Methods

### render()

```ts
render(): any;
```

Defined in: components/SpatialProfiler/SpatialProfilerComponent.tsx:536

#### Returns

`any`
