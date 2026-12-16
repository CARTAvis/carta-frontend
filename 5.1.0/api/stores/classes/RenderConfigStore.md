> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: RenderConfigStore

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:20

## Constructors

### Constructor

```ts
new RenderConfigStore(preference, frame): RenderConfigStore;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:205

#### Parameters

##### preference

[`PreferenceStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/PreferenceStore.md)

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md)

#### Returns

`RenderConfigStore`

## Properties

### alpha

```ts
alpha: number;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:185

***

### bias

```ts
bias: number;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:182

***

### channelHistogram

```ts
channelHistogram: IHistogram;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:187

***

### colorMapIndex

```ts
colorMapIndex: number;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:181

***

### contrast

```ts
contrast: number;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:183

***

### cubeHistogram

```ts
cubeHistogram: IHistogram;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:188

***

### cubeHistogramProgress

```ts
cubeHistogramProgress: number;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:191

***

### customColormapHexEnd

```ts
customColormapHexEnd: string;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:200

***

### customColormapHexStart

```ts
customColormapHexStart: string;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:201

***

### gamma

```ts
gamma: number;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:184

***

### histChannel

```ts
histChannel: number;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:193

***

### inverted

```ts
inverted: boolean;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:186

***

### preference

```ts
readonly preference: PreferenceStore;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:206

***

### previewHistogramMax

```ts
previewHistogramMax: number;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:198

***

### previewHistogramMin

```ts
previewHistogramMin: number;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:199

***

### scaleMax

```ts
scaleMax: number[];
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:196

***

### scaleMin

```ts
scaleMin: number[];
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:195

***

### scaling

```ts
scaling: FrameScaling;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:180

***

### selectedPercentile

```ts
selectedPercentile: number[];
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:192

***

### stokesIndex

```ts
stokesIndex: number;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:194

***

### useCubeHistogram

```ts
useCubeHistogram: boolean;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:189

***

### useCubeHistogramContours

```ts
useCubeHistogramContours: boolean;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:190

***

### visible

```ts
visible: boolean;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:197

***

### ALPHA_MAX

```ts
readonly static ALPHA_MAX: 1000000 = 1000000;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:174

***

### ALPHA_MIN

```ts
readonly static ALPHA_MIN: 0.1 = 0.1;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:173

***

### BIAS_MAX

```ts
readonly static BIAS_MAX: 1 = 1;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:176

***

### BIAS_MIN

```ts
readonly static BIAS_MIN: -1 = -1;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:175

***

### COLOR_MAPS_ALL

```ts
readonly static COLOR_MAPS_ALL: string[];
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:33

All provided colormaps.

***

### COLOR_MAPS_CUSTOM

```ts
readonly static COLOR_MAPS_CUSTOM: "custom" = "custom";
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:166

***

### COLOR_MAPS_MONO

```ts
readonly static COLOR_MAPS_MONO: Map<string, string>;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:155

Some commonly used single-color gradients.

***

### COLOR_MAPS_PANEL

```ts
readonly static COLOR_MAPS_PANEL: "color_panel" = "color_panel";
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:167

***

### COLOR_MAPS_SELECTED

```ts
readonly static COLOR_MAPS_SELECTED: string[];
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:125

The selected colormaps shown in the option.

***

### CONTRAST_MAX

```ts
readonly static CONTRAST_MAX: 2 = 2;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:178

***

### CONTRAST_MIN

```ts
readonly static CONTRAST_MIN: 0 = 0;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:177

***

### CUSTOM_COLOR_MAP_INDEX

```ts
readonly static CUSTOM_COLOR_MAP_INDEX: -1 = -1;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:165

***

### GAMMA_MAX

```ts
readonly static GAMMA_MAX: 2 = 2;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:172

***

### GAMMA_MIN

```ts
readonly static GAMMA_MIN: 0.1 = 0.1;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:171

***

### PERCENTILE_RANKS

```ts
readonly static PERCENTILE_RANKS: number[];
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:169

***

### SCALING_TYPES

```ts
readonly static SCALING_TYPES: Map<FrameScaling, string>;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:21

## Accessors

### colorMap

#### Get Signature

```ts
get colorMap(): string;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:246

##### Returns

`string`

***

### colorscaleArray

#### Get Signature

```ts
get colorscaleArray(): any[];
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:260

##### Returns

`any`\[]

***

### contourHistogram

#### Get Signature

```ts
get contourHistogram(): IHistogram;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:318

##### Returns

`IHistogram`

***

### customColorGradient

#### Get Signature

```ts
get customColorGradient(): object;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:256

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
get histogram(): IHistogram;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:310

##### Returns

`IHistogram`

***

### histogramMax

#### Get Signature

```ts
get histogramMax(): any;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:386

##### Returns

`any`

***

### histogramMin

#### Get Signature

```ts
get histogramMin(): number;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:379

##### Returns

`number`

***

### monoColormapHex

#### Get Signature

```ts
get monoColormapHex(): string;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:498

##### Returns

`string`

***

### scaleMaxVal

#### Get Signature

```ts
get scaleMaxVal(): number;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:330

##### Returns

`number`

***

### scaleMinVal

#### Get Signature

```ts
get scaleMinVal(): number;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:326

##### Returns

`number`

***

### scalingName

#### Get Signature

```ts
get scalingName(): string;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:301

##### Returns

`string`

***

### selectedPercentileVal

#### Get Signature

```ts
get selectedPercentileVal(): number;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:334

##### Returns

`number`

## Methods

### resetBias()

```ts
resetBias(): void;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:547

Set the bias to be default value 0.

#### Returns

`void`

***

### resetContrast()

```ts
resetContrast(): void;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:565

Set the contrast to be default value 1.

#### Returns

`void`

***

### setAlpha()

```ts
setAlpha(alpha): void;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:529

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

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:539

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

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:469

Set the colormap.

#### Parameters

##### colormap

`string`

The colormap name in [RenderConfigStore.COLOR_MAPS_ALL](#color_maps_all).

#### Returns

`void`

***

### setColorMapIndex()

```ts
setColorMapIndex(index): void;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:459

Set index of the colormap.

#### Parameters

##### index

`number`

The colormap index between -1 and array [RenderConfigStore.COLOR_MAPS_ALL](#color_maps_all) size. The index -1 is the custom color.

#### Returns

`void`

***

### setContrast()

```ts
setContrast(contrast): void;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:557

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

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:483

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

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:493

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

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:446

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

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:519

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

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:343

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
setInverted(inverted): void;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:575

Invert the colormap.

#### Parameters

##### inverted

`boolean`

True for inverting colormap.

#### Returns

`void`

***

### setPercentileRank()

```ts
setPercentileRank(rank): boolean;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:399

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

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:589

Set the upper boundary of the histogram in the preview image.

#### Parameters

##### histogramMax

`number`

The upper cut of the histogram.

#### Returns

`void`

***

### setPreviewHistogramMin()

```ts
setPreviewHistogramMin(histogramMin): void;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:598

Set the lower boundary of the histogram in the preview image.

#### Parameters

##### histogramMin

`number`

The lower cut of the histogram.

#### Returns

`void`

***

### setScaling()

```ts
setScaling(newScaling): void;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:507

Set the colormap scaling type.

#### Parameters

##### newScaling

[`FrameScaling`](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/FrameScaling.md)

The colormap scaling type [RenderConfigStore.SCALING_TYPES](#scaling_types).

#### Returns

`void`

***

### setStokesIndex()

```ts
setStokesIndex(val): void;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:352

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
setUseCubeHistogram(val): void;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:361

Use cube data instead of per channel data for the histogram.

#### Parameters

##### val

`boolean`

True for using the cube data.

#### Returns

`void`

***

### setUseCubeHistogramContours()

```ts
setUseCubeHistogramContours(val): void;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:375

Use cube data instead of per channel data for the contour.

#### Parameters

##### val

`boolean`

True for using the cube data.

#### Returns

`void`

***

### setVisible()

```ts
setVisible(visible): void;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:580

#### Parameters

##### visible

`boolean`

#### Returns

`void`

***

### toggleVisibility()

```ts
toggleVisibility(): void;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:602

#### Returns

`void`

***

### updateChannelHistogram()

```ts
updateChannelHistogram(histogram): void;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:425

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

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:432

#### Parameters

##### histogram

`IHistogram`

##### progress

`number`

#### Returns

`void`

***

### updateFrom()

```ts
updateFrom(other): void;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:615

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

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:630

#### Parameters

##### config

[`WorkspaceRenderConfig`](https://cartavis.org/carta-frontend/5.1.0/api/models/interfaces/WorkspaceRenderConfig.md)

#### Returns

`void`

***

### updateSiblings()

```ts
updateSiblings(): void;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:606

#### Returns

`void`

***

### IsColormapValid()

```ts
static IsColormapValid(colormap): boolean;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:238

#### Parameters

##### colormap

`string`

#### Returns

`boolean`

***

### IsGammaValid()

```ts
static IsGammaValid(gamma): boolean;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:234

#### Parameters

##### gamma

`number`

#### Returns

`boolean`

***

### IsPercentileValid()

```ts
static IsPercentileValid(percentile): boolean;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:242

#### Parameters

##### percentile

`number`

#### Returns

`boolean`

***

### IsScalingValid()

```ts
static IsScalingValid(scaling): boolean;
```

Defined in: stores/Frame/RenderConfigStore/RenderConfigStore.ts:230

#### Parameters

##### scaling

[`FrameScaling`](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/FrameScaling.md)

#### Returns

`boolean`
