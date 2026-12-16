> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: ChannelMapStore

Defined in: stores/ChannelMapStore/ChannelMapStore.ts:8

## Constructors

### Constructor

```ts
new ChannelMapStore(): ChannelMapStore;
```

Defined in: stores/ChannelMapStore/ChannelMapStore.ts:21

#### Returns

`ChannelMapStore`

## Properties

### channelMapEnabled

```ts
channelMapEnabled: boolean = false;
```

Defined in: stores/ChannelMapStore/ChannelMapStore.ts:74

Indicates whether the channel map mode is enabled.

***

### color

```ts
color: string = ChannelMapStore.DefaultLabelColor;
```

Defined in: stores/ChannelMapStore/ChannelMapStore.ts:92

The custom color used for rendering the channel map label.

***

### customColor

```ts
customColor: boolean = false;
```

Defined in: stores/ChannelMapStore/ChannelMapStore.ts:90

Indicates whether to use a custom color for rendering the channel map label.

***

### font

```ts
font: number = 0;
```

Defined in: stores/ChannelMapStore/ChannelMapStore.ts:86

Font index used for rendering the channel map label.

***

### fontSize

```ts
fontSize: number = 12;
```

Defined in: stores/ChannelMapStore/ChannelMapStore.ts:88

Font size in pixels used for rendering the channel map label.

***

### numColumns

```ts
numColumns: number = 2;
```

Defined in: stores/ChannelMapStore/ChannelMapStore.ts:70

The number of columns in the image view.

***

### numRows

```ts
numRows: number = 2;
```

Defined in: stores/ChannelMapStore/ChannelMapStore.ts:72

The number of rows in the image view.

***

### pixelHighlightValue

```ts
pixelHighlightValue: number = NaN;
```

Defined in: stores/ChannelMapStore/ChannelMapStore.ts:66

The threshold value below which pixels are displayed in grayscale.

***

### showChannelString

```ts
showChannelString: boolean = false;
```

Defined in: stores/ChannelMapStore/ChannelMapStore.ts:76

Indicates whether to show the channel string.

***

### showFrequencyString

```ts
showFrequencyString: boolean = false;
```

Defined in: stores/ChannelMapStore/ChannelMapStore.ts:78

Indicates whether to show the frequency string.

***

### showFrequencyStringUnit

```ts
showFrequencyStringUnit: boolean = true;
```

Defined in: stores/ChannelMapStore/ChannelMapStore.ts:82

Indicates whether to show the unit of the frequency string.

***

### showVelocityString

```ts
showVelocityString: boolean = false;
```

Defined in: stores/ChannelMapStore/ChannelMapStore.ts:80

Indicates whether to show the velocity string.

***

### showVelocityStringUnit

```ts
showVelocityStringUnit: boolean = true;
```

Defined in: stores/ChannelMapStore/ChannelMapStore.ts:84

Indicates whether to show the unit of the velocity string.

***

### startChannel

```ts
startChannel: number = 0;
```

Defined in: stores/ChannelMapStore/ChannelMapStore.ts:68

The first channel at the top-left corner.

***

### DefaultLabelColor

```ts
readonly static DefaultLabelColor: "auto-light_gray" = "auto-light_gray";
```

Defined in: stores/ChannelMapStore/ChannelMapStore.ts:19

The default color used for rendering the channel map label.

## Accessors

### channelArray

#### Get Signature

```ts
get channelArray(): number[];
```

Defined in: stores/ChannelMapStore/ChannelMapStore.ts:299

The displayed channels in the image view.

##### Returns

`number`\[]

***

### displayedFrame

#### Get Signature

```ts
get displayedFrame(): FrameStore;
```

Defined in: stores/ChannelMapStore/ChannelMapStore.ts:268

The frame of the displayed image in the image view.

##### Returns

[`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md)

***

### displayedImage

#### Get Signature

```ts
get displayedImage(): ImageViewItem;
```

Defined in: stores/ChannelMapStore/ChannelMapStore.ts:262

The displayed image in the image view.

##### Returns

[`ImageViewItem`](https://cartavis.org/carta-frontend/5.1.0/api/models/index.md#imageviewitem)

***

### endChannel

#### Get Signature

```ts
get endChannel(): number;
```

Defined in: stores/ChannelMapStore/ChannelMapStore.ts:294

The last channel in the image view.

##### Returns

`number`

***

### numChannels

#### Get Signature

```ts
get numChannels(): number;
```

Defined in: stores/ChannelMapStore/ChannelMapStore.ts:289

The number of panels in the image view.

##### Returns

`number`

***

### totalChannelNum

#### Get Signature

```ts
get totalChannelNum(): number;
```

Defined in: stores/ChannelMapStore/ChannelMapStore.ts:284

The number of channels of the displayed image. Returns 1 if the information is unavailable.

##### Returns

`number`

***

### Instance

#### Get Signature

```ts
get static Instance(): ChannelMapStore;
```

Defined in: stores/ChannelMapStore/ChannelMapStore.ts:11

##### Returns

`ChannelMapStore`

## Methods

### handlePolarizationChanged()

```ts
handlePolarizationChanged(frame): void;
```

Defined in: stores/ChannelMapStore/ChannelMapStore.ts:101

Clears the cache and requests new tiles when the polarization changes.

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md)

the frame to request tiles for.

#### Returns

`void`

***

### setChannelMapEnabled()

```ts
setChannelMapEnabled(enabled): void;
```

Defined in: stores/ChannelMapStore/ChannelMapStore.ts:115

Enables or disables the channel map mode.

#### Parameters

##### enabled

`boolean`

Whether to enable the channel map mode.

#### Returns

`void`

***

### setColor()

```ts
setColor(color): void;
```

Defined in: stores/ChannelMapStore/ChannelMapStore.ts:257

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
setCustomColor(customColor): void;
```

Defined in: stores/ChannelMapStore/ChannelMapStore.ts:249

Sets whether to use a custom color for rendering the channel map label.

#### Parameters

##### customColor

`boolean`

True to use a custom color, false to use the default color.

#### Returns

`void`

***

### setFont()

```ts
setFont(font): void;
```

Defined in: stores/ChannelMapStore/ChannelMapStore.ts:233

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

Defined in: stores/ChannelMapStore/ChannelMapStore.ts:241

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

Defined in: stores/ChannelMapStore/ChannelMapStore.ts:137

Sets the first channel at the top-left corner to the next channel.

#### Returns

`void`

***

### setNextPage()

```ts
setNextPage(): void;
```

Defined in: stores/ChannelMapStore/ChannelMapStore.ts:151

Moves to the next page of channels.

#### Returns

`void`

***

### setNumColumns()

```ts
setNumColumns(numColumns): void;
```

Defined in: stores/ChannelMapStore/ChannelMapStore.ts:163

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

Defined in: stores/ChannelMapStore/ChannelMapStore.ts:173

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

Defined in: stores/ChannelMapStore/ChannelMapStore.ts:183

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

Defined in: stores/ChannelMapStore/ChannelMapStore.ts:132

Sets the first channel at the top-left corner to the previous channel.

#### Returns

`void`

***

### setPrevPage()

```ts
setPrevPage(): void;
```

Defined in: stores/ChannelMapStore/ChannelMapStore.ts:142

Moves to the previous page of channels.

#### Returns

`void`

***

### setShowChannelString()

```ts
setShowChannelString(show): void;
```

Defined in: stores/ChannelMapStore/ChannelMapStore.ts:193

Show or hide the channel string.

#### Parameters

##### show

`boolean`

True to show, false to hide.

#### Returns

`void`

***

### setShowFrequencyString()

```ts
setShowFrequencyString(show): void;
```

Defined in: stores/ChannelMapStore/ChannelMapStore.ts:201

Show or hide the frequency string.

#### Parameters

##### show

`boolean`

True to show, false to hide.

#### Returns

`void`

***

### setShowFrequencyStringUnit()

```ts
setShowFrequencyStringUnit(show): void;
```

Defined in: stores/ChannelMapStore/ChannelMapStore.ts:217

Show or hide the unit of the frequency string.

#### Parameters

##### show

`boolean`

True to show, false to hide.

#### Returns

`void`

***

### setShowVelocityString()

```ts
setShowVelocityString(show): void;
```

Defined in: stores/ChannelMapStore/ChannelMapStore.ts:209

Show or hide the velocity string.

#### Parameters

##### show

`boolean`

True to show, false to hide.

#### Returns

`void`

***

### setShowVelocityStringUnit()

```ts
setShowVelocityStringUnit(show): void;
```

Defined in: stores/ChannelMapStore/ChannelMapStore.ts:225

Show or hide the unit of the velocity string.

#### Parameters

##### show

`boolean`

True to show, false to hide.

#### Returns

`void`

***

### setStartChannel()

```ts
setStartChannel(startChannel): void;
```

Defined in: stores/ChannelMapStore/ChannelMapStore.ts:123

Sets the first channel at the top-left corner. Skips when the channel is out of range.

#### Parameters

##### startChannel

`number`

The first channel at the top-left corner.

#### Returns

`void`
