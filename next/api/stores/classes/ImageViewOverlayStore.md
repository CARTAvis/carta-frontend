> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: ImageViewOverlayStore

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1824](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1824)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1825](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1825)

#### Returns

`ImageViewOverlayStore`

## Accessors

### fullViewHeight

#### Get Signature

```ts
get fullViewHeight(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1835](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1835)

The height of the entire widget on which the overlay is displayed.

##### Returns

`number`

***

### fullViewWidth

#### Get Signature

```ts
get fullViewWidth(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1830](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1830)

The width of the entire widget on which the overlay is displayed.

##### Returns

`number`

***

### minSize

#### Get Signature

```ts
get minSize(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1862](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1862)

The minimum size between the raster tile canvas width and height (render width and height).

##### Returns

`number`

***

### padding

#### Get Signature

```ts
get padding(): Padding;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1867](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1867)

The space between the edges of the overlay canvas and the raster tile canvas (the area outside the border).

##### Returns

[`Padding`](https://cartavis.org/carta-frontend/next/api/stores/classes/Padding.md)

***

### renderHeight

#### Get Signature

```ts
get renderHeight(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1856](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1856)

The height of the raster tile canvas (the area inside the border).

##### Returns

`number`

***

### renderWidth

#### Get Signature

```ts
get renderWidth(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1850](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1850)

The width of the raster tile canvas (the area inside the border).

##### Returns

`number`

***

### viewHeight

#### Get Signature

```ts
get viewHeight(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1845](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1845)

The height of the overlay canvas.

##### Returns

`number`

***

### viewWidth

#### Get Signature

```ts
get viewWidth(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1840](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1840)

The width of the overlay canvas.

##### Returns

`number`

## Methods

### defaultStyleString()

```ts
defaultStyleString(frame?): ASTSettingsString;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1876](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1876)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1896](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1896)

#### Parameters

##### frame?

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)

#### Returns

`string`
