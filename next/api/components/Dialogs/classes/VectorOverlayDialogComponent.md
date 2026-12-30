> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: VectorOverlayDialogComponent

Defined in: [src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:26](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx#L26)

## Extends

- `unknown`

## Constructors

### Constructor

```ts
new VectorOverlayDialogComponent(props): VectorOverlayDialogComponent;
```

Defined in: [src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:68](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx#L68)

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

Defined in: [src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:27](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx#L27)

***

### intensitySource

```ts
intensitySource: VectorOverlaySource = VectorOverlaySource.Current;
```

Defined in: [src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:28](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx#L28)

***

### isDebiasing

```ts
isDebiasing: boolean = false;
```

Defined in: [src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:36](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx#L36)

***

### isFractionalIntensity

```ts
isFractionalIntensity: boolean = false;
```

Defined in: [src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:35](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx#L35)

***

### isThresholdEnabled

```ts
isThresholdEnabled: boolean = false;
```

Defined in: [src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:33](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx#L33)

***

### pixelAveraging

```ts
pixelAveraging: number = 1;
```

Defined in: [src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:32](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx#L32)

Pixel width for boxcar averaging the vector overlay. Must be an integer. 1 means no averaging.

***

### qError

```ts
qError: number = 0;
```

Defined in: [src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:37](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx#L37)

***

### threshold

```ts
threshold: number = 0;
```

Defined in: [src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:34](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx#L34)

***

### thresholdOption

```ts
thresholdOption: any;
```

Defined in: [src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:39](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx#L39)

***

### uError

```ts
uError: number = 0;
```

Defined in: [src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:38](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx#L38)

***

### MAX_PIXEL_AVERAGING

```ts
readonly static MAX_PIXEL_AVERAGING: 64 = 64;
```

Defined in: [src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:48](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx#L48)

The maximum pixel width for averaging the vector overlay.

## Accessors

### hasConfigChanged

#### Get Signature

```ts
get hasConfigChanged(): boolean;
```

Defined in: [src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:234](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx#L234)

##### Returns

`boolean`

## Methods

### componentDidUpdate()

```ts
componentDidUpdate(): void;
```

Defined in: [src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:54](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx#L54)

#### Returns

`void`

***

### componentWillUnmount()

```ts
componentWillUnmount(): void;
```

Defined in: [src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:61](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx#L61)

#### Returns

`void`

***

### render()

```ts
render(): any;
```

Defined in: [src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:390](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx#L390)

#### Returns

`any`

***

### setDefaultVectorOverlayParameters()

```ts
setDefaultVectorOverlayParameters(): void;
```

Defined in: [src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx:98](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/components/Dialogs/VectorOverlayDialog/VectorOverlayDialogComponent.tsx#L98)

#### Returns

`void`
