> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: ImageViewConfigStore

Defined in: stores/ImageViewConfig/ImageViewConfigStore.ts:9

Configuration of the images in the image view widget.

## Accessors

### colorBlendingImageMap

#### Get Signature

```ts
get colorBlendingImageMap(): Map<number, ColorBlendingStore>;
```

Defined in: stores/ImageViewConfig/ImageViewConfigStore.ts:135

A map of all the color blended images with their ids as keys.

##### Returns

`Map`\<`number`, [`ColorBlendingStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/ColorBlendingStore.md)>

***

### colorBlendingImages

#### Get Signature

```ts
get colorBlendingImages(): ColorBlendingStore[];
```

Defined in: stores/ImageViewConfig/ImageViewConfigStore.ts:130

All the color blended images in the image list.

##### Returns

[`ColorBlendingStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/ColorBlendingStore.md)\[]

***

### currentImagePage

#### Get Signature

```ts
get currentImagePage(): number;
```

Defined in: stores/ImageViewConfig/ImageViewConfigStore.ts:153

The index of the current page in the image view widget.

##### Returns

`number`

***

### frames

#### Get Signature

```ts
get frames(): FrameStore[];
```

Defined in: stores/ImageViewConfig/ImageViewConfigStore.ts:125

All the loaded images in the image list.

##### Returns

[`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md)\[]

***

### imageNames

#### Get Signature

```ts
get imageNames(): string[];
```

Defined in: stores/ImageViewConfig/ImageViewConfigStore.ts:120

Filenames in the image list.

##### Returns

`string`\[]

***

### imageNum

#### Get Signature

```ts
get imageNum(): number;
```

Defined in: stores/ImageViewConfig/ImageViewConfigStore.ts:115

Number of images in the image list.

##### Returns

`number`

***

### imagePanelMode

#### Get Signature

```ts
get imagePanelMode(): ImagePanelMode;
```

Defined in: stores/ImageViewConfig/ImageViewConfigStore.ts:247

The image panel mode.

##### Returns

[`ImagePanelMode`](https://cartavis.org/carta-frontend/5.1.0/api/models/enumerations/ImagePanelMode.md)

***

### imagesPerPage

#### Get Signature

```ts
get imagesPerPage(): number;
```

Defined in: stores/ImageViewConfig/ImageViewConfigStore.ts:242

The number of image panels on a page.

##### Returns

`number`

***

### numImageColumns

#### Get Signature

```ts
get numImageColumns(): number;
```

Defined in: stores/ImageViewConfig/ImageViewConfigStore.ts:210

The number of columns in the image view widget.

##### Returns

`number`

***

### numImagePages

#### Get Signature

```ts
get numImagePages(): number;
```

Defined in: stores/ImageViewConfig/ImageViewConfigStore.ts:144

The total number of pages in the image view widget.

##### Returns

`number`

***

### numImageRows

#### Get Signature

```ts
get numImageRows(): number;
```

Defined in: stores/ImageViewConfig/ImageViewConfigStore.ts:226

The number of rows in the image view widget.

##### Returns

`number`

***

### visibleFrames

#### Get Signature

```ts
get visibleFrames(): FrameStore[];
```

Defined in: stores/ImageViewConfig/ImageViewConfigStore.ts:189

The frames visible on the current page, including the loaded images and the layers of the color blended images.

##### Returns

[`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md)\[]

***

### visibleImages

#### Get Signature

```ts
get visibleImages(): ImageViewItem[];
```

Defined in: stores/ImageViewConfig/ImageViewConfigStore.ts:173

The images on the current page in the image view widget.

##### Returns

[`ImageViewItem`](https://cartavis.org/carta-frontend/5.1.0/api/models/index.md#imageviewitem)\[]

***

### Instance

#### Get Signature

```ts
get static Instance(): ImageViewConfigStore;
```

Defined in: stores/ImageViewConfig/ImageViewConfigStore.ts:12

##### Returns

`ImageViewConfigStore`

## Methods

### addFrame()

```ts
addFrame(frame): void;
```

Defined in: stores/ImageViewConfig/ImageViewConfigStore.ts:25

Adds a loaded image to the image list.

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md)

The loaded image.

#### Returns

`void`

***

### createColorBlending()

```ts
createColorBlending(): ColorBlendingStore;
```

Defined in: stores/ImageViewConfig/ImageViewConfigStore.ts:56

Creates a new color blended image and adds it to the image list.

#### Returns

[`ColorBlendingStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/ColorBlendingStore.md)

The new color blended image.

***

### getImage()

```ts
getImage(index): ImageViewItem;
```

Defined in: stores/ImageViewConfig/ImageViewConfigStore.ts:271

Returns an image from the image list by index.

#### Parameters

##### index

`number`

The index of the image.

#### Returns

[`ImageViewItem`](https://cartavis.org/carta-frontend/5.1.0/api/models/index.md#imageviewitem)

A loaded image or a color blended image.

***

### getImageListIndex()

```ts
getImageListIndex(type, id): number;
```

Defined in: stores/ImageViewConfig/ImageViewConfigStore.ts:262

Returns the index of an image in the image list.

#### Parameters

##### type

\| [`FRAME`](https://cartavis.org/carta-frontend/5.1.0/api/models/enumerations/ImageType.md#frame)
\| [`COLOR_BLENDING`](https://cartavis.org/carta-frontend/5.1.0/api/models/enumerations/ImageType.md#color_blending)

The type of the image.

##### id

`number`

The id of the image.

#### Returns

`number`

The index of the image.

***

### removeAllImages()

```ts
removeAllImages(): void;
```

Defined in: stores/ImageViewConfig/ImageViewConfigStore.ts:110

Removes all images from the image list.

#### Returns

`void`

***

### removeColorBlending()

```ts
removeColorBlending(image): void;
```

Defined in: stores/ImageViewConfig/ImageViewConfigStore.ts:74

Removes a color blended image from the image list.

#### Parameters

##### image

[`ColorBlendingStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/ColorBlendingStore.md)

The color blended image to remove.

#### Returns

`void`

***

### removeFrame()

```ts
removeFrame(fileId): void;
```

Defined in: stores/ImageViewConfig/ImageViewConfigStore.ts:48

Removes a loaded image from the image list.

#### Parameters

##### fileId

`number`

The file id of the loaded image.

#### Returns

`void`

***

### reorderImage()

```ts
reorderImage(
   oldIndex, 
   newIndex, 
   length
): void;
```

Defined in: stores/ImageViewConfig/ImageViewConfigStore.ts:90

Reorders images in the image list.

#### Parameters

##### oldIndex

`number`

The first index of the images to move.

##### newIndex

`number`

The index to move the image to.

##### length

`number`

The length of the images to move.

#### Returns

`void`

***

### replaceFrame()

```ts
replaceFrame(index, frame): void;
```

Defined in: stores/ImageViewConfig/ImageViewConfigStore.ts:34

Replaces a loaded image in the image list.

#### Parameters

##### index

`number`

The image list index.

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md)

The new loaded image.

#### Returns

`void`
