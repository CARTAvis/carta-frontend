> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: ImageViewOverlayStore

Defined in: stores/OverlayStore/OverlayStore.ts:1046

The overlay configuration for a frame in the image view widget.

## Extended by

- [`PvPreviewOverlayStore`](https://cartavis.org/carta-frontend/api/stores/classes/PvPreviewOverlayStore.md)
- [`ChannelMapOuterOverlayStore`](https://cartavis.org/carta-frontend/api/stores/classes/ChannelMapOuterOverlayStore.md)
- [`ChannelMapInnerOverlayStore`](https://cartavis.org/carta-frontend/api/stores/classes/ChannelMapInnerOverlayStore.md)

## Constructors

### Constructor

```ts
new ImageViewOverlayStore(): ImageViewOverlayStore;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1047

#### Returns

`ImageViewOverlayStore`

## Accessors

### fullViewHeight

#### Get Signature

```ts
get fullViewHeight(): number;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1057

The height of the entire widget on which the overlay is displayed.

##### Returns

`number`

***

### fullViewWidth

#### Get Signature

```ts
get fullViewWidth(): number;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1052

The width of the entire widget on which the overlay is displayed.

##### Returns

`number`

***

### minSize

#### Get Signature

```ts
get minSize(): number;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1084

The minimum size between the raster tile canvas width and height (render width and height).

##### Returns

`number`

***

### padding

#### Get Signature

```ts
get padding(): Padding;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1089

The space between the edges of the overlay canvas and the raster tile canvas (the area outside the border).

##### Returns

[`Padding`](https://cartavis.org/carta-frontend/api/stores/classes/Padding.md)

***

### renderHeight

#### Get Signature

```ts
get renderHeight(): number;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1078

The height of the raster tile canvas (the area inside the border).

##### Returns

`number`

***

### renderWidth

#### Get Signature

```ts
get renderWidth(): number;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1072

The width of the raster tile canvas (the area inside the border).

##### Returns

`number`

***

### viewHeight

#### Get Signature

```ts
get viewHeight(): number;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1067

The height of the overlay canvas.

##### Returns

`number`

***

### viewWidth

#### Get Signature

```ts
get viewWidth(): number;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1062

The width of the overlay canvas.

##### Returns

`number`

## Methods

### defaultStyleString()

```ts
defaultStyleString(frame?): ASTSettingsString;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1098

#### Parameters

##### frame?

[`FrameStore`](https://cartavis.org/carta-frontend/api/stores/classes/FrameStore.md)

#### Returns

[`ASTSettingsString`](https://cartavis.org/carta-frontend/api/utilities/classes/ASTSettingsString.md)

***

### styleString()

```ts
styleString(frame?): string;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1118

#### Parameters

##### frame?

[`FrameStore`](https://cartavis.org/carta-frontend/api/stores/classes/FrameStore.md)

#### Returns

`string`
