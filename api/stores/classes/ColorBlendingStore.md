> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: ColorBlendingStore

Defined in: stores/ColorBlendingStore/ColorBlendingStore.ts:21

Configuration of a color blended image.

## Constructors

### Constructor

```ts
new ColorBlendingStore(id): ColorBlendingStore;
```

Defined in: stores/ColorBlendingStore/ColorBlendingStore.ts:141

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

Defined in: stores/ColorBlendingStore/ColorBlendingStore.ts:40

The alpha values of all the layers

***

### filename

```ts
readonly filename: string;
```

Defined in: stores/ColorBlendingStore/ColorBlendingStore.ts:25

The filename of the color blended image.

***

### id

```ts
readonly id: number;
```

Defined in: stores/ColorBlendingStore/ColorBlendingStore.ts:23

The unique identifier of the color blended image.

***

### isContourVisible

```ts
isContourVisible: boolean = true;
```

Defined in: stores/ColorBlendingStore/ColorBlendingStore.ts:44

The visibility of all the contours.

***

### isRasterVisible

```ts
isRasterVisible: boolean = true;
```

Defined in: stores/ColorBlendingStore/ColorBlendingStore.ts:42

The visibility of the blended raster image.

***

### isVectorOverlayVisible

```ts
isVectorOverlayVisible: boolean = true;
```

Defined in: stores/ColorBlendingStore/ColorBlendingStore.ts:46

The visibility of all the vector overlays.

***

### selectedFrames

```ts
selectedFrames: FrameStore[];
```

Defined in: stores/ColorBlendingStore/ColorBlendingStore.ts:38

The frames from the layers excluding the base layer.

***

### titleCustomText

```ts
titleCustomText: string = "";
```

Defined in: stores/ColorBlendingStore/ColorBlendingStore.ts:36

The custom title shown in the image view overlay.

***

### COLORMAP_SETS

```ts
readonly static COLORMAP_SETS: ReadonlyMap<ColormapSet, ColormapSetConfig>;
```

Defined in: stores/ColorBlendingStore/ColorBlendingStore.ts:27

Available colormap sets used for blending. The keys are the names of the sets, and the values are the configuration of the set.

***

### DEFAULT_LAYER_LIMIT

```ts
readonly static DEFAULT_LAYER_LIMIT: 10 = 10;
```

Defined in: stores/ColorBlendingStore/ColorBlendingStore.ts:33

The default limit for the number of layers during initialization.

## Accessors

### baseFrame

#### Get Signature

```ts
get baseFrame(): FrameStore | null;
```

Defined in: stores/ColorBlendingStore/ColorBlendingStore.ts:132

The frame from the base layer.

##### Returns

[`FrameStore`](https://cartavis.org/carta-frontend/api/stores/classes/FrameStore.md) | `null`

***

### frames

#### Get Signature

```ts
get frames(): FrameStore[];
```

Defined in: stores/ColorBlendingStore/ColorBlendingStore.ts:137

The frames from all the layers.

##### Returns

[`FrameStore`](https://cartavis.org/carta-frontend/api/stores/classes/FrameStore.md)\[]

## Methods

### addSelectedFrame()

```ts
addSelectedFrame(frame): void;
```

Defined in: stores/ColorBlendingStore/ColorBlendingStore.ts:60

Adds a layer to the color blended image.

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/api/stores/classes/FrameStore.md)

The frame used for the layer.

#### Returns

`void`

***

### applyColormapSet()

```ts
applyColormapSet(set): void;
```

Defined in: stores/ColorBlendingStore/ColorBlendingStore.ts:171

Applies the specified colormap set to the layers. Frames with raster scaling matching enabled are skipped.

- If the colormap set is a single gradient colormap, it interpolates colors along the gradient for each frame.
- If the colormap set is a collection of multiple colormaps, it interpolates between the indexes and selects a colormap from the collection to match the number of frames.

#### Parameters

##### set

[`ColormapSet`](https://cartavis.org/carta-frontend/api/enums/enumerations/ColormapSet.md)

The name of the colormap set to apply. Must be a key in the `ColorBlendingStore.COLORMAP_SETS` map.

#### Returns

`void`

***

### deleteSelectedFrame()

```ts
deleteSelectedFrame(index): void;
```

Defined in: stores/ColorBlendingStore/ColorBlendingStore.ts:104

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

Defined in: stores/ColorBlendingStore/ColorBlendingStore.ts:87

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

### setSelectedFrame()

```ts
setSelectedFrame(index, frame): void;
```

Defined in: stores/ColorBlendingStore/ColorBlendingStore.ts:75

Sets the frame used for the layer.

#### Parameters

##### index

`number`

The layer index excluding the base layer.

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/api/stores/classes/FrameStore.md)

The frame used for the layer.

#### Returns

`void`

***

### setTitleCustomText()

```ts
setTitleCustomText(text): void;
```

Defined in: stores/ColorBlendingStore/ColorBlendingStore.ts:52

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

Defined in: stores/ColorBlendingStore/ColorBlendingStore.ts:122

Hides or shows all the contours.

#### Returns

`void`

***

### toggleRasterVisible()

```ts
toggleRasterVisible(): void;
```

Defined in: stores/ColorBlendingStore/ColorBlendingStore.ts:117

Hides or shows the blended raster image.

#### Returns

`void`

***

### toggleVectorOverlayVisible()

```ts
toggleVectorOverlayVisible(): void;
```

Defined in: stores/ColorBlendingStore/ColorBlendingStore.ts:127

Hides or shows all the vector overlays.

#### Returns

`void`
