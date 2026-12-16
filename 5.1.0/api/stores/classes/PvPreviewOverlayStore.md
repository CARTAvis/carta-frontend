> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: PvPreviewOverlayStore

Defined in: stores/OverlayStore/OverlayStore.ts:1290

The overlay configuration for a PV preview widget.

## Extends

- [`ImageViewOverlayStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/ImageViewOverlayStore.md)

## Constructors

### Constructor

```ts
new PvPreviewOverlayStore(previewWidgetStore): PvPreviewOverlayStore;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1293

#### Parameters

##### previewWidgetStore

[`PvGeneratorWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/PvGeneratorWidgetStore.md)

#### Returns

`PvPreviewOverlayStore`

#### Overrides

[`ImageViewOverlayStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/ImageViewOverlayStore.md).[`constructor`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/ImageViewOverlayStore.md#constructor)

## Accessors

### fullViewHeight

#### Get Signature

```ts
get fullViewHeight(): number;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1304

The height of the entire widget on which the overlay is displayed.

##### Returns

`number`

#### Overrides

[`ImageViewOverlayStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/ImageViewOverlayStore.md).[`fullViewHeight`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/ImageViewOverlayStore.md#fullviewheight)

***

### fullViewWidth

#### Get Signature

```ts
get fullViewWidth(): number;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1299

The width of the entire widget on which the overlay is displayed.

##### Returns

`number`

#### Overrides

[`ImageViewOverlayStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/ImageViewOverlayStore.md).[`fullViewWidth`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/ImageViewOverlayStore.md#fullviewwidth)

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

Defined in: stores/OverlayStore/OverlayStore.ts:1255

The space between the edges of the overlay canvas and the raster tile canvas (the area outside the border).

##### Returns

[`Padding`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/Padding.md)

#### Inherited from

[`ImageViewOverlayStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/ImageViewOverlayStore.md).[`padding`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/ImageViewOverlayStore.md#padding)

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

#### Inherited from

[`ImageViewOverlayStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/ImageViewOverlayStore.md).[`renderHeight`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/ImageViewOverlayStore.md#renderheight)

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

#### Inherited from

[`ImageViewOverlayStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/ImageViewOverlayStore.md).[`renderWidth`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/ImageViewOverlayStore.md#renderwidth)

***

### viewHeight

#### Get Signature

```ts
get viewHeight(): number;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1314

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

Defined in: stores/OverlayStore/OverlayStore.ts:1309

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

#### Inherited from

[`ImageViewOverlayStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/ImageViewOverlayStore.md).[`styleString`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/ImageViewOverlayStore.md#stylestring)
