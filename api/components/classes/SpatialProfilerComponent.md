> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: SpatialProfilerComponent

Defined in: components/SpatialProfiler/SpatialProfilerComponent.tsx:26

## Extends

- `unknown`\<[`WidgetProps`](https://cartavis.org/carta-frontend/api/stores/classes/WidgetProps.md)>

## Constructors

### Constructor

```ts
new SpatialProfilerComponent(props): SpatialProfilerComponent;
```

Defined in: components/SpatialProfiler/SpatialProfilerComponent.tsx:334

#### Parameters

##### props

[`WidgetProps`](https://cartavis.org/carta-frontend/api/stores/classes/WidgetProps.md)

#### Returns

`SpatialProfilerComponent`

#### Overrides

`React.Component<WidgetProps>.constructor`

## Properties

### autoScaleHorizontalMax

```ts
autoScaleHorizontalMax: number = 1;
```

Defined in: components/SpatialProfiler/SpatialProfilerComponent.tsx:50

***

### autoScaleHorizontalMin

```ts
autoScaleHorizontalMin: number = 0;
```

Defined in: components/SpatialProfiler/SpatialProfilerComponent.tsx:49

***

### height

```ts
height: number = 250;
```

Defined in: components/SpatialProfiler/SpatialProfilerComponent.tsx:46

***

### onGraphCursorMoved

```ts
onGraphCursorMoved: any;
```

Defined in: components/SpatialProfiler/SpatialProfilerComponent.tsx:564

***

### width

```ts
width: number = 650;
```

Defined in: components/SpatialProfiler/SpatialProfilerComponent.tsx:45

## Accessors

### exportHeader

#### Get Signature

```ts
get exportHeader(): string[];
```

Defined in: components/SpatialProfiler/SpatialProfilerComponent.tsx:286

##### Returns

`string`\[]

***

### frame

#### Get Signature

```ts
get frame(): FrameStore | undefined;
```

Defined in: components/SpatialProfiler/SpatialProfilerComponent.tsx:76

##### Returns

[`FrameStore`](https://cartavis.org/carta-frontend/api/stores/classes/FrameStore.md) | `undefined`

***

### lineAxis

#### Get Signature

```ts
get lineAxis(): 
  | {
  label: string;
  max: number;
  min: number;
  unit: string;
}
  | null;
```

Defined in: components/SpatialProfiler/SpatialProfilerComponent.tsx:295

##### Returns

\| \{
`label`: `string`;
`max`: `number`;
`min`: `number`;
`unit`: `string`;
}
\| `null`

***

### nearestCursorPoint

#### Get Signature

```ts
get nearestCursorPoint(): Point2D | null;
```

Defined in: components/SpatialProfiler/SpatialProfilerComponent.tsx:306

##### Returns

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md) | `null`

***

### plotData

#### Get Signature

```ts
get plotData(): 
  | {
  fullResolutionValues: Point2D[];
  smoothingValues: Point2D[];
  values: Point2D[];
  xMax: number;
  xMin: number;
  yMax: number;
  yMean: number;
  yMin: number;
  yRms: number;
  ySmoothedMean: number;
  ySmoothedRms: number;
}
  | null;
```

Defined in: components/SpatialProfiler/SpatialProfilerComponent.tsx:84

##### Returns

\| \{
`fullResolutionValues`: [`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)\[];
`smoothingValues`: [`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)\[];
`values`: [`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)\[];
`xMax`: `number`;
`xMin`: `number`;
`yMax`: `number`;
`yMean`: `number`;
`yMin`: `number`;
`yRms`: `number`;
`ySmoothedMean`: `number`;
`ySmoothedRms`: `number`;
}
\| `null`

***

### pointInfo

#### Get Signature

```ts
get pointInfo(): 
  | {
  infoWCS: any;
  posImageSpace: Point2D;
  posWCS: any;
  precision: Point2D;
}
  | null;
```

Defined in: components/SpatialProfiler/SpatialProfilerComponent.tsx:313

##### Returns

\| \{
`infoWCS`: `any`;
`posImageSpace`: [`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md);
`posWCS`: `any`;
`precision`: [`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md);
}
\| `null`

***

### profileStore

#### Get Signature

```ts
get profileStore(): 
  | SpatialProfileStore
  | undefined;
```

Defined in: components/SpatialProfiler/SpatialProfilerComponent.tsx:64

##### Returns

\| [`SpatialProfileStore`](https://cartavis.org/carta-frontend/api/stores/classes/SpatialProfileStore.md)
\| `undefined`

***

### widgetStore

#### Get Signature

```ts
get widgetStore(): SpatialProfileWidgetStore;
```

Defined in: components/SpatialProfiler/SpatialProfilerComponent.tsx:52

##### Returns

[`SpatialProfileWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/SpatialProfileWidgetStore.md)

***

### WidgetConfig

#### Get Signature

```ts
get static WidgetConfig(): DefaultWidgetConfig;
```

Defined in: components/SpatialProfiler/SpatialProfilerComponent.tsx:27

##### Returns

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/api/models/interfaces/DefaultWidgetConfig.md)

## Methods

### componentWillUnmount()

```ts
componentWillUnmount(): void;
```

Defined in: components/SpatialProfiler/SpatialProfilerComponent.tsx:393

#### Returns

`void`

***

### render()

```ts
render(): any;
```

Defined in: components/SpatialProfiler/SpatialProfilerComponent.tsx:568

#### Returns

`any`
