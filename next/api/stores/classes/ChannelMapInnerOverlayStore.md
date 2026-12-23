> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: ChannelMapInnerOverlayStore

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1892](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/OverlayStore/OverlayStore.ts#L1892)

The overlay configuration for the bottom-left channel of a frame in channel map mode in the image view widget.

## Extends

- [`ImageViewOverlayStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/ImageViewOverlayStore.md)

## Constructors

### Constructor

```ts
new ChannelMapInnerOverlayStore(): ChannelMapInnerOverlayStore;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1896](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/OverlayStore/OverlayStore.ts#L1896)

#### Returns

`ChannelMapInnerOverlayStore`

#### Overrides

[`ImageViewOverlayStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/ImageViewOverlayStore.md).[`constructor`](https://cartavis.org/carta-frontend/next/api/stores/classes/ImageViewOverlayStore.md#constructor)

## Accessors

### fullViewHeight

#### Get Signature

```ts
get fullViewHeight(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1779](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/OverlayStore/OverlayStore.ts#L1779)

The height of the entire widget on which the overlay is displayed.

##### Returns

`number`

#### Inherited from

[`ImageViewOverlayStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/ImageViewOverlayStore.md).[`fullViewHeight`](https://cartavis.org/carta-frontend/next/api/stores/classes/ImageViewOverlayStore.md#fullviewheight)

***

### fullViewWidth

#### Get Signature

```ts
get fullViewWidth(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1774](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/OverlayStore/OverlayStore.ts#L1774)

The width of the entire widget on which the overlay is displayed.

##### Returns

`number`

#### Inherited from

[`ImageViewOverlayStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/ImageViewOverlayStore.md).[`fullViewWidth`](https://cartavis.org/carta-frontend/next/api/stores/classes/ImageViewOverlayStore.md#fullviewwidth)

***

### gapX

#### Get Signature

```ts
get gapX(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1948](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/OverlayStore/OverlayStore.ts#L1948)

The horizontal gap between columns. Returns 0 if there's only one column.

##### Returns

`number`

***

### gapY

#### Get Signature

```ts
get gapY(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1956](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/OverlayStore/OverlayStore.ts#L1956)

The vertical gap between rows. Returns 0 if there's only one row.

##### Returns

`number`

***

### minSize

#### Get Signature

```ts
get minSize(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1806](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/OverlayStore/OverlayStore.ts#L1806)

The minimum size between the raster tile canvas width and height (render width and height).

##### Returns

`number`

#### Inherited from

[`ImageViewOverlayStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/ImageViewOverlayStore.md).[`minSize`](https://cartavis.org/carta-frontend/next/api/stores/classes/ImageViewOverlayStore.md#minsize)

***

### padding

#### Get Signature

```ts
get padding(): Padding;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1938](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/OverlayStore/OverlayStore.ts#L1938)

The space between the edges of the overlay canvas and the raster tile canvas (the area outside the border).

##### Returns

[`Padding`](https://cartavis.org/carta-frontend/next/api/stores/classes/Padding.md)

#### Overrides

[`ImageViewOverlayStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/ImageViewOverlayStore.md).[`padding`](https://cartavis.org/carta-frontend/next/api/stores/classes/ImageViewOverlayStore.md#padding)

***

### renderHeight

#### Get Signature

```ts
get renderHeight(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1929](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/OverlayStore/OverlayStore.ts#L1929)

The height of the raster tile canvas (the area inside the border).

##### Returns

`number`

#### Overrides

[`ImageViewOverlayStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/ImageViewOverlayStore.md).[`renderHeight`](https://cartavis.org/carta-frontend/next/api/stores/classes/ImageViewOverlayStore.md#renderheight)

***

### renderWidth

#### Get Signature

```ts
get renderWidth(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1920](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/OverlayStore/OverlayStore.ts#L1920)

The width of the raster tile canvas (the area inside the border).

##### Returns

`number`

#### Overrides

[`ImageViewOverlayStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/ImageViewOverlayStore.md).[`renderWidth`](https://cartavis.org/carta-frontend/next/api/stores/classes/ImageViewOverlayStore.md#renderwidth)

***

### viewHeight

#### Get Signature

```ts
get viewHeight(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1915](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/OverlayStore/OverlayStore.ts#L1915)

The height of the overlay canvas.

##### Returns

`number`

#### Overrides

[`ImageViewOverlayStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/ImageViewOverlayStore.md).[`viewHeight`](https://cartavis.org/carta-frontend/next/api/stores/classes/ImageViewOverlayStore.md#viewheight)

***

### viewWidth

#### Get Signature

```ts
get viewWidth(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1910](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/OverlayStore/OverlayStore.ts#L1910)

The width of the overlay canvas.

##### Returns

`number`

#### Overrides

[`ImageViewOverlayStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/ImageViewOverlayStore.md).[`viewWidth`](https://cartavis.org/carta-frontend/next/api/stores/classes/ImageViewOverlayStore.md#viewwidth)

## Methods

### defaultStyleString()

```ts
defaultStyleString(frame?): ASTSettingsString;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1820](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/OverlayStore/OverlayStore.ts#L1820)

#### Parameters

##### frame?

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)

#### Returns

[`ASTSettingsString`](https://cartavis.org/carta-frontend/next/api/utilities/classes/ASTSettingsString.md)

#### Inherited from

[`ImageViewOverlayStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/ImageViewOverlayStore.md).[`defaultStyleString`](https://cartavis.org/carta-frontend/next/api/stores/classes/ImageViewOverlayStore.md#defaultstylestring)

***

### setMaxGap()

```ts
setMaxGap(maxGap): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1905](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/OverlayStore/OverlayStore.ts#L1905)

Sets the maximum allowed gap. Ensures the value is not negative.

#### Parameters

##### maxGap

`number`

The maximum allowed gap.

#### Returns

`void`

***

### styleString()

```ts
styleString(frame?): string;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1963](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/OverlayStore/OverlayStore.ts#L1963)

#### Parameters

##### frame?

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)

#### Returns

`string`

#### Overrides

[`ImageViewOverlayStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/ImageViewOverlayStore.md).[`styleString`](https://cartavis.org/carta-frontend/next/api/stores/classes/ImageViewOverlayStore.md#stylestring)
