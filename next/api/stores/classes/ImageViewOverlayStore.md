> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: ImageViewOverlayStore

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1768](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/OverlayStore/OverlayStore.ts#L1768)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1769](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/OverlayStore/OverlayStore.ts#L1769)

#### Returns

`ImageViewOverlayStore`

## Accessors

### fullViewHeight

#### Get Signature

```ts
get fullViewHeight(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1779](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/OverlayStore/OverlayStore.ts#L1779)

The height of the entire widget on which the overlay is displayed.

##### Returns

`number`

***

### fullViewWidth

#### Get Signature

```ts
get fullViewWidth(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1774](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/OverlayStore/OverlayStore.ts#L1774)

The width of the entire widget on which the overlay is displayed.

##### Returns

`number`

***

### minSize

#### Get Signature

```ts
get minSize(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1806](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/OverlayStore/OverlayStore.ts#L1806)

The minimum size between the raster tile canvas width and height (render width and height).

##### Returns

`number`

***

### padding

#### Get Signature

```ts
get padding(): Padding;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1811](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/OverlayStore/OverlayStore.ts#L1811)

The space between the edges of the overlay canvas and the raster tile canvas (the area outside the border).

##### Returns

[`Padding`](https://cartavis.org/carta-frontend/next/api/stores/classes/Padding.md)

***

### renderHeight

#### Get Signature

```ts
get renderHeight(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1800](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/OverlayStore/OverlayStore.ts#L1800)

The height of the raster tile canvas (the area inside the border).

##### Returns

`number`

***

### renderWidth

#### Get Signature

```ts
get renderWidth(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1794](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/OverlayStore/OverlayStore.ts#L1794)

The width of the raster tile canvas (the area inside the border).

##### Returns

`number`

***

### viewHeight

#### Get Signature

```ts
get viewHeight(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1789](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/OverlayStore/OverlayStore.ts#L1789)

The height of the overlay canvas.

##### Returns

`number`

***

### viewWidth

#### Get Signature

```ts
get viewWidth(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1784](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/OverlayStore/OverlayStore.ts#L1784)

The width of the overlay canvas.

##### Returns

`number`

## Methods

### defaultStyleString()

```ts
defaultStyleString(frame?): ASTSettingsString;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1820](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/OverlayStore/OverlayStore.ts#L1820)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1840](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/OverlayStore/OverlayStore.ts#L1840)

#### Parameters

##### frame?

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)

#### Returns

`string`
