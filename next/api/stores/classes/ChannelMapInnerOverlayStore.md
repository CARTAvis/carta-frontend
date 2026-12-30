> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: ChannelMapInnerOverlayStore

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1948](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/OverlayStore/OverlayStore.ts#L1948)

The overlay configuration for the bottom-left channel of a frame in channel map mode in the image view widget.

## Extends

- [`ImageViewOverlayStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/ImageViewOverlayStore.md)

## Constructors

### Constructor

```ts
new ChannelMapInnerOverlayStore(): ChannelMapInnerOverlayStore;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1952](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/OverlayStore/OverlayStore.ts#L1952)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1835](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/OverlayStore/OverlayStore.ts#L1835)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1830](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/OverlayStore/OverlayStore.ts#L1830)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:2004](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/OverlayStore/OverlayStore.ts#L2004)

The horizontal gap between columns. Returns 0 if there's only one column.

##### Returns

`number`

***

### gapY

#### Get Signature

```ts
get gapY(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:2012](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/OverlayStore/OverlayStore.ts#L2012)

The vertical gap between rows. Returns 0 if there's only one row.

##### Returns

`number`

***

### minSize

#### Get Signature

```ts
get minSize(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1862](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/OverlayStore/OverlayStore.ts#L1862)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1994](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/OverlayStore/OverlayStore.ts#L1994)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1985](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/OverlayStore/OverlayStore.ts#L1985)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1976](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/OverlayStore/OverlayStore.ts#L1976)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1971](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/OverlayStore/OverlayStore.ts#L1971)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1966](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/OverlayStore/OverlayStore.ts#L1966)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1876](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/OverlayStore/OverlayStore.ts#L1876)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1961](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/OverlayStore/OverlayStore.ts#L1961)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:2019](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/OverlayStore/OverlayStore.ts#L2019)

#### Parameters

##### frame?

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)

#### Returns

`string`

#### Overrides

[`ImageViewOverlayStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/ImageViewOverlayStore.md).[`styleString`](https://cartavis.org/carta-frontend/next/api/stores/classes/ImageViewOverlayStore.md#stylestring)
