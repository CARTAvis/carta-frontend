> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: ChannelMapOuterOverlayStore

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1931](https://github.com/CARTAvis/carta-frontend/blob/3cae583482a582777ccbc3c74aec4c289d5ba650/src/stores/OverlayStore/OverlayStore.ts#L1931)

The overlay configuration for the outer part of a frame in channel map mode in the image view widget.

## Extends

- [`ImageViewOverlayStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/ImageViewOverlayStore.md)

## Constructors

### Constructor

```ts
new ChannelMapOuterOverlayStore(): ChannelMapOuterOverlayStore;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1824](https://github.com/CARTAvis/carta-frontend/blob/3cae583482a582777ccbc3c74aec4c289d5ba650/src/stores/OverlayStore/OverlayStore.ts#L1824)

#### Returns

`ChannelMapOuterOverlayStore`

#### Inherited from

[`ImageViewOverlayStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/ImageViewOverlayStore.md).[`constructor`](https://cartavis.org/carta-frontend/next/api/stores/classes/ImageViewOverlayStore.md#constructor)

## Accessors

### fullViewHeight

#### Get Signature

```ts
get fullViewHeight(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1834](https://github.com/CARTAvis/carta-frontend/blob/3cae583482a582777ccbc3c74aec4c289d5ba650/src/stores/OverlayStore/OverlayStore.ts#L1834)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1829](https://github.com/CARTAvis/carta-frontend/blob/3cae583482a582777ccbc3c74aec4c289d5ba650/src/stores/OverlayStore/OverlayStore.ts#L1829)

The width of the entire widget on which the overlay is displayed.

##### Returns

`number`

#### Inherited from

[`ImageViewOverlayStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/ImageViewOverlayStore.md).[`fullViewWidth`](https://cartavis.org/carta-frontend/next/api/stores/classes/ImageViewOverlayStore.md#fullviewwidth)

***

### minSize

#### Get Signature

```ts
get minSize(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1861](https://github.com/CARTAvis/carta-frontend/blob/3cae583482a582777ccbc3c74aec4c289d5ba650/src/stores/OverlayStore/OverlayStore.ts#L1861)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1866](https://github.com/CARTAvis/carta-frontend/blob/3cae583482a582777ccbc3c74aec4c289d5ba650/src/stores/OverlayStore/OverlayStore.ts#L1866)

The space between the edges of the overlay canvas and the raster tile canvas (the area outside the border).

##### Returns

[`Padding`](https://cartavis.org/carta-frontend/next/api/stores/classes/Padding.md)

#### Inherited from

[`ImageViewOverlayStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/ImageViewOverlayStore.md).[`padding`](https://cartavis.org/carta-frontend/next/api/stores/classes/ImageViewOverlayStore.md#padding)

***

### renderHeight

#### Get Signature

```ts
get renderHeight(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1855](https://github.com/CARTAvis/carta-frontend/blob/3cae583482a582777ccbc3c74aec4c289d5ba650/src/stores/OverlayStore/OverlayStore.ts#L1855)

The height of the raster tile canvas (the area inside the border).

##### Returns

`number`

#### Inherited from

[`ImageViewOverlayStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/ImageViewOverlayStore.md).[`renderHeight`](https://cartavis.org/carta-frontend/next/api/stores/classes/ImageViewOverlayStore.md#renderheight)

***

### renderWidth

#### Get Signature

```ts
get renderWidth(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1849](https://github.com/CARTAvis/carta-frontend/blob/3cae583482a582777ccbc3c74aec4c289d5ba650/src/stores/OverlayStore/OverlayStore.ts#L1849)

The width of the raster tile canvas (the area inside the border).

##### Returns

`number`

#### Inherited from

[`ImageViewOverlayStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/ImageViewOverlayStore.md).[`renderWidth`](https://cartavis.org/carta-frontend/next/api/stores/classes/ImageViewOverlayStore.md#renderwidth)

***

### viewHeight

#### Get Signature

```ts
get viewHeight(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1844](https://github.com/CARTAvis/carta-frontend/blob/3cae583482a582777ccbc3c74aec4c289d5ba650/src/stores/OverlayStore/OverlayStore.ts#L1844)

The height of the overlay canvas.

##### Returns

`number`

#### Inherited from

[`ImageViewOverlayStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/ImageViewOverlayStore.md).[`viewHeight`](https://cartavis.org/carta-frontend/next/api/stores/classes/ImageViewOverlayStore.md#viewheight)

***

### viewWidth

#### Get Signature

```ts
get viewWidth(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1839](https://github.com/CARTAvis/carta-frontend/blob/3cae583482a582777ccbc3c74aec4c289d5ba650/src/stores/OverlayStore/OverlayStore.ts#L1839)

The width of the overlay canvas.

##### Returns

`number`

#### Inherited from

[`ImageViewOverlayStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/ImageViewOverlayStore.md).[`viewWidth`](https://cartavis.org/carta-frontend/next/api/stores/classes/ImageViewOverlayStore.md#viewwidth)

## Methods

### defaultStyleString()

```ts
defaultStyleString(frame?): ASTSettingsString;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1875](https://github.com/CARTAvis/carta-frontend/blob/3cae583482a582777ccbc3c74aec4c289d5ba650/src/stores/OverlayStore/OverlayStore.ts#L1875)

#### Parameters

##### frame?

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)

#### Returns

[`ASTSettingsString`](https://cartavis.org/carta-frontend/next/api/utilities/classes/ASTSettingsString.md)

#### Inherited from

[`ImageViewOverlayStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/ImageViewOverlayStore.md).[`defaultStyleString`](https://cartavis.org/carta-frontend/next/api/stores/classes/ImageViewOverlayStore.md#defaultstylestring)

***

### styleString()

```ts
styleString(frame?): string;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1932](https://github.com/CARTAvis/carta-frontend/blob/3cae583482a582777ccbc3c74aec4c289d5ba650/src/stores/OverlayStore/OverlayStore.ts#L1932)

#### Parameters

##### frame?

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)

#### Returns

`string`

#### Overrides

[`ImageViewOverlayStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/ImageViewOverlayStore.md).[`styleString`](https://cartavis.org/carta-frontend/next/api/stores/classes/ImageViewOverlayStore.md#stylestring)
