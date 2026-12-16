> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: ChannelMapInnerOverlayStore

Defined in: stores/OverlayStore/OverlayStore.ts:1336

The overlay configuration for the bottom-left channel of a frame in channel map mode in the image view widget.

## Extends

- [`ImageViewOverlayStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/ImageViewOverlayStore.md)

## Constructors

### Constructor

```ts
new ChannelMapInnerOverlayStore(): ChannelMapInnerOverlayStore;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1340

#### Returns

`ChannelMapInnerOverlayStore`

#### Overrides

[`ImageViewOverlayStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/ImageViewOverlayStore.md).[`constructor`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/ImageViewOverlayStore.md#constructor)

## Accessors

### fullViewHeight

#### Get Signature

```ts
get fullViewHeight(): number;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1223

The height of the entire widget on which the overlay is displayed.

##### Returns

`number`

#### Inherited from

[`ImageViewOverlayStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/ImageViewOverlayStore.md).[`fullViewHeight`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/ImageViewOverlayStore.md#fullviewheight)

***

### fullViewWidth

#### Get Signature

```ts
get fullViewWidth(): number;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1218

The width of the entire widget on which the overlay is displayed.

##### Returns

`number`

#### Inherited from

[`ImageViewOverlayStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/ImageViewOverlayStore.md).[`fullViewWidth`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/ImageViewOverlayStore.md#fullviewwidth)

***

### gapX

#### Get Signature

```ts
get gapX(): number;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1392

The horizontal gap between columns. Returns 0 if there's only one column.

##### Returns

`number`

***

### gapY

#### Get Signature

```ts
get gapY(): number;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1400

The vertical gap between rows. Returns 0 if there's only one row.

##### Returns

`number`

***

### minSize

#### Get Signature

```ts
get minSize(): number;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1250

The minimum size between the raster tile canvas width and height (render width and height).

##### Returns

`number`

#### Inherited from

[`ImageViewOverlayStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/ImageViewOverlayStore.md).[`minSize`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/ImageViewOverlayStore.md#minsize)

***

### padding

#### Get Signature

```ts
get padding(): Padding;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1382

The space between the edges of the overlay canvas and the raster tile canvas (the area outside the border).

##### Returns

[`Padding`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/Padding.md)

#### Overrides

[`ImageViewOverlayStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/ImageViewOverlayStore.md).[`padding`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/ImageViewOverlayStore.md#padding)

***

### renderHeight

#### Get Signature

```ts
get renderHeight(): number;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1373

The height of the raster tile canvas (the area inside the border).

##### Returns

`number`

#### Overrides

[`ImageViewOverlayStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/ImageViewOverlayStore.md).[`renderHeight`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/ImageViewOverlayStore.md#renderheight)

***

### renderWidth

#### Get Signature

```ts
get renderWidth(): number;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1364

The width of the raster tile canvas (the area inside the border).

##### Returns

`number`

#### Overrides

[`ImageViewOverlayStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/ImageViewOverlayStore.md).[`renderWidth`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/ImageViewOverlayStore.md#renderwidth)

***

### viewHeight

#### Get Signature

```ts
get viewHeight(): number;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1359

The height of the overlay canvas.

##### Returns

`number`

#### Overrides

[`ImageViewOverlayStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/ImageViewOverlayStore.md).[`viewHeight`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/ImageViewOverlayStore.md#viewheight)

***

### viewWidth

#### Get Signature

```ts
get viewWidth(): number;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1354

The width of the overlay canvas.

##### Returns

`number`

#### Overrides

[`ImageViewOverlayStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/ImageViewOverlayStore.md).[`viewWidth`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/ImageViewOverlayStore.md#viewwidth)

## Methods

### defaultStyleString()

```ts
defaultStyleString(frame?): ASTSettingsString;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1264

#### Parameters

##### frame?

[`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md)

#### Returns

[`ASTSettingsString`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/ASTSettingsString.md)

#### Inherited from

[`ImageViewOverlayStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/ImageViewOverlayStore.md).[`defaultStyleString`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/ImageViewOverlayStore.md#defaultstylestring)

***

### setMaxGap()

```ts
setMaxGap(maxGap): void;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1349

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

Defined in: stores/OverlayStore/OverlayStore.ts:1407

#### Parameters

##### frame?

[`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md)

#### Returns

`string`

#### Overrides

[`ImageViewOverlayStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/ImageViewOverlayStore.md).[`styleString`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/ImageViewOverlayStore.md#stylestring)
