> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: VectorOverlayDialogComponent

Defined in: [src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:30](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx#L30)

## Extends

- `unknown`

## Constructors

### Constructor

```ts
new VectorOverlayDialogComponent(props): VectorOverlayDialogComponent;
```

Defined in: [src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:72](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx#L72)

#### Parameters

##### props

###### appStore

[`AppStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/AppStore.md)

#### Returns

`VectorOverlayDialogComponent`

#### Overrides

`React.Component.constructor`

## Properties

### angularSource

```ts
angularSource: VectorOverlaySource = VectorOverlaySource.Current;
```

Defined in: [src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:31](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx#L31)

***

### intensitySource

```ts
intensitySource: VectorOverlaySource = VectorOverlaySource.Current;
```

Defined in: [src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:32](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx#L32)

***

### isDebiasing

```ts
isDebiasing: boolean = false;
```

Defined in: [src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:40](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx#L40)

***

### isFractionalIntensity

```ts
isFractionalIntensity: boolean = false;
```

Defined in: [src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:39](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx#L39)

***

### isThresholdEnabled

```ts
isThresholdEnabled: boolean = false;
```

Defined in: [src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:37](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx#L37)

***

### pixelAveraging

```ts
pixelAveraging: number = 1;
```

Defined in: [src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:36](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx#L36)

Pixel width for boxcar averaging the vector overlay. Must be an integer. 1 means no averaging.

***

### qError

```ts
qError: number = 0;
```

Defined in: [src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:41](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx#L41)

***

### threshold

```ts
threshold: number = 0;
```

Defined in: [src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:38](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx#L38)

***

### thresholdOption

```ts
thresholdOption: any;
```

Defined in: [src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:43](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx#L43)

***

### uError

```ts
uError: number = 0;
```

Defined in: [src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:42](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx#L42)

***

### MAX_PIXEL_AVERAGING

```ts
readonly static MAX_PIXEL_AVERAGING: 64 = 64;
```

Defined in: [src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:52](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx#L52)

The maximum pixel width for averaging the vector overlay.

## Accessors

### hasConfigChanged

#### Get Signature

```ts
get hasConfigChanged(): boolean;
```

Defined in: [src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:238](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx#L238)

##### Returns

`boolean`

## Methods

### componentDidUpdate()

```ts
componentDidUpdate(): void;
```

Defined in: [src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:58](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx#L58)

#### Returns

`void`

***

### componentWillUnmount()

```ts
componentWillUnmount(): void;
```

Defined in: [src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:65](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx#L65)

#### Returns

`void`

***

### render()

```ts
render(): any;
```

Defined in: [src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:422](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx#L422)

#### Returns

`any`

***

### setDefaultVectorOverlayParameters()

```ts
setDefaultVectorOverlayParameters(): void;
```

Defined in: [src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:102](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx#L102)

#### Returns

`void`
