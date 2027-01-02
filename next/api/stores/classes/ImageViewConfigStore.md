> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: ImageViewConfigStore

Defined in: [src/stores/ImageViewConfig/ImageViewConfigStore.ts:26](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ImageViewConfig/ImageViewConfigStore.ts#L26)

Configuration of the images in the image view widget.

## Implements

- [`ConfigurableStore`](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md)\<[`ImageViewLayoutConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/ImageViewLayoutConfig.md), [`Persisted`](https://cartavis.org/carta-frontend/next/api/models/index.md#persisted)\<[`ImageViewLayoutConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/ImageViewLayoutConfig.md)>>

## Properties

### panAndZoomCoordinate

```ts
panAndZoomCoordinate: CoordinateMode = CoordinateMode.World;
```

Defined in: [src/stores/ImageViewConfig/ImageViewConfigStore.ts:41](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ImageViewConfig/ImageViewConfigStore.ts#L41)

Whether the Pan and Zoom tab of the Image View settings panel shows image or world coordinates.

***

### settingsTab

```ts
settingsTab: ImageViewSettingsPanelTabs = ImageViewSettingsPanelTabs.PAN_AND_ZOOM;
```

Defined in: [src/stores/ImageViewConfig/ImageViewConfigStore.ts:39](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ImageViewConfig/ImageViewConfigStore.ts#L39)

The tab that the Image View settings panel shows.

## Accessors

### colorBlendingImageMap

#### Get Signature

```ts
get colorBlendingImageMap(): Map<number, ColorBlendingStore>;
```

Defined in: [src/stores/ImageViewConfig/ImageViewConfigStore.ts:279](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ImageViewConfig/ImageViewConfigStore.ts#L279)

A map of all the color blended images with their ids as keys.

##### Returns

`Map`\<`number`, [`ColorBlendingStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/ColorBlendingStore.md)>

***

### colorBlendingImages

#### Get Signature

```ts
get colorBlendingImages(): ColorBlendingStore[];
```

Defined in: [src/stores/ImageViewConfig/ImageViewConfigStore.ts:274](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ImageViewConfig/ImageViewConfigStore.ts#L274)

All the color blended images in the image list.

##### Returns

[`ColorBlendingStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/ColorBlendingStore.md)\[]

***

### currentImagePage

#### Get Signature

```ts
get currentImagePage(): number;
```

Defined in: [src/stores/ImageViewConfig/ImageViewConfigStore.ts:297](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ImageViewConfig/ImageViewConfigStore.ts#L297)

The index of the current page in the image view widget.

##### Returns

`number`

***

### cursorInfoVisible

#### Get Signature

```ts
get cursorInfoVisible(): CursorInfoVisibility;
```

Defined in: [src/stores/ImageViewConfig/ImageViewConfigStore.ts:82](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ImageViewConfig/ImageViewConfigStore.ts#L82)

Where the image view shows the cursor info.

##### Returns

[`CursorInfoVisibility`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/CursorInfoVisibility.md)

***

### frames

#### Get Signature

```ts
get frames(): FrameStore[];
```

Defined in: [src/stores/ImageViewConfig/ImageViewConfigStore.ts:269](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ImageViewConfig/ImageViewConfigStore.ts#L269)

All the loaded images in the image list.

##### Returns

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)\[]

***

### imageListSummary

#### Get Signature

```ts
get imageListSummary(): object[];
```

Defined in: [src/stores/ImageViewConfig/ImageViewConfigStore.ts:256](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ImageViewConfig/ImageViewConfigStore.ts#L256)

(carta-python) Serializable snapshot of the image list (type and id per entry).

##### Returns

`object`\[]

***

### imageNames

#### Get Signature

```ts
get imageNames(): string[];
```

Defined in: [src/stores/ImageViewConfig/ImageViewConfigStore.ts:251](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ImageViewConfig/ImageViewConfigStore.ts#L251)

Filenames in the image list.

##### Returns

`string`\[]

***

### imageNum

#### Get Signature

```ts
get imageNum(): number;
```

Defined in: [src/stores/ImageViewConfig/ImageViewConfigStore.ts:246](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ImageViewConfig/ImageViewConfigStore.ts#L246)

Number of images in the image list.

##### Returns

`number`

***

### imagePanelMode

#### Get Signature

```ts
get imagePanelMode(): ImagePanelMode;
```

Defined in: [src/stores/ImageViewConfig/ImageViewConfigStore.ts:370](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ImageViewConfig/ImageViewConfigStore.ts#L370)

The image panel mode.

##### Returns

[`ImagePanelMode`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/ImagePanelMode.md)

***

### imagesPerPage

#### Get Signature

```ts
get imagesPerPage(): number;
```

Defined in: [src/stores/ImageViewConfig/ImageViewConfigStore.ts:365](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ImageViewConfig/ImageViewConfigStore.ts#L365)

The number of image panels on a page.

##### Returns

`number`

***

### isMultiPanelEnabled

#### Get Signature

```ts
get isMultiPanelEnabled(): boolean;
```

Defined in: [src/stores/ImageViewConfig/ImageViewConfigStore.ts:43](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ImageViewConfig/ImageViewConfigStore.ts#L43)

##### Returns

`boolean`

***

### isPixelGridVisible

#### Get Signature

```ts
get isPixelGridVisible(): boolean;
```

Defined in: [src/stores/ImageViewConfig/ImageViewConfigStore.ts:62](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ImageViewConfig/ImageViewConfigStore.ts#L62)

##### Returns

`boolean`

***

### multiPanelMode

#### Get Signature

```ts
get multiPanelMode(): ImagePanelMode;
```

Defined in: [src/stores/ImageViewConfig/ImageViewConfigStore.ts:48](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ImageViewConfig/ImageViewConfigStore.ts#L48)

How the grid is sized when multi-panel is enabled.

##### Returns

[`ImagePanelMode`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/ImagePanelMode.md)

***

### nanColor

#### Get Signature

```ts
get nanColor(): string;
```

Defined in: [src/stores/ImageViewConfig/ImageViewConfigStore.ts:72](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ImageViewConfig/ImageViewConfigStore.ts#L72)

The color of NaN pixels, such as "#137CBD" or "rgba(19, 124, 189, 0.5)".

##### Returns

`string`

***

### numImageColumns

#### Get Signature

```ts
get numImageColumns(): number;
```

Defined in: [src/stores/ImageViewConfig/ImageViewConfigStore.ts:354](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ImageViewConfig/ImageViewConfigStore.ts#L354)

The number of columns in the image view widget.

##### Returns

`number`

***

### numImagePages

#### Get Signature

```ts
get numImagePages(): number;
```

Defined in: [src/stores/ImageViewConfig/ImageViewConfigStore.ts:288](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ImageViewConfig/ImageViewConfigStore.ts#L288)

The total number of pages in the image view widget.

##### Returns

`number`

***

### numImageRows

#### Get Signature

```ts
get numImageRows(): number;
```

Defined in: [src/stores/ImageViewConfig/ImageViewConfigStore.ts:359](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ImageViewConfig/ImageViewConfigStore.ts#L359)

The number of rows in the image view widget.

##### Returns

`number`

***

### panelColumns

#### Get Signature

```ts
get panelColumns(): number;
```

Defined in: [src/stores/ImageViewConfig/ImageViewConfigStore.ts:53](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ImageViewConfig/ImageViewConfigStore.ts#L53)

The number of columns of the grid. In dynamic mode, this is the maximum number. In fixed mode, this is the exact number.

##### Returns

`number`

***

### panelRows

#### Get Signature

```ts
get panelRows(): number;
```

Defined in: [src/stores/ImageViewConfig/ImageViewConfigStore.ts:58](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ImageViewConfig/ImageViewConfigStore.ts#L58)

The number of rows of the grid, as for [panelColumns](#panelcolumns).

##### Returns

`number`

***

### pixelGridColor

#### Get Signature

```ts
get pixelGridColor(): string;
```

Defined in: [src/stores/ImageViewConfig/ImageViewConfigStore.ts:67](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ImageViewConfig/ImageViewConfigStore.ts#L67)

The color of the pixel grid, such as "#ffffff" or "auto-white".

##### Returns

`string`

***

### shouldUseSmoothedBiasContrast

#### Get Signature

```ts
get shouldUseSmoothedBiasContrast(): boolean;
```

Defined in: [src/stores/ImageViewConfig/ImageViewConfigStore.ts:77](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ImageViewConfig/ImageViewConfigStore.ts#L77)

Whether bias and contrast are drawn with the smoothed curve.

##### Returns

`boolean`

***

### visibleFrames

#### Get Signature

```ts
get visibleFrames(): FrameStore[];
```

Defined in: [src/stores/ImageViewConfig/ImageViewConfigStore.ts:333](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ImageViewConfig/ImageViewConfigStore.ts#L333)

The frames visible on the current page, including the loaded images and the layers of the color blended images.

##### Returns

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)\[]

***

### visibleImages

#### Get Signature

```ts
get visibleImages(): ImageViewItem[];
```

Defined in: [src/stores/ImageViewConfig/ImageViewConfigStore.ts:317](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ImageViewConfig/ImageViewConfigStore.ts#L317)

The images on the current page in the image view widget.

##### Returns

[`ImageViewItem`](https://cartavis.org/carta-frontend/next/api/models/index.md#imageviewitem)\[]

***

### Instance

#### Get Signature

```ts
get static Instance(): ImageViewConfigStore;
```

Defined in: [src/stores/ImageViewConfig/ImageViewConfigStore.ts:29](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ImageViewConfig/ImageViewConfigStore.ts#L29)

##### Returns

`ImageViewConfigStore`

## Methods

### addFrame()

```ts
addFrame(frame): void;
```

Defined in: [src/stores/ImageViewConfig/ImageViewConfigStore.ts:134](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ImageViewConfig/ImageViewConfigStore.ts#L134)

Adds a loaded image to the image list.

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)

The loaded image.

#### Returns

`void`

***

### applyConfig()

```ts
applyConfig(config): void;
```

Defined in: [src/stores/ImageViewConfig/ImageViewConfigStore.ts:124](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ImageViewConfig/ImageViewConfigStore.ts#L124)

Applies the settings that the layout copy of a workspace saved. A value that is missing or not valid gives the setting of a new session.

#### Parameters

##### config

\| `Partial`\<`Record`\<keyof [`ImageViewLayoutConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/ImageViewLayoutConfig.md), `unknown`>>
\| `null`
\| `undefined`

#### Returns

`void`

#### Implementation of

[`ConfigurableStore`](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md).[`applyConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md#applyconfig)

***

### createColorBlending()

```ts
createColorBlending(): ColorBlendingStore | null;
```

Defined in: [src/stores/ImageViewConfig/ImageViewConfigStore.ts:165](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ImageViewConfig/ImageViewConfigStore.ts#L165)

Creates a new color blended image and adds it to the image list.

#### Returns

[`ColorBlendingStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/ColorBlendingStore.md) | `null`

The new color blended image or null if no frames are loaded.

***

### getImage()

```ts
getImage(index): ImageViewItem;
```

Defined in: [src/stores/ImageViewConfig/ImageViewConfigStore.ts:408](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ImageViewConfig/ImageViewConfigStore.ts#L408)

Returns an image from the image list by index.

#### Parameters

##### index

`number`

The index of the image.

#### Returns

[`ImageViewItem`](https://cartavis.org/carta-frontend/next/api/models/index.md#imageviewitem)

A loaded image or a color blended image.

***

### getImageIdsByType()

```ts
getImageIdsByType(type): number[];
```

Defined in: [src/stores/ImageViewConfig/ImageViewConfigStore.ts:264](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ImageViewConfig/ImageViewConfigStore.ts#L264)

Returns the stable IDs of image views matching the requested type, in image list order.

#### Parameters

##### type

[`ImageType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/ImageType.md)

#### Returns

`number`\[]

***

### getImageListIndex()

```ts
getImageListIndex(type, id): number;
```

Defined in: [src/stores/ImageViewConfig/ImageViewConfigStore.ts:399](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ImageViewConfig/ImageViewConfigStore.ts#L399)

Returns the index of an image in the image list.

#### Parameters

##### type

\| [`FRAME`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/ImageType.md#frame)
\| [`COLOR_BLENDING`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/ImageType.md#color_blending)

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

Defined in: [src/stores/ImageViewConfig/ImageViewConfigStore.ts:240](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ImageViewConfig/ImageViewConfigStore.ts#L240)

Removes all images from the image list.

#### Returns

`void`

***

### removeColorBlending()

```ts
removeColorBlending(image): void;
```

Defined in: [src/stores/ImageViewConfig/ImageViewConfigStore.ts:185](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ImageViewConfig/ImageViewConfigStore.ts#L185)

Removes a color blended image from the image list.

#### Parameters

##### image

[`ColorBlendingStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/ColorBlendingStore.md)

The color blended image to remove.

#### Returns

`void`

***

### removeFrame()

```ts
removeFrame(fileId): void;
```

Defined in: [src/stores/ImageViewConfig/ImageViewConfigStore.ts:157](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ImageViewConfig/ImageViewConfigStore.ts#L157)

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

Defined in: [src/stores/ImageViewConfig/ImageViewConfigStore.ts:204](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ImageViewConfig/ImageViewConfigStore.ts#L204)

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

Defined in: [src/stores/ImageViewConfig/ImageViewConfigStore.ts:143](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ImageViewConfig/ImageViewConfigStore.ts#L143)

Replaces a loaded image in the image list.

#### Parameters

##### index

`number`

The image list index.

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)

The new loaded image.

#### Returns

`void`

***

### setMultiPanelEnabled()

```ts
setMultiPanelEnabled(isEnabled): void;
```

Defined in: [src/stores/ImageViewConfig/ImageViewConfigStore.ts:87](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ImageViewConfig/ImageViewConfigStore.ts#L87)

Enables or disables multi-panel, and keeps the choice as the user's default.

#### Parameters

##### isEnabled

`boolean`

#### Returns

`void`

***

### setMultiPanelMode()

```ts
setMultiPanelMode(mode): void;
```

Defined in: [src/stores/ImageViewConfig/ImageViewConfigStore.ts:92](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ImageViewConfig/ImageViewConfigStore.ts#L92)

Sets how the grid is sized, and keeps the choice as the user's default.

#### Parameters

##### mode

\| [`Dynamic`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/ImagePanelMode.md#dynamic)
\| [`Fixed`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/ImagePanelMode.md#fixed)

#### Returns

`void`

***

### setPanAndZoomCoordinate()

```ts
setPanAndZoomCoordinate(coordinate): void;
```

Defined in: [src/stores/ImageViewConfig/ImageViewConfigStore.ts:114](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ImageViewConfig/ImageViewConfigStore.ts#L114)

#### Parameters

##### coordinate

[`CoordinateMode`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/CoordinateMode.md)

#### Returns

`void`

***

### setPanelColumns()

```ts
setPanelColumns(columns): void;
```

Defined in: [src/stores/ImageViewConfig/ImageViewConfigStore.ts:97](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ImageViewConfig/ImageViewConfigStore.ts#L97)

Sets the number of columns of the grid, and keeps it as the user's default.

#### Parameters

##### columns

`number`

#### Returns

`void`

***

### setPanelRows()

```ts
setPanelRows(rows): void;
```

Defined in: [src/stores/ImageViewConfig/ImageViewConfigStore.ts:104](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ImageViewConfig/ImageViewConfigStore.ts#L104)

Sets the number of rows of the grid, and keeps it as the user's default.

#### Parameters

##### rows

`number`

#### Returns

`void`

***

### setSettingsTab()

```ts
setSettingsTab(tab): void;
```

Defined in: [src/stores/ImageViewConfig/ImageViewConfigStore.ts:110](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ImageViewConfig/ImageViewConfigStore.ts#L110)

#### Parameters

##### tab

[`ImageViewSettingsPanelTabs`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/ImageViewSettingsPanelTabs.md)

#### Returns

`void`

***

### sortImagesByTime()

```ts
sortImagesByTime(): void;
```

Defined in: [src/stores/ImageViewConfig/ImageViewConfigStore.ts:229](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ImageViewConfig/ImageViewConfigStore.ts#L229)

Sorts the image list by ascending observation time, so that the multi-panel view renders
the images in time order. Images without a valid observation time (including color blended
images) keep their relative order and are placed at the end.

#### Returns

`void`

***

### toConfig()

```ts
toConfig(): ImageViewLayoutConfig;
```

Defined in: [src/stores/ImageViewConfig/ImageViewConfigStore.ts:118](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ImageViewConfig/ImageViewConfigStore.ts#L118)

#### Returns

[`ImageViewLayoutConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/ImageViewLayoutConfig.md)

#### Implementation of

[`ConfigurableStore`](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md).[`toConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md#toconfig)
