> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: StokesAnalysisComponent

Defined in: [src/components/StokesAnalysis/StokesAnalysisComponent.tsx:50](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/components/StokesAnalysis/StokesAnalysisComponent.tsx#L50)

## Extends

- `unknown`\<[`WidgetProps`](https://cartavis.org/carta-frontend/next/api/stores/classes/WidgetProps.md)>

## Constructors

### Constructor

```ts
new StokesAnalysisComponent(props): StokesAnalysisComponent;
```

Defined in: [src/components/StokesAnalysis/StokesAnalysisComponent.tsx:116](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/components/StokesAnalysis/StokesAnalysisComponent.tsx#L116)

#### Parameters

##### props

[`WidgetProps`](https://cartavis.org/carta-frontend/next/api/stores/classes/WidgetProps.md)

#### Returns

`StokesAnalysisComponent`

#### Overrides

`React.Component<WidgetProps>.constructor`

## Properties

### height

```ts
height: number = 650;
```

Defined in: [src/components/StokesAnalysis/StokesAnalysisComponent.tsx:80](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/components/StokesAnalysis/StokesAnalysisComponent.tsx#L80)

***

### onGraphCursorMoved

```ts
onGraphCursorMoved: any;
```

Defined in: [src/components/StokesAnalysis/StokesAnalysisComponent.tsx:336](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/components/StokesAnalysis/StokesAnalysisComponent.tsx#L336)

***

### onScatterGraphCursorMoved

```ts
onScatterGraphCursorMoved: any;
```

Defined in: [src/components/StokesAnalysis/StokesAnalysisComponent.tsx:340](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/components/StokesAnalysis/StokesAnalysisComponent.tsx#L340)

***

### width

```ts
width: number = 520;
```

Defined in: [src/components/StokesAnalysis/StokesAnalysisComponent.tsx:79](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/components/StokesAnalysis/StokesAnalysisComponent.tsx#L79)

## Accessors

### currentChannelValue

#### Get Signature

```ts
get currentChannelValue(): number | null;
```

Defined in: [src/components/StokesAnalysis/StokesAnalysisComponent.tsx:200](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/components/StokesAnalysis/StokesAnalysisComponent.tsx#L200)

##### Returns

`number` | `null`

***

### exportHeaders

#### Get Signature

```ts
get exportHeaders(): string[];
```

Defined in: [src/components/StokesAnalysis/StokesAnalysisComponent.tsx:102](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/components/StokesAnalysis/StokesAnalysisComponent.tsx#L102)

##### Returns

`string`\[]

***

### exportQUScatterHeaders

#### Get Signature

```ts
get exportQUScatterHeaders(): string[];
```

Defined in: [src/components/StokesAnalysis/StokesAnalysisComponent.tsx:112](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/components/StokesAnalysis/StokesAnalysisComponent.tsx#L112)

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

Defined in: [src/components/StokesAnalysis/StokesAnalysisComponent.tsx:746](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/components/StokesAnalysis/StokesAnalysisComponent.tsx#L746)

##### Returns

\| \{
`iProgress`: `number`;
`paSmoothedValues`: \{
`border`: `Border`;
`dataset`: [`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[];
};
`paValues`: \{
`border`: `Border`;
`dataset`: [`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[];
};
`piSmoothedValues`: \{
`border`: `Border`;
`dataset`: [`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[];
};
`piValues`: \{
`border`: `Border`;
`dataset`: [`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[];
};
`qProgress`: `number`;
`qSmoothedValues`: \{
`border`: `Border`;
`dataset`: [`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[];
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
`dataset`: [`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[];
};
`uProgress`: `number`;
`uSmoothedValues`: \{
`border`: `Border`;
`dataset`: [`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[];
};
`uValues`: \{
`border`: `Border`;
`dataset`: [`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[];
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

Defined in: [src/components/StokesAnalysis/StokesAnalysisComponent.tsx:86](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/components/StokesAnalysis/StokesAnalysisComponent.tsx#L86)

##### Returns

\| [`SpectralProfileStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/SpectralProfileStore.md)
\| `null`

***

### requiredChannelValue

#### Get Signature

```ts
get requiredChannelValue(): number | null;
```

Defined in: [src/components/StokesAnalysis/StokesAnalysisComponent.tsx:212](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/components/StokesAnalysis/StokesAnalysisComponent.tsx#L212)

##### Returns

`number` | `null`

***

### widgetStore

#### Get Signature

```ts
get widgetStore(): StokesAnalysisWidgetStore;
```

Defined in: [src/components/StokesAnalysis/StokesAnalysisComponent.tsx:82](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/components/StokesAnalysis/StokesAnalysisComponent.tsx#L82)

##### Returns

[`StokesAnalysisWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/StokesAnalysisWidgetStore.md)

***

### WidgetConfig

#### Get Signature

```ts
get static WidgetConfig(): DefaultWidgetConfig;
```

Defined in: [src/components/StokesAnalysis/StokesAnalysisComponent.tsx:65](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/components/StokesAnalysis/StokesAnalysisComponent.tsx#L65)

##### Returns

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/DefaultWidgetConfig.md)

## Methods

### componentWillUnmount()

```ts
componentWillUnmount(): void;
```

Defined in: [src/components/StokesAnalysis/StokesAnalysisComponent.tsx:165](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/components/StokesAnalysis/StokesAnalysisComponent.tsx#L165)

#### Returns

`void`

***

### onChannelChanged()

```ts
onChannelChanged(x): void;
```

Defined in: [src/components/StokesAnalysis/StokesAnalysisComponent.tsx:224](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/components/StokesAnalysis/StokesAnalysisComponent.tsx#L224)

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

Defined in: [src/components/StokesAnalysis/StokesAnalysisComponent.tsx:252](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/components/StokesAnalysis/StokesAnalysisComponent.tsx#L252)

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

Defined in: [src/components/StokesAnalysis/StokesAnalysisComponent.tsx:930](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/components/StokesAnalysis/StokesAnalysisComponent.tsx#L930)

#### Returns

`any`
