> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: StokesAnalysisComponent

Defined in: components/StokesAnalysis/StokesAnalysisComponent.tsx:27

## Extends

- `unknown`\<[`WidgetProps`](https://cartavis.org/carta-frontend/api/stores/classes/WidgetProps.md)>

## Constructors

### Constructor

```ts
new StokesAnalysisComponent(props): StokesAnalysisComponent;
```

Defined in: components/StokesAnalysis/StokesAnalysisComponent.tsx:100

#### Parameters

##### props

[`WidgetProps`](https://cartavis.org/carta-frontend/api/stores/classes/WidgetProps.md)

#### Returns

`StokesAnalysisComponent`

#### Overrides

`React.Component<WidgetProps>.constructor`

## Properties

### height

```ts
height: number = 650;
```

Defined in: components/StokesAnalysis/StokesAnalysisComponent.tsx:56

***

### onGraphCursorMoved

```ts
onGraphCursorMoved: any;
```

Defined in: components/StokesAnalysis/StokesAnalysisComponent.tsx:296

***

### onScatterGraphCursorMoved

```ts
onScatterGraphCursorMoved: any;
```

Defined in: components/StokesAnalysis/StokesAnalysisComponent.tsx:300

***

### width

```ts
width: number = 520;
```

Defined in: components/StokesAnalysis/StokesAnalysisComponent.tsx:55

## Accessors

### currentChannelValue

#### Get Signature

```ts
get currentChannelValue(): number | null;
```

Defined in: components/StokesAnalysis/StokesAnalysisComponent.tsx:174

##### Returns

`number` | `null`

***

### exportHeaders

#### Get Signature

```ts
get exportHeaders(): string[];
```

Defined in: components/StokesAnalysis/StokesAnalysisComponent.tsx:86

##### Returns

`string`\[]

***

### exportQUScatterHeaders

#### Get Signature

```ts
get exportQUScatterHeaders(): string[];
```

Defined in: components/StokesAnalysis/StokesAnalysisComponent.tsx:96

##### Returns

`string`\[]

***

### plotData

#### Get Signature

```ts
get plotData(): 
  | {
  iProgress: number;
  paSmoothedValues: {
     border: Border;
     dataset: Point2D[];
  };
  paValues: {
     border: Border;
     dataset: Point2D[];
  };
  piSmoothedValues: {
     border: Border;
     dataset: Point2D[];
  };
  piValues: {
     border: Border;
     dataset: Point2D[];
  };
  qProgress: number;
  qSmoothedValues: {
     border: Border;
     dataset: Point2D[];
  };
  quSmoothedValues: {
     border: Border;
     dataset: Point3D[];
  };
  quValues: {
     border: Border;
     dataset: Point3D[];
  };
  qValues: {
     border: Border;
     dataset: Point2D[];
  };
  uProgress: number;
  uSmoothedValues: {
     border: Border;
     dataset: Point2D[];
  };
  uValues: {
     border: Border;
     dataset: Point2D[];
  };
}
  | null;
```

Defined in: components/StokesAnalysis/StokesAnalysisComponent.tsx:691

##### Returns

\| \{
`iProgress`: `number`;
`paSmoothedValues`: \{
`border`: `Border`;
`dataset`: [`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)\[];
};
`paValues`: \{
`border`: `Border`;
`dataset`: [`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)\[];
};
`piSmoothedValues`: \{
`border`: `Border`;
`dataset`: [`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)\[];
};
`piValues`: \{
`border`: `Border`;
`dataset`: [`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)\[];
};
`qProgress`: `number`;
`qSmoothedValues`: \{
`border`: `Border`;
`dataset`: [`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)\[];
};
`quSmoothedValues`: \{
`border`: `Border`;
`dataset`: `Point3D`\[];
};
`quValues`: \{
`border`: `Border`;
`dataset`: `Point3D`\[];
};
`qValues`: \{
`border`: `Border`;
`dataset`: [`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)\[];
};
`uProgress`: `number`;
`uSmoothedValues`: \{
`border`: `Border`;
`dataset`: [`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)\[];
};
`uValues`: \{
`border`: `Border`;
`dataset`: [`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)\[];
};
}
\| `null`

***

### profileStore

#### Get Signature

```ts
get profileStore(): 
  | SpectralProfileStore
  | null;
```

Defined in: components/StokesAnalysis/StokesAnalysisComponent.tsx:70

##### Returns

\| [`SpectralProfileStore`](https://cartavis.org/carta-frontend/api/stores/classes/SpectralProfileStore.md)
\| `null`

***

### requiredChannelValue

#### Get Signature

```ts
get requiredChannelValue(): number | null;
```

Defined in: components/StokesAnalysis/StokesAnalysisComponent.tsx:186

##### Returns

`number` | `null`

***

### widgetStore

#### Get Signature

```ts
get widgetStore(): StokesAnalysisWidgetStore;
```

Defined in: components/StokesAnalysis/StokesAnalysisComponent.tsx:58

##### Returns

[`StokesAnalysisWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/StokesAnalysisWidgetStore.md)

***

### WidgetConfig

#### Get Signature

```ts
get static WidgetConfig(): DefaultWidgetConfig;
```

Defined in: components/StokesAnalysis/StokesAnalysisComponent.tsx:41

##### Returns

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/api/models/interfaces/DefaultWidgetConfig.md)

## Methods

### componentWillUnmount()

```ts
componentWillUnmount(): void;
```

Defined in: components/StokesAnalysis/StokesAnalysisComponent.tsx:145

#### Returns

`void`

***

### onChannelChanged()

```ts
onChannelChanged(x): void;
```

Defined in: components/StokesAnalysis/StokesAnalysisComponent.tsx:198

#### Parameters

##### x

`number`

#### Returns

`void`

***

### onScatterChannelChanged()

```ts
onScatterChannelChanged(
   x, 
   y, 
   data
): void;
```

Defined in: components/StokesAnalysis/StokesAnalysisComponent.tsx:226

#### Parameters

##### x

`number`

##### y

`number`

##### data

`Point3D`\[]

#### Returns

`void`

***

### render()

```ts
render(): any;
```

Defined in: components/StokesAnalysis/StokesAnalysisComponent.tsx:874

#### Returns

`any`
