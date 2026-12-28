> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: PvPreviewOverlayStore

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1901](https://github.com/CARTAvis/carta-frontend/blob/c54b48dfe688372192487884c2e6fd2e9b96435e/src/stores/OverlayStore/OverlayStore.ts#L1901)

The overlay configuration for a PV preview widget.

## Extends

- [`ImageViewOverlayStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/ImageViewOverlayStore.md)

## Constructors

### Constructor

```ts
new PvPreviewOverlayStore(previewWidgetStore): PvPreviewOverlayStore;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1904](https://github.com/CARTAvis/carta-frontend/blob/c54b48dfe688372192487884c2e6fd2e9b96435e/src/stores/OverlayStore/OverlayStore.ts#L1904)

#### Parameters

##### previewWidgetStore

[`PvGeneratorWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/PvGeneratorWidgetStore.md)

#### Returns

`PvPreviewOverlayStore`

#### Overrides

[`ImageViewOverlayStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/ImageViewOverlayStore.md).[`constructor`](https://cartavis.org/carta-frontend/next/api/stores/classes/ImageViewOverlayStore.md#constructor)

## Accessors

### fullViewHeight

#### Get Signature

```ts
get fullViewHeight(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1915](https://github.com/CARTAvis/carta-frontend/blob/c54b48dfe688372192487884c2e6fd2e9b96435e/src/stores/OverlayStore/OverlayStore.ts#L1915)

The height of the entire widget on which the overlay is displayed.

##### Returns

`number`

#### Overrides

[`ImageViewOverlayStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/ImageViewOverlayStore.md).[`fullViewHeight`](https://cartavis.org/carta-frontend/next/api/stores/classes/ImageViewOverlayStore.md#fullviewheight)

***

### fullViewWidth

#### Get Signature

```ts
get fullViewWidth(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1910](https://github.com/CARTAvis/carta-frontend/blob/c54b48dfe688372192487884c2e6fd2e9b96435e/src/stores/OverlayStore/OverlayStore.ts#L1910)

The width of the entire widget on which the overlay is displayed.

##### Returns

`number`

#### Overrides

[`ImageViewOverlayStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/ImageViewOverlayStore.md).[`fullViewWidth`](https://cartavis.org/carta-frontend/next/api/stores/classes/ImageViewOverlayStore.md#fullviewwidth)

***

### minSize

#### Get Signature

```ts
get minSize(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1861](https://github.com/CARTAvis/carta-frontend/blob/c54b48dfe688372192487884c2e6fd2e9b96435e/src/stores/OverlayStore/OverlayStore.ts#L1861)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1866](https://github.com/CARTAvis/carta-frontend/blob/c54b48dfe688372192487884c2e6fd2e9b96435e/src/stores/OverlayStore/OverlayStore.ts#L1866)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1855](https://github.com/CARTAvis/carta-frontend/blob/c54b48dfe688372192487884c2e6fd2e9b96435e/src/stores/OverlayStore/OverlayStore.ts#L1855)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1849](https://github.com/CARTAvis/carta-frontend/blob/c54b48dfe688372192487884c2e6fd2e9b96435e/src/stores/OverlayStore/OverlayStore.ts#L1849)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1925](https://github.com/CARTAvis/carta-frontend/blob/c54b48dfe688372192487884c2e6fd2e9b96435e/src/stores/OverlayStore/OverlayStore.ts#L1925)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1920](https://github.com/CARTAvis/carta-frontend/blob/c54b48dfe688372192487884c2e6fd2e9b96435e/src/stores/OverlayStore/OverlayStore.ts#L1920)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1875](https://github.com/CARTAvis/carta-frontend/blob/c54b48dfe688372192487884c2e6fd2e9b96435e/src/stores/OverlayStore/OverlayStore.ts#L1875)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1895](https://github.com/CARTAvis/carta-frontend/blob/c54b48dfe688372192487884c2e6fd2e9b96435e/src/stores/OverlayStore/OverlayStore.ts#L1895)

#### Parameters

##### frame?

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)

#### Returns

`string`

#### Inherited from

[`ImageViewOverlayStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/ImageViewOverlayStore.md).[`styleString`](https://cartavis.org/carta-frontend/next/api/stores/classes/ImageViewOverlayStore.md#stylestring)
