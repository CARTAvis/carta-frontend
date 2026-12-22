> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: ChannelMapStore

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:9](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/ChannelMapStore/ChannelMapStore.ts#L9)

## Constructors

### Constructor

```ts
new ChannelMapStore(): ChannelMapStore;
```

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:22](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/ChannelMapStore/ChannelMapStore.ts#L22)

#### Returns

`ChannelMapStore`

## Properties

### color

```ts
color: string = ChannelMapStore.DEFAULT_LABEL_COLOR;
```

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:93](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/ChannelMapStore/ChannelMapStore.ts#L93)

The custom color used for rendering the channel map label.

***

### font

```ts
font: number = 0;
```

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:87](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/ChannelMapStore/ChannelMapStore.ts#L87)

Font index used for rendering the channel map label.

***

### fontSize

```ts
fontSize: number = 12;
```

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:89](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/ChannelMapStore/ChannelMapStore.ts#L89)

Font size in pixels used for rendering the channel map label.

***

### hasCustomColor

```ts
hasCustomColor: boolean = false;
```

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:91](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/ChannelMapStore/ChannelMapStore.ts#L91)

Indicates whether to use a custom color for rendering the channel map label.

***

### isChannelMapEnabled

```ts
isChannelMapEnabled: boolean = false;
```

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:75](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/ChannelMapStore/ChannelMapStore.ts#L75)

Indicates whether the channel map mode is enabled.

***

### numColumns

```ts
numColumns: number = 2;
```

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:71](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/ChannelMapStore/ChannelMapStore.ts#L71)

The number of columns in the image view.

***

### numRows

```ts
numRows: number = 2;
```

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:73](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/ChannelMapStore/ChannelMapStore.ts#L73)

The number of rows in the image view.

***

### pixelHighlightValue

```ts
pixelHighlightValue: number = NaN;
```

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:67](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/ChannelMapStore/ChannelMapStore.ts#L67)

The threshold value below which pixels are displayed in grayscale.

***

### shouldShowChannelString

```ts
shouldShowChannelString: boolean = false;
```

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:77](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/ChannelMapStore/ChannelMapStore.ts#L77)

Indicates whether to show the channel string.

***

### shouldShowFrequencyString

```ts
shouldShowFrequencyString: boolean = false;
```

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:79](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/ChannelMapStore/ChannelMapStore.ts#L79)

Indicates whether to show the frequency string.

***

### shouldShowFrequencyStringUnit

```ts
shouldShowFrequencyStringUnit: boolean = true;
```

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:83](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/ChannelMapStore/ChannelMapStore.ts#L83)

Indicates whether to show the unit of the frequency string.

***

### shouldShowVelocityString

```ts
shouldShowVelocityString: boolean = false;
```

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:81](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/ChannelMapStore/ChannelMapStore.ts#L81)

Indicates whether to show the velocity string.

***

### shouldShowVelocityStringUnit

```ts
shouldShowVelocityStringUnit: boolean = true;
```

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:85](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/ChannelMapStore/ChannelMapStore.ts#L85)

Indicates whether to show the unit of the velocity string.

***

### startChannel

```ts
startChannel: number = 0;
```

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:69](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/ChannelMapStore/ChannelMapStore.ts#L69)

The first channel at the top-left corner.

***

### DEFAULT_LABEL_COLOR

```ts
readonly static DEFAULT_LABEL_COLOR: "auto-light_gray" = "auto-light_gray";
```

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:20](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/ChannelMapStore/ChannelMapStore.ts#L20)

The default color used for rendering the channel map label.

## Accessors

### channelArray

#### Get Signature

```ts
get channelArray(): number[];
```

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:300](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/ChannelMapStore/ChannelMapStore.ts#L300)

The displayed channels in the image view.

##### Returns

`number`\[]

***

### displayedFrame

#### Get Signature

```ts
get displayedFrame(): FrameStore | null;
```

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:269](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/ChannelMapStore/ChannelMapStore.ts#L269)

The frame of the displayed image in the image view.

##### Returns

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md) | `null`

***

### displayedImage

#### Get Signature

```ts
get displayedImage(): ImageViewItem | null;
```

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:263](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/ChannelMapStore/ChannelMapStore.ts#L263)

The displayed image in the image view.

##### Returns

[`ImageViewItem`](https://cartavis.org/carta-frontend/next/api/models/index.md#imageviewitem) | `null`

***

### endChannel

#### Get Signature

```ts
get endChannel(): number;
```

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:295](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/ChannelMapStore/ChannelMapStore.ts#L295)

The last channel in the image view.

##### Returns

`number`

***

### numChannels

#### Get Signature

```ts
get numChannels(): number;
```

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:290](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/ChannelMapStore/ChannelMapStore.ts#L290)

The number of panels in the image view.

##### Returns

`number`

***

### totalChannelNum

#### Get Signature

```ts
get totalChannelNum(): number;
```

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:285](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/ChannelMapStore/ChannelMapStore.ts#L285)

The number of channels of the displayed image. Returns 1 if the information is unavailable.

##### Returns

`number`

***

### Instance

#### Get Signature

```ts
get static Instance(): ChannelMapStore;
```

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:12](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/ChannelMapStore/ChannelMapStore.ts#L12)

##### Returns

`ChannelMapStore`

## Methods

### handlePolarizationChanged()

```ts
handlePolarizationChanged(frame): void;
```

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:102](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/ChannelMapStore/ChannelMapStore.ts#L102)

Clears the cache and requests new tiles when the polarization changes.

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)

the frame to request tiles for.

#### Returns

`void`

***

### setChannelMapEnabled()

```ts
setChannelMapEnabled(isEnabled): void;
```

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:116](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/ChannelMapStore/ChannelMapStore.ts#L116)

Enables or disables the channel map mode.

#### Parameters

##### isEnabled

`boolean`

Whether to enable the channel map mode.

#### Returns

`void`

***

### setColor()

```ts
setColor(color): void;
```

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:258](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/ChannelMapStore/ChannelMapStore.ts#L258)

Sets the color used for rendering the channel map label.

#### Parameters

##### color

`string`

The custom color.

#### Returns

`void`

***

### setCustomColor()

```ts
setCustomColor(hasCustomColor): void;
```

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:250](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/ChannelMapStore/ChannelMapStore.ts#L250)

Sets whether to use a custom color for rendering the channel map label.

#### Parameters

##### hasCustomColor

`boolean`

True to use a custom color, false to use the default color.

#### Returns

`void`

***

### setFont()

```ts
setFont(font): void;
```

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:234](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/ChannelMapStore/ChannelMapStore.ts#L234)

Sets the font index used for rendering the channel map label.

#### Parameters

##### font

`number`

Font index.

#### Returns

`void`

***

### setFontSize()

```ts
setFontSize(fontSize): void;
```

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:242](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/ChannelMapStore/ChannelMapStore.ts#L242)

Sets the font size in pixels used for rendering the channel map label.

#### Parameters

##### fontSize

`number`

Font size in pixels.

#### Returns

`void`

***

### setNextChannel()

```ts
setNextChannel(): void;
```

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:138](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/ChannelMapStore/ChannelMapStore.ts#L138)

Sets the first channel at the top-left corner to the next channel.

#### Returns

`void`

***

### setNextPage()

```ts
setNextPage(): void;
```

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:152](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/ChannelMapStore/ChannelMapStore.ts#L152)

Moves to the next page of channels.

#### Returns

`void`

***

### setNumColumns()

```ts
setNumColumns(numColumns): void;
```

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:164](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/ChannelMapStore/ChannelMapStore.ts#L164)

Sets the number of columns in the image view.

#### Parameters

##### numColumns

`number`

The number of columns in the image view.

#### Returns

`void`

***

### setNumRows()

```ts
setNumRows(numRows): void;
```

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:174](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/ChannelMapStore/ChannelMapStore.ts#L174)

Sets the number of rows in the image view.

#### Parameters

##### numRows

`number`

The number of rows in the image view.

#### Returns

`void`

***

### setPixelHighlightValue()

```ts
setPixelHighlightValue(val): void;
```

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:184](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/ChannelMapStore/ChannelMapStore.ts#L184)

Sets the threshold value below which pixels are displayed in grayscale.

#### Parameters

##### val

`number`

Threshold value.

#### Returns

`void`

***

### setPrevChannel()

```ts
setPrevChannel(): void;
```

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:133](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/ChannelMapStore/ChannelMapStore.ts#L133)

Sets the first channel at the top-left corner to the previous channel.

#### Returns

`void`

***

### setPrevPage()

```ts
setPrevPage(): void;
```

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:143](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/ChannelMapStore/ChannelMapStore.ts#L143)

Moves to the previous page of channels.

#### Returns

`void`

***

### setShowChannelString()

```ts
setShowChannelString(shouldShow): void;
```

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:194](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/ChannelMapStore/ChannelMapStore.ts#L194)

Show or hide the channel string.

#### Parameters

##### shouldShow

`boolean`

True to show, false to hide.

#### Returns

`void`

***

### setShowFrequencyString()

```ts
setShowFrequencyString(shouldShow): void;
```

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:202](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/ChannelMapStore/ChannelMapStore.ts#L202)

Show or hide the frequency string.

#### Parameters

##### shouldShow

`boolean`

True to show, false to hide.

#### Returns

`void`

***

### setShowFrequencyStringUnit()

```ts
setShowFrequencyStringUnit(shouldShow): void;
```

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:218](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/ChannelMapStore/ChannelMapStore.ts#L218)

Show or hide the unit of the frequency string.

#### Parameters

##### shouldShow

`boolean`

True to show, false to hide.

#### Returns

`void`

***

### setShowVelocityString()

```ts
setShowVelocityString(shouldShow): void;
```

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:210](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/ChannelMapStore/ChannelMapStore.ts#L210)

Show or hide the velocity string.

#### Parameters

##### shouldShow

`boolean`

True to show, false to hide.

#### Returns

`void`

***

### setShowVelocityStringUnit()

```ts
setShowVelocityStringUnit(shouldShow): void;
```

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:226](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/ChannelMapStore/ChannelMapStore.ts#L226)

Show or hide the unit of the velocity string.

#### Parameters

##### shouldShow

`boolean`

True to show, false to hide.

#### Returns

`void`

***

### setStartChannel()

```ts
setStartChannel(startChannel): void;
```

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:124](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/ChannelMapStore/ChannelMapStore.ts#L124)

Sets the first channel at the top-left corner. Skips when the channel is out of range.

#### Parameters

##### startChannel

`number`

The first channel at the top-left corner.

#### Returns

`void`
