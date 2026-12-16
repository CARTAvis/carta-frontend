> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: ColorBlendingStore

Defined in: stores/ColorBlendingStore/ColorBlendingStore.ts:20

Configuration of a color blended image.

## Constructors

### Constructor

```ts
new ColorBlendingStore(id): ColorBlendingStore;
```

Defined in: stores/ColorBlendingStore/ColorBlendingStore.ts:140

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

Defined in: stores/ColorBlendingStore/ColorBlendingStore.ts:39

The alpha values of all the layers

***

### contourVisible

```ts
contourVisible: boolean = true;
```

Defined in: stores/ColorBlendingStore/ColorBlendingStore.ts:43

The visibility of all the contours.

***

### filename

```ts
readonly filename: string;
```

Defined in: stores/ColorBlendingStore/ColorBlendingStore.ts:24

The filename of the color blended image.

***

### id

```ts
readonly id: number;
```

Defined in: stores/ColorBlendingStore/ColorBlendingStore.ts:22

The unique identifier of the color blended image.

***

### rasterVisible

```ts
rasterVisible: boolean = true;
```

Defined in: stores/ColorBlendingStore/ColorBlendingStore.ts:41

The visibility of the blended raster image.

***

### selectedFrames

```ts
selectedFrames: FrameStore[];
```

Defined in: stores/ColorBlendingStore/ColorBlendingStore.ts:37

The frames from the layers excluding the base layer.

***

### titleCustomText

```ts
titleCustomText: string;
```

Defined in: stores/ColorBlendingStore/ColorBlendingStore.ts:35

The custom title shown in the image view overlay.

***

### vectorOverlayVisible

```ts
vectorOverlayVisible: boolean = true;
```

Defined in: stores/ColorBlendingStore/ColorBlendingStore.ts:45

The visibility of all the vector overlays.

***

### ColormapSets

```ts
readonly static ColormapSets: ReadonlyMap<string, ColormapSetConfig>;
```

Defined in: stores/ColorBlendingStore/ColorBlendingStore.ts:26

Available colormap sets used for blending. The keys are the names of the sets, and the values are the configuration of the set.

***

### DefaultLayerLimit

```ts
readonly static DefaultLayerLimit: 10 = 10;
```

Defined in: stores/ColorBlendingStore/ColorBlendingStore.ts:32

The default limit for the number of layers during initialization.

## Accessors

### baseFrame

#### Get Signature

```ts
get baseFrame(): FrameStore;
```

Defined in: stores/ColorBlendingStore/ColorBlendingStore.ts:131

The frame from the base layer.

##### Returns

[`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md)

***

### frames

#### Get Signature

```ts
get frames(): FrameStore[];
```

Defined in: stores/ColorBlendingStore/ColorBlendingStore.ts:136

The frames from all the layers.

##### Returns

[`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md)\[]

## Methods

### addSelectedFrame()

```ts
addSelectedFrame(frame): void;
```

Defined in: stores/ColorBlendingStore/ColorBlendingStore.ts:59

Adds a layer to the color blended image.

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md)

The frame used for the layer.

#### Returns

`void`

***

### applyColormapSet()

```ts
applyColormapSet(set): void;
```

Defined in: stores/ColorBlendingStore/ColorBlendingStore.ts:170

Applies the specified colormap set to the layers. Frames with raster scaling matching enabled are skipped.

- If the colormap set is a single gradient colormap, it interpolates colors along the gradient for each frame.
- If the colormap set is a collection of multiple colormaps, it interpolates between the indexes and selects a colormap from the collection to match the number of frames.

#### Parameters

##### set

`string`

The name of the colormap set to apply. Must be a key in the `ColorBlendingStore.ColormapSets` map.

#### Returns

`void`

***

### deleteSelectedFrame()

```ts
deleteSelectedFrame(index): void;
```

Defined in: stores/ColorBlendingStore/ColorBlendingStore.ts:103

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

Defined in: stores/ColorBlendingStore/ColorBlendingStore.ts:86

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

Defined in: stores/ColorBlendingStore/ColorBlendingStore.ts:74

Sets the frame used for the layer.

#### Parameters

##### index

`number`

The layer index excluding the base layer.

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md)

The frame used for the layer.

#### Returns

`void`

***

### setTitleCustomText()

```ts
setTitleCustomText(text): void;
```

Defined in: stores/ColorBlendingStore/ColorBlendingStore.ts:51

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

Defined in: stores/ColorBlendingStore/ColorBlendingStore.ts:121

Hides or shows all the contours.

#### Returns

`void`

***

### toggleRasterVisible()

```ts
toggleRasterVisible(): void;
```

Defined in: stores/ColorBlendingStore/ColorBlendingStore.ts:116

Hides or shows the blended raster image.

#### Returns

`void`

***

### toggleVectorOverlayVisible()

```ts
toggleVectorOverlayVisible(): void;
```

Defined in: stores/ColorBlendingStore/ColorBlendingStore.ts:126

Hides or shows all the vector overlays.

#### Returns

`void`
