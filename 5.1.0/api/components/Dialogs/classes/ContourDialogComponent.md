> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: ContourDialogComponent

Defined in: components/Dialogs/ContourDialog/ContourDialogComponent.tsx:33

## Extends

- `unknown`

## Constructors

### Constructor

```ts
new ContourDialogComponent(props): ContourDialogComponent;
```

Defined in: components/Dialogs/ContourDialog/ContourDialogComponent.tsx:49

#### Parameters

##### props

###### appStore

[`AppStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/AppStore.md)

#### Returns

`ContourDialogComponent`

#### Overrides

`React.Component.constructor`

## Properties

### currentTab

```ts
currentTab: ContourDialogTabs = ContourDialogTabs.Levels;
```

Defined in: components/Dialogs/ContourDialog/ContourDialogComponent.tsx:35

***

### levels

```ts
levels: number[];
```

Defined in: components/Dialogs/ContourDialog/ContourDialogComponent.tsx:36

***

### showCubeHistogramAlert

```ts
showCubeHistogramAlert: boolean;
```

Defined in: components/Dialogs/ContourDialog/ContourDialogComponent.tsx:34

***

### smoothingFactor

```ts
smoothingFactor: number;
```

Defined in: components/Dialogs/ContourDialog/ContourDialogComponent.tsx:38

***

### smoothingMode

```ts
smoothingMode: SmoothingMode;
```

Defined in: components/Dialogs/ContourDialog/ContourDialogComponent.tsx:37

## Accessors

### contourConfigChanged

#### Get Signature

```ts
get contourConfigChanged(): boolean;
```

Defined in: components/Dialogs/ContourDialog/ContourDialogComponent.tsx:98

##### Returns

`boolean`

***

### plotData

#### Get Signature

```ts
get plotData(): object;
```

Defined in: components/Dialogs/ContourDialog/ContourDialogComponent.tsx:119

##### Returns

`object`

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

###### yMin

```ts
yMin: number;
```

## Methods

### componentDidUpdate()

```ts
componentDidUpdate(): void;
```

Defined in: components/Dialogs/ContourDialog/ContourDialogComponent.tsx:89

#### Returns

`void`

***

### render()

```ts
render(): any;
```

Defined in: components/Dialogs/ContourDialog/ContourDialogComponent.tsx:278

#### Returns

`any`

***

### setDefaultContourParameters()

```ts
setDefaultContourParameters(): void;
```

Defined in: components/Dialogs/ContourDialog/ContourDialogComponent.tsx:75

#### Returns

`void`
