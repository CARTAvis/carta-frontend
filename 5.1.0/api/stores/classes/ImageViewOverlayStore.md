> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: ImageViewOverlayStore

Defined in: stores/OverlayStore/OverlayStore.ts:1212

The overlay configuration for a frame in the image view widget.

## Extended by

- [`PvPreviewOverlayStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/PvPreviewOverlayStore.md)
- [`ChannelMapOuterOverlayStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/ChannelMapOuterOverlayStore.md)
- [`ChannelMapInnerOverlayStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/ChannelMapInnerOverlayStore.md)

## Constructors

### Constructor

```ts
new ImageViewOverlayStore(): ImageViewOverlayStore;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1213

#### Returns

`ImageViewOverlayStore`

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

***

### padding

#### Get Signature

```ts
get padding(): Padding;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1255

The space between the edges of the overlay canvas and the raster tile canvas (the area outside the border).

##### Returns

[`Padding`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/Padding.md)

***

### renderHeight

#### Get Signature

```ts
get renderHeight(): number;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1244

The height of the raster tile canvas (the area inside the border).

##### Returns

`number`

***

### renderWidth

#### Get Signature

```ts
get renderWidth(): number;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1238

The width of the raster tile canvas (the area inside the border).

##### Returns

`number`

***

### viewHeight

#### Get Signature

```ts
get viewHeight(): number;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1233

The height of the overlay canvas.

##### Returns

`number`

***

### viewWidth

#### Get Signature

```ts
get viewWidth(): number;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1228

The width of the overlay canvas.

##### Returns

`number`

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

***

### styleString()

```ts
styleString(frame?): string;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1284

#### Parameters

##### frame?

[`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md)

#### Returns

`string`
