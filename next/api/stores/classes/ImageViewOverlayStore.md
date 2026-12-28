> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: ImageViewOverlayStore

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1823](https://github.com/CARTAvis/carta-frontend/blob/5f8f8adbab9086ced3977bc4f2021c7e5ad2f3f3/src/stores/OverlayStore/OverlayStore.ts#L1823)

The overlay configuration for a frame in the image view widget.

## Extended by

- [`PvPreviewOverlayStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/PvPreviewOverlayStore.md)
- [`ChannelMapOuterOverlayStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/ChannelMapOuterOverlayStore.md)
- [`ChannelMapInnerOverlayStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/ChannelMapInnerOverlayStore.md)

## Constructors

### Constructor

```ts
new ImageViewOverlayStore(): ImageViewOverlayStore;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1824](https://github.com/CARTAvis/carta-frontend/blob/5f8f8adbab9086ced3977bc4f2021c7e5ad2f3f3/src/stores/OverlayStore/OverlayStore.ts#L1824)

#### Returns

`ImageViewOverlayStore`

## Accessors

### fullViewHeight

#### Get Signature

```ts
get fullViewHeight(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1834](https://github.com/CARTAvis/carta-frontend/blob/5f8f8adbab9086ced3977bc4f2021c7e5ad2f3f3/src/stores/OverlayStore/OverlayStore.ts#L1834)

The height of the entire widget on which the overlay is displayed.

##### Returns

`number`

***

### fullViewWidth

#### Get Signature

```ts
get fullViewWidth(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1829](https://github.com/CARTAvis/carta-frontend/blob/5f8f8adbab9086ced3977bc4f2021c7e5ad2f3f3/src/stores/OverlayStore/OverlayStore.ts#L1829)

The width of the entire widget on which the overlay is displayed.

##### Returns

`number`

***

### minSize

#### Get Signature

```ts
get minSize(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1861](https://github.com/CARTAvis/carta-frontend/blob/5f8f8adbab9086ced3977bc4f2021c7e5ad2f3f3/src/stores/OverlayStore/OverlayStore.ts#L1861)

The minimum size between the raster tile canvas width and height (render width and height).

##### Returns

`number`

***

### padding

#### Get Signature

```ts
get padding(): Padding;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1866](https://github.com/CARTAvis/carta-frontend/blob/5f8f8adbab9086ced3977bc4f2021c7e5ad2f3f3/src/stores/OverlayStore/OverlayStore.ts#L1866)

The space between the edges of the overlay canvas and the raster tile canvas (the area outside the border).

##### Returns

[`Padding`](https://cartavis.org/carta-frontend/next/api/stores/classes/Padding.md)

***

### renderHeight

#### Get Signature

```ts
get renderHeight(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1855](https://github.com/CARTAvis/carta-frontend/blob/5f8f8adbab9086ced3977bc4f2021c7e5ad2f3f3/src/stores/OverlayStore/OverlayStore.ts#L1855)

The height of the raster tile canvas (the area inside the border).

##### Returns

`number`

***

### renderWidth

#### Get Signature

```ts
get renderWidth(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1849](https://github.com/CARTAvis/carta-frontend/blob/5f8f8adbab9086ced3977bc4f2021c7e5ad2f3f3/src/stores/OverlayStore/OverlayStore.ts#L1849)

The width of the raster tile canvas (the area inside the border).

##### Returns

`number`

***

### viewHeight

#### Get Signature

```ts
get viewHeight(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1844](https://github.com/CARTAvis/carta-frontend/blob/5f8f8adbab9086ced3977bc4f2021c7e5ad2f3f3/src/stores/OverlayStore/OverlayStore.ts#L1844)

The height of the overlay canvas.

##### Returns

`number`

***

### viewWidth

#### Get Signature

```ts
get viewWidth(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1839](https://github.com/CARTAvis/carta-frontend/blob/5f8f8adbab9086ced3977bc4f2021c7e5ad2f3f3/src/stores/OverlayStore/OverlayStore.ts#L1839)

The width of the overlay canvas.

##### Returns

`number`

## Methods

### defaultStyleString()

```ts
defaultStyleString(frame?): ASTSettingsString;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1875](https://github.com/CARTAvis/carta-frontend/blob/5f8f8adbab9086ced3977bc4f2021c7e5ad2f3f3/src/stores/OverlayStore/OverlayStore.ts#L1875)

#### Parameters

##### frame?

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)

#### Returns

[`ASTSettingsString`](https://cartavis.org/carta-frontend/next/api/utilities/classes/ASTSettingsString.md)

***

### styleString()

```ts
styleString(frame?): string;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1895](https://github.com/CARTAvis/carta-frontend/blob/5f8f8adbab9086ced3977bc4f2021c7e5ad2f3f3/src/stores/OverlayStore/OverlayStore.ts#L1895)

#### Parameters

##### frame?

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)

#### Returns

`string`
