> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: ChannelMapStore

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:9](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/ChannelMapStore/ChannelMapStore.ts#L9)

## Constructors

### Constructor

```ts
new ChannelMapStore(): ChannelMapStore;
```

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:22](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/ChannelMapStore/ChannelMapStore.ts#L22)

#### Returns

`ChannelMapStore`

## Properties

### color

```ts
color: string = ChannelMapStore.DEFAULT_LABEL_COLOR;
```

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:95](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/ChannelMapStore/ChannelMapStore.ts#L95)

The custom color used for rendering the channel map label.

***

### font

```ts
font: number = 0;
```

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:89](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/ChannelMapStore/ChannelMapStore.ts#L89)

Font index used for rendering the channel map label.

***

### fontSize

```ts
fontSize: number = 12;
```

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:91](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/ChannelMapStore/ChannelMapStore.ts#L91)

Font size in pixels used for rendering the channel map label.

***

### hasCustomColor

```ts
hasCustomColor: boolean = false;
```

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:93](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/ChannelMapStore/ChannelMapStore.ts#L93)

Indicates whether to use a custom color for rendering the channel map label.

***

### isChannelMapEnabled

```ts
isChannelMapEnabled: boolean = false;
```

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:77](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/ChannelMapStore/ChannelMapStore.ts#L77)

Indicates whether the channel map mode is enabled.

***

### numColumns

```ts
numColumns: number = 2;
```

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:73](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/ChannelMapStore/ChannelMapStore.ts#L73)

The number of columns in the image view.

***

### numRows

```ts
numRows: number = 2;
```

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:75](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/ChannelMapStore/ChannelMapStore.ts#L75)

The number of rows in the image view.

***

### pixelHighlightValue

```ts
pixelHighlightValue: number = NaN;
```

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:69](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/ChannelMapStore/ChannelMapStore.ts#L69)

The threshold value below which pixels are displayed in grayscale.

***

### shouldShowChannelString

```ts
shouldShowChannelString: boolean = false;
```

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:79](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/ChannelMapStore/ChannelMapStore.ts#L79)

Indicates whether to show the channel string.

***

### shouldShowFrequencyString

```ts
shouldShowFrequencyString: boolean = false;
```

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:81](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/ChannelMapStore/ChannelMapStore.ts#L81)

Indicates whether to show the frequency string.

***

### shouldShowFrequencyStringUnit

```ts
shouldShowFrequencyStringUnit: boolean = true;
```

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:85](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/ChannelMapStore/ChannelMapStore.ts#L85)

Indicates whether to show the unit of the frequency string.

***

### shouldShowVelocityString

```ts
shouldShowVelocityString: boolean = false;
```

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:83](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/ChannelMapStore/ChannelMapStore.ts#L83)

Indicates whether to show the velocity string.

***

### shouldShowVelocityStringUnit

```ts
shouldShowVelocityStringUnit: boolean = true;
```

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:87](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/ChannelMapStore/ChannelMapStore.ts#L87)

Indicates whether to show the unit of the velocity string.

***

### startChannel

```ts
startChannel: number = 0;
```

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:71](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/ChannelMapStore/ChannelMapStore.ts#L71)

The first channel at the top-left corner.

***

### DEFAULT_LABEL_COLOR

```ts
readonly static DEFAULT_LABEL_COLOR: "auto-light_gray" = "auto-light_gray";
```

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:20](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/ChannelMapStore/ChannelMapStore.ts#L20)

The default color used for rendering the channel map label.

## Accessors

### channelArray

#### Get Signature

```ts
get channelArray(): number[];
```

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:310](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/ChannelMapStore/ChannelMapStore.ts#L310)

The displayed channels in the image view.

##### Returns

`number`\[]

***

### displayedFrame

#### Get Signature

```ts
get displayedFrame(): FrameStore | null;
```

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:279](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/ChannelMapStore/ChannelMapStore.ts#L279)

The frame of the displayed image in the image view.

##### Returns

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md) | `null`

***

### displayedImage

#### Get Signature

```ts
get displayedImage(): ImageViewItem | null;
```

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:273](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/ChannelMapStore/ChannelMapStore.ts#L273)

The displayed image in the image view.

##### Returns

[`ImageViewItem`](https://cartavis.org/carta-frontend/next/api/models/index.md#imageviewitem) | `null`

***

### endChannel

#### Get Signature

```ts
get endChannel(): number;
```

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:305](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/ChannelMapStore/ChannelMapStore.ts#L305)

The last channel in the image view.

##### Returns

`number`

***

### numChannels

#### Get Signature

```ts
get numChannels(): number;
```

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:300](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/ChannelMapStore/ChannelMapStore.ts#L300)

The number of panels in the image view.

##### Returns

`number`

***

### totalChannelNum

#### Get Signature

```ts
get totalChannelNum(): number;
```

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:295](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/ChannelMapStore/ChannelMapStore.ts#L295)

The number of channels of the displayed image. Returns 1 if the information is unavailable.

##### Returns

`number`

***

### Instance

#### Get Signature

```ts
get static Instance(): ChannelMapStore;
```

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:12](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/ChannelMapStore/ChannelMapStore.ts#L12)

##### Returns

`ChannelMapStore`

## Methods

### handlePolarizationChanged()

```ts
handlePolarizationChanged(frame): void;
```

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:109](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/ChannelMapStore/ChannelMapStore.ts#L109)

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

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:123](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/ChannelMapStore/ChannelMapStore.ts#L123)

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

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:268](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/ChannelMapStore/ChannelMapStore.ts#L268)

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

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:260](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/ChannelMapStore/ChannelMapStore.ts#L260)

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

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:244](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/ChannelMapStore/ChannelMapStore.ts#L244)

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

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:252](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/ChannelMapStore/ChannelMapStore.ts#L252)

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

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:148](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/ChannelMapStore/ChannelMapStore.ts#L148)

Sets the first channel at the top-left corner to the next channel.

#### Returns

`void`

***

### setNextPage()

```ts
setNextPage(): void;
```

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:162](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/ChannelMapStore/ChannelMapStore.ts#L162)

Moves to the next page of channels.

#### Returns

`void`

***

### setNumColumns()

```ts
setNumColumns(numColumns): void;
```

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:174](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/ChannelMapStore/ChannelMapStore.ts#L174)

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

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:184](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/ChannelMapStore/ChannelMapStore.ts#L184)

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

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:194](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/ChannelMapStore/ChannelMapStore.ts#L194)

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

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:143](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/ChannelMapStore/ChannelMapStore.ts#L143)

Sets the first channel at the top-left corner to the previous channel.

#### Returns

`void`

***

### setPrevPage()

```ts
setPrevPage(): void;
```

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:153](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/ChannelMapStore/ChannelMapStore.ts#L153)

Moves to the previous page of channels.

#### Returns

`void`

***

### setShowChannelString()

```ts
setShowChannelString(shouldShow): void;
```

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:204](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/ChannelMapStore/ChannelMapStore.ts#L204)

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

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:212](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/ChannelMapStore/ChannelMapStore.ts#L212)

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

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:228](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/ChannelMapStore/ChannelMapStore.ts#L228)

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

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:220](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/ChannelMapStore/ChannelMapStore.ts#L220)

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

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:236](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/ChannelMapStore/ChannelMapStore.ts#L236)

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

Defined in: [src/stores/ChannelMapStore/ChannelMapStore.ts:134](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/ChannelMapStore/ChannelMapStore.ts#L134)

Sets the first channel at the top-left corner. Skips when the channel is out of range.

#### Parameters

##### startChannel

`number`

The first channel at the top-left corner.

#### Returns

`void`
