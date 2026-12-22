> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: RenderConfigStore

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:10](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L10)

A store whose state can be saved as a config and applied again.

`TInput` is the type that [ConfigurableStore.applyConfig](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md#applyconfig) accepts. It is the config itself
when the config is validated before it reaches the store. It is [Persisted](https://cartavis.org/carta-frontend/next/api/models/index.md#persisted) when the store
validates the config.

## Implements

- [`ConfigurableStore`](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md)\<[`WorkspaceRenderConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceRenderConfig.md)>

## Constructors

### Constructor

```ts
new RenderConfigStore(preference, frame): RenderConfigStore;
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:66](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L66)

#### Parameters

##### preference

[`PreferenceStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/PreferenceStore.md)

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)

#### Returns

`RenderConfigStore`

## Properties

### alphaAsinh

```ts
alphaAsinh: number;
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:42](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L42)

***

### alphaLog

```ts
alphaLog: number;
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:39](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L39)

***

### alphaPower

```ts
alphaPower: number;
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:40](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L40)

***

### alphaSinh

```ts
alphaSinh: number;
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:41](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L41)

***

### bias

```ts
bias: number = 0;
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:36](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L36)

***

### channelHistogram

```ts
channelHistogram: any = undefined;
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:44](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L44)

***

### colorMapIndex

```ts
colorMapIndex: number = 0;
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:35](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L35)

***

### contrast

```ts
contrast: number = 1;
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:37](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L37)

***

### cubeHistogram

```ts
cubeHistogram: any = null;
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:45](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L45)

***

### cubeHistogramProgress

```ts
cubeHistogramProgress: number = 0;
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:48](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L48)

***

### customColormapHexEnd

```ts
customColormapHexEnd: string;
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:59](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L59)

***

### customColormapHexStart

```ts
customColormapHexStart: string;
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:60](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L60)

***

### gamma

```ts
gamma: number;
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:38](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L38)

***

### histChannel

```ts
histChannel: number = 0;
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:52](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L52)

***

### isCubeHistogramRequested

```ts
isCubeHistogramRequested: boolean = false;
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:50](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L50)

Whether the cube histogram was requested after it was last cleared. Without a request, its progress means nothing.

***

### isInverted

```ts
isInverted: boolean = false;
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:43](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L43)

***

### isUsingCubeHistogram

```ts
isUsingCubeHistogram: boolean = false;
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:46](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L46)

***

### isUsingCubeHistogramContours

```ts
isUsingCubeHistogramContours: boolean = false;
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:47](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L47)

***

### isVisible

```ts
isVisible: boolean = true;
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:56](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L56)

***

### preference

```ts
readonly preference: PreferenceStore;
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:67](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L67)

***

### previewHistogramMax

```ts
previewHistogramMax: number | null = null;
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:57](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L57)

***

### previewHistogramMin

```ts
previewHistogramMin: number | null = null;
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:58](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L58)

***

### scaleMax

```ts
scaleMax: number[];
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:55](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L55)

***

### scaleMin

```ts
scaleMin: number[];
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:54](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L54)

***

### scaling

```ts
scaling: FrameScaling;
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:34](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L34)

***

### selectedPercentile

```ts
selectedPercentile: number[];
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:51](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L51)

***

### stokesIndex

```ts
stokesIndex: number = 0;
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:53](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L53)

***

### COLOR_MAPS_CUSTOM

```ts
readonly static COLOR_MAPS_CUSTOM: "custom" = "custom";
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:14](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L14)

***

### COLOR_MAPS_PANEL

```ts
readonly static COLOR_MAPS_PANEL: "color_panel" = "color_panel";
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:15](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L15)

***

### CUSTOM_COLOR_MAP_INDEX

```ts
readonly static CUSTOM_COLOR_MAP_INDEX: -1 = -1;
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:13](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L13)

***

### PERCENTILE_RANKS

```ts
readonly static PERCENTILE_RANKS: number[];
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:17](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L17)

***

### SCALING_TYPES

```ts
readonly static SCALING_TYPES: ReadonlyMap<FrameScaling, string> = SUPPORTED_SCALING_TYPES;
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:11](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L11)

## Accessors

### alpha

#### Get Signature

```ts
get alpha(): number;
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:101](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L101)

##### Returns

`number`

***

### colorMap

#### Get Signature

```ts
get colorMap(): string;
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:131](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L131)

##### Returns

`string`

***

### colorscaleArray

#### Get Signature

```ts
get colorscaleArray(): (string | number)[];
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:145](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L145)

##### Returns

(`string` | `number`)\[]

***

### contourHistogram

#### Get Signature

```ts
get contourHistogram(): any;
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:209](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L209)

##### Returns

`any`

***

### customColorGradient

#### Get Signature

```ts
get customColorGradient(): object;
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:141](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L141)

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

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:201](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L201)

##### Returns

`any`

***

### histogramMax

#### Get Signature

```ts
get histogramMax(): any;
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:277](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L277)

##### Returns

`any`

***

### histogramMin

#### Get Signature

```ts
get histogramMin(): number | undefined;
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:270](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L270)

##### Returns

`number` | `undefined`

***

### monoColormapHex

#### Get Signature

```ts
get monoColormapHex(): string | undefined;
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:405](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L405)

##### Returns

`string` | `undefined`

***

### scaleMaxVal

#### Get Signature

```ts
get scaleMaxVal(): number;
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:221](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L221)

##### Returns

`number`

***

### scaleMinVal

#### Get Signature

```ts
get scaleMinVal(): number;
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:217](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L217)

##### Returns

`number`

***

### scalingName

#### Get Signature

```ts
get scalingName(): string;
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:192](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L192)

##### Returns

`string`

***

### selectedPercentileVal

#### Get Signature

```ts
get selectedPercentileVal(): number;
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:225](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L225)

##### Returns

`number`

***

### BIAS_MAX

#### Get Signature

```ts
get static BIAS_MAX(): number;
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:23](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L23)

##### Returns

`number`

***

### BIAS_MIN

#### Get Signature

```ts
get static BIAS_MIN(): number;
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:20](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L20)

##### Returns

`number`

***

### CONTRAST_MAX

#### Get Signature

```ts
get static CONTRAST_MAX(): number;
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:29](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L29)

##### Returns

`number`

***

### CONTRAST_MIN

#### Get Signature

```ts
get static CONTRAST_MIN(): number;
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:26](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L26)

##### Returns

`number`

## Methods

### applyConfig()

```ts
applyConfig(config): void;
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:578](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L578)

#### Parameters

##### config

[`WorkspaceRenderConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceRenderConfig.md)

#### Returns

`void`

#### Implementation of

[`ConfigurableStore`](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md).[`applyConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md#applyconfig)

***

### awaitCompleteCubeHistogram()

```ts
awaitCompleteCubeHistogram(): void;
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:617](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L617)

Keep the range as it is until the cube histogram is complete. Then take the percentile from the
histogram.

A restore calls this because the range that it applied is already the range that the cube
histogram will give.

#### Returns

`void`

***

### getScalingParameter()

```ts
getScalingParameter(scaling): number;
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:116](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L116)

#### Parameters

##### scaling

[`FrameScaling`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/FrameScaling.md)

#### Returns

`number`

***

### keepRangeWithoutCubeHistogram()

```ts
keepRangeWithoutCubeHistogram(stokesIndex?): void;
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:629](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L629)

Stop waiting for the cube histogram, and keep the range as a custom range. Then the range no
longer follows a histogram that will not come.

#### Parameters

##### stokesIndex?

`number` = `...`

The polarization whose range is kept. This is the Stokes of the image. The
store learns the Stokes only when a channel histogram arrives, so for an image that was not in
view, the store may still have another Stokes.

#### Returns

`void`

***

### markCubeHistogramRequested()

```ts
markCubeHistogramRequested(): void;
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:606](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L606)

Record that the cube histogram has been asked for.

#### Returns

`void`

***

### resetBias()

```ts
resetBias(): void;
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:480](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L480)

Set the bias to be default value 0.

#### Returns

`void`

***

### resetContrast()

```ts
resetContrast(): void;
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:510](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L510)

Set the contrast to be default value 1.

#### Returns

`void`

***

### setAlpha()

```ts
setAlpha(alpha): void;
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:435](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L435)

Set the alpha value for the current scaling type.

#### Parameters

##### alpha

`number`

The alpha value.

#### Returns

`void`

***

### setBias()

```ts
setBias(bias): void;
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:472](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L472)

Set the bias value.

#### Parameters

##### bias

`number`

The bias value of the colormap.

#### Returns

`void`

***

### setBiasContrast()

```ts
setBiasContrast(bias, contrast): void;
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:501](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L501)

Set bias and contrast together.

#### Parameters

##### bias

`number`

The bias value of the colormap.

##### contrast

`number`

The contrast value of the colormap.

#### Returns

`void`

***

### setColorMap()

```ts
setColorMap(colormap): void;
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:376](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L376)

Set the colormap.

#### Parameters

##### colormap

`string`

The colormap name in [COLOR_MAPS_ALL](https://cartavis.org/carta-frontend/next/api/utilities/index.md#color_maps_all).

#### Returns

`void`

***

### setColorMapIndex()

```ts
setColorMapIndex(index): void;
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:366](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L366)

Set index of the colormap.

#### Parameters

##### index

`number`

The colormap index between -1 and array [COLOR_MAPS_ALL](https://cartavis.org/carta-frontend/next/api/utilities/index.md#color_maps_all) size. The index -1 is the custom color.

#### Returns

`void`

***

### setContrast()

```ts
setContrast(contrast): void;
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:490](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L490)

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

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:390](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L390)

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

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:400](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L400)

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

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:353](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L353)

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

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:426](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L426)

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

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:234](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L234)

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

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:520](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L520)

Invert the colormap.

#### Parameters

##### isInverted

`boolean`

True for inverting colormap.

#### Returns

`void`

***

### setPercentileRank()

```ts
setPercentileRank(rank): boolean;
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:290](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L290)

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

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:534](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L534)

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

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:543](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L543)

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

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:414](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L414)

Set the colormap scaling type.

#### Parameters

##### newScaling

[`FrameScaling`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/FrameScaling.md)

The colormap scaling type in [SUPPORTED_SCALING_TYPES](https://cartavis.org/carta-frontend/next/api/utilities/index.md#supported_scaling_types).

#### Returns

`void`

***

### setScalingParameter()

```ts
setScalingParameter(scaling, value): void;
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:439](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L439)

#### Parameters

##### scaling

[`FrameScaling`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/FrameScaling.md)

##### value

`number`

#### Returns

`void`

***

### setStokesIndex()

```ts
setStokesIndex(val): void;
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:243](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L243)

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

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:252](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L252)

Use cube data instead of per channel data for the histogram.

#### Parameters

##### isUsingCubeHistogram

`boolean`

True for using the cube data.

#### Returns

`void`

***

### setUseCubeHistogramContours()

```ts
setUseCubeHistogramContours(isUsingCubeHistogramContours): void;
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:266](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L266)

Use cube data instead of per channel data for the contour.

#### Parameters

##### isUsingCubeHistogramContours

`boolean`

True for using the cube data.

#### Returns

`void`

***

### setVisible()

```ts
setVisible(isVisible): void;
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:525](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L525)

#### Parameters

##### isVisible

`boolean`

#### Returns

`void`

***

### toConfig()

```ts
toConfig(): WorkspaceRenderConfig;
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:637](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L637)

#### Returns

[`WorkspaceRenderConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceRenderConfig.md)

#### Implementation of

[`ConfigurableStore`](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md).[`toConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md#toconfig)

***

### toggleVisibility()

```ts
toggleVisibility(): void;
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:547](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L547)

#### Returns

`void`

***

### updateChannelHistogram()

```ts
updateChannelHistogram(histogram): void;
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:323](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L323)

#### Parameters

##### histogram

`$Properties`

#### Returns

`void`

***

### updateCubeHistogram()

```ts
updateCubeHistogram(histogram, progress): void;
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:330](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L330)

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

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:560](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L560)

#### Parameters

##### other

`RenderConfigStore`

#### Returns

`void`

***

### updateSiblings()

```ts
updateSiblings(): void;
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:551](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L551)

#### Returns

`void`

***

### isColormapValid()

```ts
static isColormapValid(colormap): boolean;
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:93](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L93)

#### Parameters

##### colormap

`string`

#### Returns

`boolean`

***

### isPercentileValid()

```ts
static isPercentileValid(percentile): boolean;
```

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:97](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L97)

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

Defined in: [src/stores/Frame/RenderConfigStore/RenderConfigStore.ts:89](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RenderConfigStore/RenderConfigStore.ts#L89)

#### Parameters

##### scaling

[`FrameScaling`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/FrameScaling.md)

#### Returns

`boolean`
