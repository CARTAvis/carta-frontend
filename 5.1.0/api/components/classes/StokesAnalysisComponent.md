> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: StokesAnalysisComponent

Defined in: components/StokesAnalysis/StokesAnalysisComponent.tsx:26

## Extends

- `unknown`\<[`WidgetProps`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/WidgetProps.md)>

## Constructors

### Constructor

```ts
new StokesAnalysisComponent(props): StokesAnalysisComponent;
```

Defined in: components/StokesAnalysis/StokesAnalysisComponent.tsx:91

#### Parameters

##### props

[`WidgetProps`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/WidgetProps.md)

#### Returns

`StokesAnalysisComponent`

#### Overrides

`React.Component<WidgetProps>.constructor`

## Properties

### height

```ts
height: number;
```

Defined in: components/StokesAnalysis/StokesAnalysisComponent.tsx:53

***

### onGraphCursorMoved

```ts
onGraphCursorMoved: any;
```

Defined in: components/StokesAnalysis/StokesAnalysisComponent.tsx:276

***

### onScatterGraphCursorMoved

```ts
onScatterGraphCursorMoved: any;
```

Defined in: components/StokesAnalysis/StokesAnalysisComponent.tsx:280

***

### width

```ts
width: number;
```

Defined in: components/StokesAnalysis/StokesAnalysisComponent.tsx:52

## Accessors

### currentChannelValue

#### Get Signature

```ts
get currentChannelValue(): number;
```

Defined in: components/StokesAnalysis/StokesAnalysisComponent.tsx:154

##### Returns

`number`

***

### exportHeaders

#### Get Signature

```ts
get exportHeaders(): string[];
```

Defined in: components/StokesAnalysis/StokesAnalysisComponent.tsx:80

##### Returns

`string`\[]

***

### exportQUScatterHeaders

#### Get Signature

```ts
get exportQUScatterHeaders(): string[];
```

Defined in: components/StokesAnalysis/StokesAnalysisComponent.tsx:87

##### Returns

`string`\[]

***

### plotData

#### Get Signature

```ts
get plotData(): object;
```

Defined in: components/StokesAnalysis/StokesAnalysisComponent.tsx:661

##### Returns

`object`

###### iProgress

```ts
iProgress: number;
```

###### paSmoothedValues

```ts
paSmoothedValues: object;
```

###### paSmoothedValues.border

```ts
border: Border;
```

###### paSmoothedValues.dataset

```ts
dataset: Point2D[];
```

###### paValues

```ts
paValues: object;
```

###### paValues.border

```ts
border: Border;
```

###### paValues.dataset

```ts
dataset: Point2D[];
```

###### piSmoothedValues

```ts
piSmoothedValues: object;
```

###### piSmoothedValues.border

```ts
border: Border;
```

###### piSmoothedValues.dataset

```ts
dataset: Point2D[];
```

###### piValues

```ts
piValues: object;
```

###### piValues.border

```ts
border: Border;
```

###### piValues.dataset

```ts
dataset: Point2D[];
```

###### qProgress

```ts
qProgress: number;
```

###### qSmoothedValues

```ts
qSmoothedValues: object;
```

###### qSmoothedValues.border

```ts
border: Border;
```

###### qSmoothedValues.dataset

```ts
dataset: Point2D[];
```

###### quSmoothedValues

```ts
quSmoothedValues: object;
```

###### quSmoothedValues.border

```ts
border: Border;
```

###### quSmoothedValues.dataset

```ts
dataset: object[];
```

###### quValues

```ts
quValues: object;
```

###### quValues.border

```ts
border: Border;
```

###### quValues.dataset

```ts
dataset: object[];
```

###### qValues

```ts
qValues: object;
```

###### qValues.border

```ts
border: Border;
```

###### qValues.dataset

```ts
dataset: Point2D[];
```

###### uProgress

```ts
uProgress: number;
```

###### uSmoothedValues

```ts
uSmoothedValues: object;
```

###### uSmoothedValues.border

```ts
border: Border;
```

###### uSmoothedValues.dataset

```ts
dataset: Point2D[];
```

###### uValues

```ts
uValues: object;
```

###### uValues.border

```ts
border: Border;
```

###### uValues.dataset

```ts
dataset: Point2D[];
```

***

### profileStore

#### Get Signature

```ts
get profileStore(): SpectralProfileStore;
```

Defined in: components/StokesAnalysis/StokesAnalysisComponent.tsx:67

##### Returns

[`SpectralProfileStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/SpectralProfileStore.md)

***

### requiredChannelValue

#### Get Signature

```ts
get requiredChannelValue(): number;
```

Defined in: components/StokesAnalysis/StokesAnalysisComponent.tsx:166

##### Returns

`number`

***

### widgetStore

#### Get Signature

```ts
get widgetStore(): StokesAnalysisWidgetStore;
```

Defined in: components/StokesAnalysis/StokesAnalysisComponent.tsx:55

##### Returns

[`StokesAnalysisWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/StokesAnalysisWidgetStore.md)

***

### WIDGET_CONFIG

#### Get Signature

```ts
get static WIDGET_CONFIG(): DefaultWidgetConfig;
```

Defined in: components/StokesAnalysis/StokesAnalysisComponent.tsx:38

##### Returns

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/5.1.0/api/stores/interfaces/DefaultWidgetConfig.md)

## Methods

### onChannelChanged()

```ts
onChannelChanged(x): void;
```

Defined in: components/StokesAnalysis/StokesAnalysisComponent.tsx:178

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

Defined in: components/StokesAnalysis/StokesAnalysisComponent.tsx:206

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

Defined in: components/StokesAnalysis/StokesAnalysisComponent.tsx:832

#### Returns

`any`
