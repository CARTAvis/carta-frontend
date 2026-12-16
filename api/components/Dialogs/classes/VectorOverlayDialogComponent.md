> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: VectorOverlayDialogComponent

Defined in: components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:24

## Extends

- `unknown`

## Constructors

### Constructor

```ts
new VectorOverlayDialogComponent(props): VectorOverlayDialogComponent;
```

Defined in: components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:59

#### Parameters

##### props

###### appStore

[`AppStore`](https://cartavis.org/carta-frontend/api/stores/classes/AppStore.md)

#### Returns

`VectorOverlayDialogComponent`

#### Overrides

`React.Component.constructor`

## Properties

### angularSource

```ts
angularSource: VectorOverlaySource = VectorOverlaySource.Current;
```

Defined in: components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:26

***

### currentTab

```ts
currentTab: VectorOverlayDialogTabs = VectorOverlayDialogTabs.Configuration;
```

Defined in: components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:25

***

### intensitySource

```ts
intensitySource: VectorOverlaySource = VectorOverlaySource.Current;
```

Defined in: components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:27

***

### isDebiasing

```ts
isDebiasing: boolean = false;
```

Defined in: components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:35

***

### isFractionalIntensity

```ts
isFractionalIntensity: boolean = false;
```

Defined in: components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:34

***

### isThresholdEnabled

```ts
isThresholdEnabled: boolean = false;
```

Defined in: components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:32

***

### pixelAveraging

```ts
pixelAveraging: number = 1;
```

Defined in: components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:31

Pixel width for boxcar averaging the vector overlay. Must be an integer. 1 means no averaging.

***

### qError

```ts
qError: number = 0;
```

Defined in: components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:36

***

### threshold

```ts
threshold: number = 0;
```

Defined in: components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:33

***

### thresholdOption

```ts
thresholdOption: any;
```

Defined in: components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:38

***

### uError

```ts
uError: number = 0;
```

Defined in: components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:37

***

### MAX_PIXEL_AVERAGING

```ts
readonly static MAX_PIXEL_AVERAGING: 64 = 64;
```

Defined in: components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:47

The maximum pixel width for averaging the vector overlay.

## Accessors

### hasConfigChanged

#### Get Signature

```ts
get hasConfigChanged(): boolean;
```

Defined in: components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:90

##### Returns

`boolean`

## Methods

### componentDidUpdate()

```ts
componentDidUpdate(): void;
```

Defined in: components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:51

#### Returns

`void`

***

### render()

```ts
render(): any;
```

Defined in: components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:274

#### Returns

`any`

***

### setDefaultVectorOverlayParameters()

```ts
setDefaultVectorOverlayParameters(): void;
```

Defined in: components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:65

#### Returns

`void`
