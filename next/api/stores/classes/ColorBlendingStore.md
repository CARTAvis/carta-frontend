> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: ColorBlendingStore

Defined in: [src/stores/ColorBlendingStore/ColorBlendingStore.ts:21](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/ColorBlendingStore/ColorBlendingStore.ts#L21)

Configuration of a color blended image.

## Constructors

### Constructor

```ts
new ColorBlendingStore(id): ColorBlendingStore;
```

Defined in: [src/stores/ColorBlendingStore/ColorBlendingStore.ts:156](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/ColorBlendingStore/ColorBlendingStore.ts#L156)

#### Parameters

##### id

`number`

#### Returns

`ColorBlendingStore`

## Properties

### alpha

```ts
alpha: number[];
```

Defined in: [src/stores/ColorBlendingStore/ColorBlendingStore.ts:43](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/ColorBlendingStore/ColorBlendingStore.ts#L43)

The alpha values of all the layers

***

### dispose

```ts
readonly dispose: IReactionDisposer;
```

Defined in: [src/stores/ColorBlendingStore/ColorBlendingStore.ts:36](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/ColorBlendingStore/ColorBlendingStore.ts#L36)

Stops following the matched images. Call it when the color blended image is removed.

***

### filename

```ts
filename: string;
```

Defined in: [src/stores/ColorBlendingStore/ColorBlendingStore.ts:25](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/ColorBlendingStore/ColorBlendingStore.ts#L25)

The name of the color blended image in the Image List.

***

### id

```ts
readonly id: number;
```

Defined in: [src/stores/ColorBlendingStore/ColorBlendingStore.ts:23](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/ColorBlendingStore/ColorBlendingStore.ts#L23)

The unique identifier of the color blended image.

***

### isContourVisible

```ts
isContourVisible: boolean = true;
```

Defined in: [src/stores/ColorBlendingStore/ColorBlendingStore.ts:47](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/ColorBlendingStore/ColorBlendingStore.ts#L47)

The visibility of all the contours.

***

### isRasterVisible

```ts
isRasterVisible: boolean = true;
```

Defined in: [src/stores/ColorBlendingStore/ColorBlendingStore.ts:45](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/ColorBlendingStore/ColorBlendingStore.ts#L45)

The visibility of the blended raster image.

***

### isVectorOverlayVisible

```ts
isVectorOverlayVisible: boolean = true;
```

Defined in: [src/stores/ColorBlendingStore/ColorBlendingStore.ts:49](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/ColorBlendingStore/ColorBlendingStore.ts#L49)

The visibility of all the vector overlays.

***

### selectedFrames

```ts
selectedFrames: FrameStore[];
```

Defined in: [src/stores/ColorBlendingStore/ColorBlendingStore.ts:41](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/ColorBlendingStore/ColorBlendingStore.ts#L41)

The frames from the layers excluding the base layer.

***

### titleCustomText

```ts
titleCustomText: string = "";
```

Defined in: [src/stores/ColorBlendingStore/ColorBlendingStore.ts:39](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/ColorBlendingStore/ColorBlendingStore.ts#L39)

The custom title shown in the image view overlay.

***

### COLORMAP_SETS

```ts
readonly static COLORMAP_SETS: ReadonlyMap<ColormapSet, ColormapSetConfig>;
```

Defined in: [src/stores/ColorBlendingStore/ColorBlendingStore.ts:27](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/ColorBlendingStore/ColorBlendingStore.ts#L27)

Available colormap sets used for blending. The keys are the names of the sets, and the values are the configuration of the set.

***

### DEFAULT_LAYER_LIMIT

```ts
readonly static DEFAULT_LAYER_LIMIT: 10 = 10;
```

Defined in: [src/stores/ColorBlendingStore/ColorBlendingStore.ts:33](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/ColorBlendingStore/ColorBlendingStore.ts#L33)

The default limit for the number of layers during initialization.

## Accessors

### baseFrame

#### Get Signature

```ts
get baseFrame(): FrameStore | null;
```

Defined in: [src/stores/ColorBlendingStore/ColorBlendingStore.ts:147](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/ColorBlendingStore/ColorBlendingStore.ts#L147)

The frame from the base layer.

##### Returns

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md) | `null`

***

### frames

#### Get Signature

```ts
get frames(): FrameStore[];
```

Defined in: [src/stores/ColorBlendingStore/ColorBlendingStore.ts:152](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/ColorBlendingStore/ColorBlendingStore.ts#L152)

The frames from all the layers.

##### Returns

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)\[]

## Methods

### addSelectedFrame()

```ts
addSelectedFrame(frame): void;
```

Defined in: [src/stores/ColorBlendingStore/ColorBlendingStore.ts:75](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/ColorBlendingStore/ColorBlendingStore.ts#L75)

Adds a layer to the color blended image.

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)

The frame used for the layer.

#### Returns

`void`

***

### applyColormapSet()

```ts
applyColormapSet(set): void;
```

Defined in: [src/stores/ColorBlendingStore/ColorBlendingStore.ts:186](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/ColorBlendingStore/ColorBlendingStore.ts#L186)

Applies the specified colormap set to the layers. Frames with raster scaling matching enabled are skipped.

- If the colormap set is a single gradient colormap, it interpolates colors along the gradient for each frame.
- If the colormap set is a collection of multiple colormaps, it interpolates between the indexes and selects a colormap from the collection to match the number of frames.

#### Parameters

##### set

[`ColormapSet`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/ColormapSet.md)

The name of the colormap set to apply. Must be a key in the `ColorBlendingStore.COLORMAP_SETS` map.

#### Returns

`void`

***

### deleteSelectedFrame()

```ts
deleteSelectedFrame(index): void;
```

Defined in: [src/stores/ColorBlendingStore/ColorBlendingStore.ts:119](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/ColorBlendingStore/ColorBlendingStore.ts#L119)

Deletes a layer from the color blended image.

#### Parameters

##### index

`number`

The layer index excluding the base layer.

#### Returns

`void`

***

### setAlpha()

```ts
setAlpha(index, alpha): void;
```

Defined in: [src/stores/ColorBlendingStore/ColorBlendingStore.ts:102](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/ColorBlendingStore/ColorBlendingStore.ts#L102)

Sets the alpha value of the layer.

#### Parameters

##### index

`number`

The layer index.

##### alpha

`number`

The alpha value.

#### Returns

`void`

***

### setName()

```ts
setName(name): void;
```

Defined in: [src/stores/ColorBlendingStore/ColorBlendingStore.ts:64](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/ColorBlendingStore/ColorBlendingStore.ts#L64)

Sets the name of the color blended image in the Image List. A title that is still the name
follows the new name.

#### Parameters

##### name

`string`

The new name.

#### Returns

`void`

***

### setSelectedFrame()

```ts
setSelectedFrame(index, frame): void;
```

Defined in: [src/stores/ColorBlendingStore/ColorBlendingStore.ts:90](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/ColorBlendingStore/ColorBlendingStore.ts#L90)

Sets the frame used for the layer.

#### Parameters

##### index

`number`

The layer index excluding the base layer.

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)

The frame used for the layer.

#### Returns

`void`

***

### setTitleCustomText()

```ts
setTitleCustomText(text): void;
```

Defined in: [src/stores/ColorBlendingStore/ColorBlendingStore.ts:55](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/ColorBlendingStore/ColorBlendingStore.ts#L55)

Sets the custom title shown in the image view overlay.

#### Parameters

##### text

`string`

The custom text to set.

#### Returns

`void`

***

### toggleContourVisible()

```ts
toggleContourVisible(): void;
```

Defined in: [src/stores/ColorBlendingStore/ColorBlendingStore.ts:137](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/ColorBlendingStore/ColorBlendingStore.ts#L137)

Hides or shows all the contours.

#### Returns

`void`

***

### toggleRasterVisible()

```ts
toggleRasterVisible(): void;
```

Defined in: [src/stores/ColorBlendingStore/ColorBlendingStore.ts:132](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/ColorBlendingStore/ColorBlendingStore.ts#L132)

Hides or shows the blended raster image.

#### Returns

`void`

***

### toggleVectorOverlayVisible()

```ts
toggleVectorOverlayVisible(): void;
```

Defined in: [src/stores/ColorBlendingStore/ColorBlendingStore.ts:142](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/ColorBlendingStore/ColorBlendingStore.ts#L142)

Hides or shows all the vector overlays.

#### Returns

`void`
