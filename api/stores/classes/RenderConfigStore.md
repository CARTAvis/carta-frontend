> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: RenderConfigStore

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:10

## Constructors

### Constructor

```ts
new RenderConfigStore(preference, frame): RenderConfigStore;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:60

#### Parameters

##### preference

[`PreferenceStore`](https://cartavis.org/carta-frontend/api/stores/classes/PreferenceStore.md)

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/api/stores/classes/FrameStore.md)

#### Returns

`RenderConfigStore`

## Properties

### alpha

```ts
alpha: number;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:40

***

### bias

```ts
bias: number = 0;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:37

***

### channelHistogram

```ts
channelHistogram: IHistogram;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:42

***

### colorMapIndex

```ts
colorMapIndex: number = 0;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:36

***

### contrast

```ts
contrast: number = 1;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:38

***

### cubeHistogram

```ts
cubeHistogram: any = null;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:43

***

### cubeHistogramProgress

```ts
cubeHistogramProgress: number = 0;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:46

***

### customColormapHexEnd

```ts
customColormapHexEnd: string;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:55

***

### customColormapHexStart

```ts
customColormapHexStart: string;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:56

***

### gamma

```ts
gamma: number;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:39

***

### histChannel

```ts
histChannel: number = 0;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:48

***

### isInverted

```ts
isInverted: boolean = false;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:41

***

### isUsingCubeHistogram

```ts
isUsingCubeHistogram: boolean = false;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:44

***

### isUsingCubeHistogramContours

```ts
isUsingCubeHistogramContours: boolean = false;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:45

***

### isVisible

```ts
isVisible: boolean = true;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:52

***

### preference

```ts
readonly preference: PreferenceStore;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:61

***

### previewHistogramMax

```ts
previewHistogramMax: number | null = null;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:53

***

### previewHistogramMin

```ts
previewHistogramMin: number | null = null;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:54

***

### scaleMax

```ts
scaleMax: number[];
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:51

***

### scaleMin

```ts
scaleMin: number[];
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:50

***

### scaling

```ts
scaling: FrameScaling;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:35

***

### selectedPercentile

```ts
selectedPercentile: number[];
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:47

***

### stokesIndex

```ts
stokesIndex: number = 0;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:49

***

### ALPHA_MAX

```ts
readonly static ALPHA_MAX: 1000000 = 1000000;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:29

***

### ALPHA_MIN

```ts
readonly static ALPHA_MIN: 0.1 = 0.1;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:28

***

### BIAS_MAX

```ts
readonly static BIAS_MAX: 1 = 1;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:31

***

### BIAS_MIN

```ts
readonly static BIAS_MIN: -1 = -1;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:30

***

### COLOR_MAPS_CUSTOM

```ts
readonly static COLOR_MAPS_CUSTOM: "custom" = "custom";
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:21

***

### COLOR_MAPS_PANEL

```ts
readonly static COLOR_MAPS_PANEL: "color_panel" = "color_panel";
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:22

***

### CONTRAST_MAX

```ts
readonly static CONTRAST_MAX: 2 = 2;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:33

***

### CONTRAST_MIN

```ts
readonly static CONTRAST_MIN: 0 = 0;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:32

***

### CUSTOM_COLOR_MAP_INDEX

```ts
readonly static CUSTOM_COLOR_MAP_INDEX: -1 = -1;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:20

***

### GAMMA_MAX

```ts
readonly static GAMMA_MAX: 2 = 2;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:27

***

### GAMMA_MIN

```ts
readonly static GAMMA_MIN: 0.1 = 0.1;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:26

***

### PERCENTILE_RANKS

```ts
readonly static PERCENTILE_RANKS: number[];
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:24

***

### SCALING_TYPES

```ts
readonly static SCALING_TYPES: Map<FrameScaling, string>;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:11

## Accessors

### colorMap

#### Get Signature

```ts
get colorMap(): string;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:95

##### Returns

`string`

***

### colorscaleArray

#### Get Signature

```ts
get colorscaleArray(): (string | number)[];
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:109

##### Returns

(`string` | `number`)\[]

***

### contourHistogram

#### Get Signature

```ts
get contourHistogram(): any;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:173

##### Returns

`any`

***

### customColorGradient

#### Get Signature

```ts
get customColorGradient(): object;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:105

##### Returns

`object`

###### color

```ts
color: Uint8ClampedArray;
```

###### size

```ts
size: number;
```

***

### histogram

#### Get Signature

```ts
get histogram(): any;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:165

##### Returns

`any`

***

### histogramMax

#### Get Signature

```ts
get histogramMax(): any;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:241

##### Returns

`any`

***

### histogramMin

#### Get Signature

```ts
get histogramMin(): number | undefined;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:234

##### Returns

`number` | `undefined`

***

### monoColormapHex

#### Get Signature

```ts
get monoColormapHex(): string | undefined;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:357

##### Returns

`string` | `undefined`

***

### scaleMaxVal

#### Get Signature

```ts
get scaleMaxVal(): number;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:185

##### Returns

`number`

***

### scaleMinVal

#### Get Signature

```ts
get scaleMinVal(): number;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:181

##### Returns

`number`

***

### scalingName

#### Get Signature

```ts
get scalingName(): string;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:156

##### Returns

`string`

***

### selectedPercentileVal

#### Get Signature

```ts
get selectedPercentileVal(): number;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:189

##### Returns

`number`

## Methods

### resetBias()

```ts
resetBias(): void;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:406

Set the bias to be default value 0.

#### Returns

`void`

***

### resetContrast()

```ts
resetContrast(): void;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:424

Set the contrast to be default value 1.

#### Returns

`void`

***

### setAlpha()

```ts
setAlpha(alpha): void;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:388

Set the alpha value for the scaling type Power.

#### Parameters

##### alpha

`number`

The alpha value of the scaling type Power.

#### Returns

`void`

***

### setBias()

```ts
setBias(bias): void;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:398

Set the bias value.

#### Parameters

##### bias

`number`

The bias value of the colormap.

#### Returns

`void`

***

### setColorMap()

```ts
setColorMap(colormap): void;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:328

Set the colormap.

#### Parameters

##### colormap

`string`

The colormap name in [COLOR_MAPS_ALL](https://cartavis.org/carta-frontend/api/utilities/index.md#color_maps_all).

#### Returns

`void`

***

### setColorMapIndex()

```ts
setColorMapIndex(index): void;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:318

Set index of the colormap.

#### Parameters

##### index

`number`

The colormap index between -1 and array [COLOR_MAPS_ALL](https://cartavis.org/carta-frontend/api/utilities/index.md#color_maps_all) size. The index -1 is the custom color.

#### Returns

`void`

***

### setContrast()

```ts
setContrast(contrast): void;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:416

Set the contrast value.

#### Parameters

##### contrast

`number`

The contrast value of the colormap.

#### Returns

`void`

***

### setCustomHexEnd()

```ts
setCustomHexEnd(colorHex): void;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:342

Set Hex to generate the custom colormap.

#### Parameters

##### colorHex

`string`

The Hex string.

#### Returns

`void`

***

### setCustomHexStart()

```ts
setCustomHexStart(colorHex): void;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:352

Set starting Hex to generate the custom colormap. The default color is black.

#### Parameters

##### colorHex

`string`

The Hex string.

#### Returns

`void`

***

### setCustomScale()

```ts
setCustomScale(minVal, maxVal): void;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:305

Set minimum and maximum values of the scaling.

#### Parameters

##### minVal

`number`

The minimum scaling value.

##### maxVal

`number`

The maximum scaling value.

#### Returns

`void`

***

### setGamma()

```ts
setGamma(gamma): void;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:378

Set the gamma value for the scaling type Gamma.

#### Parameters

##### gamma

`number`

The gamma value of the scaling type Gamma.

#### Returns

`void`

***

### setHistChannel()

```ts
setHistChannel(val): void;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:198

Set the channel number for the histogram.

#### Parameters

##### val

`number`

The channel number.

#### Returns

`void`

***

### setInverted()

```ts
setInverted(isInverted): void;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:434

Invert the colormap.

#### Parameters

##### isInverted

`boolean`

#### Returns

`void`

***

### setPercentileRank()

```ts
setPercentileRank(rank): boolean;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:254

Set the included histogram fraction for the colormap.

#### Parameters

##### rank

`number`

A value between 0 and 100.

#### Returns

`boolean`

A boolean for the checking purpose.

***

### setPreviewHistogramMax()

```ts
setPreviewHistogramMax(histogramMax): void;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:448

Set the upper boundary of the histogram in the preview image.

#### Parameters

##### histogramMax

`number` | `null`

The upper cut of the histogram.

#### Returns

`void`

***

### setPreviewHistogramMin()

```ts
setPreviewHistogramMin(histogramMin): void;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:457

Set the lower boundary of the histogram in the preview image.

#### Parameters

##### histogramMin

`number` | `null`

The lower cut of the histogram.

#### Returns

`void`

***

### setScaling()

```ts
setScaling(newScaling): void;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:366

Set the colormap scaling type.

#### Parameters

##### newScaling

[`FrameScaling`](https://cartavis.org/carta-frontend/api/enums/enumerations/FrameScaling.md)

The colormap scaling type [RenderConfigStore.SCALING_TYPES](#scaling_types).

#### Returns

`void`

***

### setStokesIndex()

```ts
setStokesIndex(val): void;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:207

Set the polarization index for the histogram.

#### Parameters

##### val

`number`

The polarization index from 0 to maximum 8 (depending on data).

#### Returns

`void`

***

### setUseCubeHistogram()

```ts
setUseCubeHistogram(isUsingCubeHistogram): void;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:216

Use cube data instead of per channel data for the histogram.

#### Parameters

##### isUsingCubeHistogram

`boolean`

#### Returns

`void`

***

### setUseCubeHistogramContours()

```ts
setUseCubeHistogramContours(isUsingCubeHistogramContours): void;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:230

Use cube data instead of per channel data for the contour.

#### Parameters

##### isUsingCubeHistogramContours

`boolean`

#### Returns

`void`

***

### setVisible()

```ts
setVisible(isVisible): void;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:439

#### Parameters

##### isVisible

`boolean`

#### Returns

`void`

***

### toggleVisibility()

```ts
toggleVisibility(): void;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:461

#### Returns

`void`

***

### updateChannelHistogram()

```ts
updateChannelHistogram(histogram): void;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:284

#### Parameters

##### histogram

`IHistogram`

#### Returns

`void`

***

### updateCubeHistogram()

```ts
updateCubeHistogram(histogram, progress): void;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:291

#### Parameters

##### histogram

`any`

##### progress

`number`

#### Returns

`void`

***

### updateFrom()

```ts
updateFrom(other): void;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:474

#### Parameters

##### other

`RenderConfigStore`

#### Returns

`void`

***

### updateFromWorkspace()

```ts
updateFromWorkspace(config): void;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:489

#### Parameters

##### config

[`WorkspaceRenderConfig`](https://cartavis.org/carta-frontend/api/models/interfaces/WorkspaceRenderConfig.md)

#### Returns

`void`

***

### updateSiblings()

```ts
updateSiblings(): void;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:465

#### Returns

`void`

***

### isColormapValid()

```ts
static isColormapValid(colormap): boolean;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:87

#### Parameters

##### colormap

`string`

#### Returns

`boolean`

***

### isGammaValid()

```ts
static isGammaValid(gamma): boolean;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:83

#### Parameters

##### gamma

`number`

#### Returns

`boolean`

***

### isPercentileValid()

```ts
static isPercentileValid(percentile): boolean;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:91

#### Parameters

##### percentile

`number`

#### Returns

`boolean`

***

### isScalingValid()

```ts
static isScalingValid(scaling): boolean;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:79

#### Parameters

##### scaling

[`FrameScaling`](https://cartavis.org/carta-frontend/api/enums/enumerations/FrameScaling.md)

#### Returns

`boolean`
