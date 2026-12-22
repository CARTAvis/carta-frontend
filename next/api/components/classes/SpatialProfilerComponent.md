> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: SpatialProfilerComponent

Defined in: [src/components/SpatialProfiler/SpatialProfilerComponent.tsx:26](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/components/SpatialProfiler/SpatialProfilerComponent.tsx#L26)

## Extends

- `unknown`\<[`WidgetProps`](https://cartavis.org/carta-frontend/next/api/stores/classes/WidgetProps.md)>

## Constructors

### Constructor

```ts
new SpatialProfilerComponent(props): SpatialProfilerComponent;
```

Defined in: [src/components/SpatialProfiler/SpatialProfilerComponent.tsx:327](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/components/SpatialProfiler/SpatialProfilerComponent.tsx#L327)

#### Parameters

##### props

[`WidgetProps`](https://cartavis.org/carta-frontend/next/api/stores/classes/WidgetProps.md)

#### Returns

`SpatialProfilerComponent`

#### Overrides

`React.Component<WidgetProps>.constructor`

## Properties

### autoScaleHorizontalMax

```ts
autoScaleHorizontalMax: number = 1;
```

Defined in: [src/components/SpatialProfiler/SpatialProfilerComponent.tsx:51](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/components/SpatialProfiler/SpatialProfilerComponent.tsx#L51)

***

### autoScaleHorizontalMin

```ts
autoScaleHorizontalMin: number = 0;
```

Defined in: [src/components/SpatialProfiler/SpatialProfilerComponent.tsx:50](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/components/SpatialProfiler/SpatialProfilerComponent.tsx#L50)

***

### height

```ts
height: number = 250;
```

Defined in: [src/components/SpatialProfiler/SpatialProfilerComponent.tsx:47](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/components/SpatialProfiler/SpatialProfilerComponent.tsx#L47)

***

### onGraphCursorMoved

```ts
onGraphCursorMoved: any;
```

Defined in: [src/components/SpatialProfiler/SpatialProfilerComponent.tsx:554](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/components/SpatialProfiler/SpatialProfilerComponent.tsx#L554)

***

### width

```ts
width: number = 650;
```

Defined in: [src/components/SpatialProfiler/SpatialProfilerComponent.tsx:46](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/components/SpatialProfiler/SpatialProfilerComponent.tsx#L46)

## Accessors

### exportHeader

#### Get Signature

```ts
get exportHeader(): string[];
```

Defined in: [src/components/SpatialProfiler/SpatialProfilerComponent.tsx:279](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/components/SpatialProfiler/SpatialProfilerComponent.tsx#L279)

##### Returns

`string`\[]

***

### frame

#### Get Signature

```ts
get frame(): FrameStore | undefined;
```

Defined in: [src/components/SpatialProfiler/SpatialProfilerComponent.tsx:69](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/components/SpatialProfiler/SpatialProfilerComponent.tsx#L69)

##### Returns

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md) | `undefined`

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

Defined in: [src/components/SpatialProfiler/SpatialProfilerComponent.tsx:288](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/components/SpatialProfiler/SpatialProfilerComponent.tsx#L288)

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

Defined in: [src/components/SpatialProfiler/SpatialProfilerComponent.tsx:299](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/components/SpatialProfiler/SpatialProfilerComponent.tsx#L299)

##### Returns

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md) | `null`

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

Defined in: [src/components/SpatialProfiler/SpatialProfilerComponent.tsx:77](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/components/SpatialProfiler/SpatialProfilerComponent.tsx#L77)

##### Returns

\| \{
`fullResolutionValues`: [`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[];
`smoothingValues`: [`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[];
`values`: [`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[];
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

Defined in: [src/components/SpatialProfiler/SpatialProfilerComponent.tsx:306](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/components/SpatialProfiler/SpatialProfilerComponent.tsx#L306)

##### Returns

\| \{
`infoWCS`: `any`;
`posImageSpace`: [`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md);
`posWCS`: `any`;
`precision`: [`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md);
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

Defined in: [src/components/SpatialProfiler/SpatialProfilerComponent.tsx:57](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/components/SpatialProfiler/SpatialProfilerComponent.tsx#L57)

##### Returns

\| [`SpatialProfileStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/SpatialProfileStore.md)
\| `undefined`

***

### widgetStore

#### Get Signature

```ts
get widgetStore(): SpatialProfileWidgetStore;
```

Defined in: [src/components/SpatialProfiler/SpatialProfilerComponent.tsx:53](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/components/SpatialProfiler/SpatialProfilerComponent.tsx#L53)

##### Returns

[`SpatialProfileWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/SpatialProfileWidgetStore.md)

***

### WidgetConfig

#### Get Signature

```ts
get static WidgetConfig(): DefaultWidgetConfig;
```

Defined in: [src/components/SpatialProfiler/SpatialProfilerComponent.tsx:27](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/components/SpatialProfiler/SpatialProfilerComponent.tsx#L27)

##### Returns

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/DefaultWidgetConfig.md)

## Methods

### componentWillUnmount()

```ts
componentWillUnmount(): void;
```

Defined in: [src/components/SpatialProfiler/SpatialProfilerComponent.tsx:383](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/components/SpatialProfiler/SpatialProfilerComponent.tsx#L383)

#### Returns

`void`

***

### render()

```ts
render(): any;
```

Defined in: [src/components/SpatialProfiler/SpatialProfilerComponent.tsx:558](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/components/SpatialProfiler/SpatialProfilerComponent.tsx#L558)

#### Returns

`any`
