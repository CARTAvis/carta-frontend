> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: VectorOverlayConfigStore

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:16

## Constructors

### Constructor

```ts
new VectorOverlayConfigStore(preferenceStore, frame): VectorOverlayConfigStore;
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:49

#### Parameters

##### preferenceStore

[`PreferenceStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/PreferenceStore.md)

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md)

#### Returns

`VectorOverlayConfigStore`

## Properties

### angularSource

```ts
angularSource: VectorOverlaySource;
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:19

***

### color

```ts
color: RGBColor;
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:35

***

### colormap

```ts
colormap: string;
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:36

***

### colormapBias

```ts
colormapBias: number;
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:38

***

### colormapContrast

```ts
colormapContrast: number;
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:37

***

### colormapEnabled

```ts
colormapEnabled: boolean;
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:34

***

### debiasing

```ts
debiasing: boolean;
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:26

***

### enabled

```ts
enabled: boolean;
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:18

***

### fractionalIntensity

```ts
fractionalIntensity: boolean;
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:21

***

### intensityMax

```ts
intensityMax: number;
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:42

***

### intensityMin

```ts
intensityMin: number;
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:41

***

### intensitySource

```ts
intensitySource: VectorOverlaySource;
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:20

***

### lengthMax

```ts
lengthMax: number;
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:40

***

### lengthMin

```ts
lengthMin: number;
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:39

***

### pixelAveraging

```ts
pixelAveraging: number;
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:23

***

### pixelAveragingEnabled

```ts
pixelAveragingEnabled: boolean;
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:22

***

### qError

```ts
qError: number;
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:27

***

### rotationOffset

```ts
rotationOffset: number;
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:43

***

### thickness

```ts
thickness: number;
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:33

***

### threshold

```ts
threshold: number;
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:25

***

### thresholdEnabled

```ts
thresholdEnabled: boolean;
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:24

***

### thresholdOption

```ts
thresholdOption: any;
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:29

***

### uError

```ts
uError: number;
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:28

***

### visible

```ts
visible: boolean;
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:32

***

### DefaultLengthMax

```ts
static DefaultLengthMax: number = 20;
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:47

***

### DefaultLengthMin

```ts
static DefaultLengthMin: number = 0;
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:46

## Methods

### setColor()

```ts
setColor(color): void;
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:116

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

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:127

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

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:135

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

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:139

#### Parameters

##### val

`number`

#### Returns

`void`

***

### setColormapEnabled()

```ts
setColormapEnabled(val): void;
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:131

#### Parameters

##### val

`boolean`

#### Returns

`void`

***

### setEnabled()

```ts
setEnabled(val): void;
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:77

#### Parameters

##### val

`boolean`

#### Returns

`void`

***

### setIntensityRange()

```ts
setIntensityRange(min, max): void;
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:148

#### Parameters

##### min

`number`

##### max

`number`

#### Returns

`void`

***

### setLengthRange()

```ts
setLengthRange(min, max): void;
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:143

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

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:153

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

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:123

#### Parameters

##### val

`number`

#### Returns

`void`

***

### setThresholdEnabled()

```ts
setThresholdEnabled(val): void;
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:81

#### Parameters

##### val

`boolean`

#### Returns

`void`

***

### setThresholdOption()

```ts
setThresholdOption(val): void;
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:85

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
   pixelAveragingEnabled, 
   pixelAveraging, 
   fractionalIntensity, 
   thresholdEnabled, 
   threshold, 
   debiasing, 
   qError, 
   uError, 
   thresholdOption
): void;
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:89

#### Parameters

##### angularSource

[`VectorOverlaySource`](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/VectorOverlaySource.md)

##### intensitySource

[`VectorOverlaySource`](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/VectorOverlaySource.md)

##### pixelAveragingEnabled

`boolean`

##### pixelAveraging

`number`

##### fractionalIntensity

`boolean`

##### thresholdEnabled

`boolean`

##### threshold

`number`

##### debiasing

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
setVisible(visible): void;
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:157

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

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:161

#### Returns

`void`

***

### updateFromWorkspace()

```ts
updateFromWorkspace(config): void;
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:165

#### Parameters

##### config

[`WorkspaceVectorOverlayConfig`](https://cartavis.org/carta-frontend/5.1.0/api/models/interfaces/WorkspaceVectorOverlayConfig.md)

#### Returns

`void`
