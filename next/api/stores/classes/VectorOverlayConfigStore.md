> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: VectorOverlayConfigStore

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:11](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts#L11)

A store whose state can be saved as a config and applied again.

`TInput` is the type that [ConfigurableStore.applyConfig](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md#applyconfig) accepts. It is the config itself
when the config is validated before it reaches the store. It is [Persisted](https://cartavis.org/carta-frontend/next/api/models/index.md#persisted) when the store
validates the config.

## Implements

- [`ConfigurableStore`](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md)\<
  \| [`WorkspaceVectorOverlayConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceVectorOverlayConfig.md)
  \| `undefined`, [`WorkspaceVectorOverlayConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceVectorOverlayConfig.md)>

## Constructors

### Constructor

```ts
new VectorOverlayConfigStore(preferenceStore, frame): VectorOverlayConfigStore;
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:44](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts#L44)

#### Parameters

##### preferenceStore

[`PreferenceStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/PreferenceStore.md)

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)

#### Returns

`VectorOverlayConfigStore`

## Properties

### angularSource

```ts
angularSource: VectorOverlaySource = VectorOverlaySource.Current;
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:14](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts#L14)

***

### color

```ts
color: RgbaColor;
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:30](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts#L30)

***

### colormap

```ts
colormap: string = "";
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:31](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts#L31)

***

### colormapBias

```ts
colormapBias: number = 0.0;
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:33](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts#L33)

***

### colormapContrast

```ts
colormapContrast: number = 1.0;
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:32](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts#L32)

***

### intensityMax

```ts
intensityMax: number | undefined = undefined;
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:37](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts#L37)

***

### intensityMin

```ts
intensityMin: number | undefined = undefined;
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:36](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts#L36)

***

### intensitySource

```ts
intensitySource: VectorOverlaySource = VectorOverlaySource.Current;
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:15](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts#L15)

***

### isColormapEnabled

```ts
isColormapEnabled: boolean = false;
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:28](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts#L28)

***

### isColormapInverted

```ts
isColormapInverted: boolean = false;
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:29](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts#L29)

***

### isDebiasing

```ts
isDebiasing: boolean = false;
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:20](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts#L20)

***

### isEnabled

```ts
isEnabled: boolean = false;
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:13](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts#L13)

***

### isFractionalIntensity

```ts
isFractionalIntensity: boolean = false;
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:16](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts#L16)

***

### isThresholdEnabled

```ts
isThresholdEnabled: boolean = false;
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:18](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts#L18)

***

### isVisible

```ts
isVisible: boolean = true;
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:26](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts#L26)

***

### lengthMax

```ts
lengthMax: number = VectorOverlayConfigStore.defaultLengthMax;
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:35](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts#L35)

***

### lengthMin

```ts
lengthMin: number = VectorOverlayConfigStore.defaultLengthMin;
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:34](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts#L34)

***

### pixelAveraging

```ts
pixelAveraging: number = 0;
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:17](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts#L17)

***

### qError

```ts
qError: number = 0;
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:21](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts#L21)

***

### rotationOffset

```ts
rotationOffset: number = 0;
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:38](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts#L38)

***

### thickness

```ts
thickness: number = 1;
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:27](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts#L27)

***

### threshold

```ts
threshold: number = 0;
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:19](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts#L19)

***

### thresholdOption

```ts
thresholdOption: any = CARTA.PolarizationType.I;
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:23](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts#L23)

***

### uError

```ts
uError: number = 0;
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:22](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts#L22)

***

### defaultLengthMax

```ts
static defaultLengthMax: number = 20;
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:42](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts#L42)

***

### defaultLengthMin

```ts
static defaultLengthMin: number = 0;
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:41](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts#L41)

## Methods

### applyConfig()

```ts
applyConfig(config): void;
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:157](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts#L157)

Applies the settings that a workspace saved. A setting that is left out or not valid keeps its
value. The vector overlay of an image that opens starts from the preferences. The colormap
inversion is the exception. A workspace that leaves it out was saved before CARTA could invert
the colormap, so the colormap is not inverted.

#### Parameters

##### config

[`WorkspaceVectorOverlayConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceVectorOverlayConfig.md)

#### Returns

`void`

#### Implementation of

[`ConfigurableStore`](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md).[`applyConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md#applyconfig)

***

### setColor()

```ts
setColor(color): void;
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:97](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts#L97)

#### Parameters

##### color

`ColorInput`

#### Returns

`void`

***

### setColormap()

```ts
setColormap(colormap): void;
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:108](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts#L108)

#### Parameters

##### colormap

`string`

#### Returns

`void`

***

### setColormapBias()

```ts
setColormapBias(val): void;
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:120](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts#L120)

#### Parameters

##### val

`number`

#### Returns

`void`

***

### setColormapContrast()

```ts
setColormapContrast(val): void;
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:124](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts#L124)

#### Parameters

##### val

`number`

#### Returns

`void`

***

### setColormapEnabled()

```ts
setColormapEnabled(isColormapEnabled): void;
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:112](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts#L112)

#### Parameters

##### isColormapEnabled

`boolean`

#### Returns

`void`

***

### setColormapInverted()

```ts
setColormapInverted(isColormapInverted): void;
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:116](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts#L116)

#### Parameters

##### isColormapInverted

`boolean`

#### Returns

`void`

***

### setEnabled()

```ts
setEnabled(isEnabled): void;
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:60](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts#L60)

#### Parameters

##### isEnabled

`boolean`

#### Returns

`void`

***

### setIntensityRange()

```ts
setIntensityRange(min, max): void;
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:134](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts#L134)

Sets the intensity range. A value that is not a finite number, such as NaN from a cleared input, means automatic.

#### Parameters

##### min

`number` | `undefined`

##### max

`number` | `undefined`

#### Returns

`void`

***

### setLengthRange()

```ts
setLengthRange(min, max): void;
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:128](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts#L128)

#### Parameters

##### min

`number`

##### max

`number`

#### Returns

`void`

***

### setRotationOffset()

```ts
setRotationOffset(val): void;
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:139](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts#L139)

#### Parameters

##### val

`number`

#### Returns

`void`

***

### setThickness()

```ts
setThickness(val): void;
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:104](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts#L104)

#### Parameters

##### val

`number`

#### Returns

`void`

***

### setThresholdEnabled()

```ts
setThresholdEnabled(isThresholdEnabled): void;
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:64](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts#L64)

#### Parameters

##### isThresholdEnabled

`boolean`

#### Returns

`void`

***

### setThresholdOption()

```ts
setThresholdOption(val): void;
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:68](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts#L68)

#### Parameters

##### val

`any`

#### Returns

`void`

***

### setVectorOverlayConfiguration()

```ts
setVectorOverlayConfiguration(
   angularSource, 
   intensitySource, 
   pixelAveraging, 
   isFractionalIntensity, 
   isThresholdEnabled, 
   threshold, 
   isDebiasing, 
   qError, 
   uError, 
   thresholdOption
): void;
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:72](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts#L72)

#### Parameters

##### angularSource

[`VectorOverlaySource`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/VectorOverlaySource.md)

##### intensitySource

[`VectorOverlaySource`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/VectorOverlaySource.md)

##### pixelAveraging

`number`

##### isFractionalIntensity

`boolean`

##### isThresholdEnabled

`boolean`

##### threshold

`number`

##### isDebiasing

`boolean`

##### qError

`number`

##### uError

`number`

##### thresholdOption

`any`

#### Returns

`void`

***

### setVisible()

```ts
setVisible(isVisible): void;
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:143](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts#L143)

#### Parameters

##### isVisible

`boolean`

#### Returns

`void`

***

### toConfig()

```ts
toConfig(): 
  | WorkspaceVectorOverlayConfig
  | undefined;
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:228](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts#L228)

#### Returns

\| [`WorkspaceVectorOverlayConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceVectorOverlayConfig.md)
\| `undefined`

#### Implementation of

[`ConfigurableStore`](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md).[`toConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md#toconfig)

***

### toggleVisibility()

```ts
toggleVisibility(): void;
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:147](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts#L147)

#### Returns

`void`

***

### toUnappliedConfig()

```ts
toUnappliedConfig(): 
  | WorkspaceVectorOverlayConfig
  | undefined;
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:233](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts#L233)

Returns the settings when the vector overlay is off, as [ContourConfigStore.toUnappliedConfig](https://cartavis.org/carta-frontend/next/api/stores/classes/ContourConfigStore.md#tounappliedconfig) does. Otherwise returns undefined.

#### Returns

\| [`WorkspaceVectorOverlayConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceVectorOverlayConfig.md)
\| `undefined`
