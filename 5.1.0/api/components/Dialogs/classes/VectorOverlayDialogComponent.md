> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: VectorOverlayDialogComponent

Defined in: components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:27

## Extends

- `unknown`

## Constructors

### Constructor

```ts
new VectorOverlayDialogComponent(props): VectorOverlayDialogComponent;
```

Defined in: components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:56

#### Parameters

##### props

###### appStore

[`AppStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/AppStore.md)

#### Returns

`VectorOverlayDialogComponent`

#### Overrides

`React.Component.constructor`

## Properties

### angularSource

```ts
angularSource: VectorOverlaySource;
```

Defined in: components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:29

***

### currentTab

```ts
currentTab: VectorOverlayDialogTabs = VectorOverlayDialogTabs.Configuration;
```

Defined in: components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:28

***

### debiasing

```ts
debiasing: boolean;
```

Defined in: components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:36

***

### fractionalIntensity

```ts
fractionalIntensity: boolean;
```

Defined in: components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:35

***

### intensitySource

```ts
intensitySource: VectorOverlaySource;
```

Defined in: components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:30

***

### pixelAveraging

```ts
pixelAveraging: number;
```

Defined in: components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:32

***

### pixelAveragingEnabled

```ts
pixelAveragingEnabled: boolean;
```

Defined in: components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:31

***

### qError

```ts
qError: number;
```

Defined in: components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:37

***

### threshold

```ts
threshold: number;
```

Defined in: components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:34

***

### thresholdEnabled

```ts
thresholdEnabled: boolean;
```

Defined in: components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:33

***

### thresholdOption

```ts
thresholdOption: any;
```

Defined in: components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:39

***

### uError

```ts
uError: number;
```

Defined in: components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:38

## Accessors

### configChanged

#### Get Signature

```ts
get configChanged(): boolean;
```

Defined in: components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:89

##### Returns

`boolean`

## Methods

### componentDidUpdate()

```ts
componentDidUpdate(): void;
```

Defined in: components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:48

#### Returns

`void`

***

### render()

```ts
render(): any;
```

Defined in: components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:253

#### Returns

`any`

***

### setDefaultVectorOverlayParameters()

```ts
setDefaultVectorOverlayParameters(): void;
```

Defined in: components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:62

#### Returns

`void`
