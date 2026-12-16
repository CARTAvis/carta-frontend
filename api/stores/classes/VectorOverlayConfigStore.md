> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: VectorOverlayConfigStore

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:11

## Constructors

### Constructor

```ts
new VectorOverlayConfigStore(preferenceStore, frame): VectorOverlayConfigStore;
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:43

#### Parameters

##### preferenceStore

[`PreferenceStore`](https://cartavis.org/carta-frontend/api/stores/classes/PreferenceStore.md)

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/api/stores/classes/FrameStore.md)

#### Returns

`VectorOverlayConfigStore`

## Properties

### angularSource

```ts
angularSource: VectorOverlaySource = VectorOverlaySource.Current;
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:14

***

### color

```ts
color: RGBColor;
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:29

***

### colormap

```ts
colormap: string = "";
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:30

***

### colormapBias

```ts
colormapBias: number = 0.0;
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:32

***

### colormapContrast

```ts
colormapContrast: number = 1.0;
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:31

***

### intensityMax

```ts
intensityMax: number | undefined = undefined;
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:36

***

### intensityMin

```ts
intensityMin: number | undefined = undefined;
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:35

***

### intensitySource

```ts
intensitySource: VectorOverlaySource = VectorOverlaySource.Current;
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:15

***

### isColormapEnabled

```ts
isColormapEnabled: boolean = false;
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:28

***

### isDebiasing

```ts
isDebiasing: boolean = false;
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:20

***

### isEnabled

```ts
isEnabled: boolean = false;
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:13

***

### isFractionalIntensity

```ts
isFractionalIntensity: boolean = false;
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:16

***

### isThresholdEnabled

```ts
isThresholdEnabled: boolean = false;
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:18

***

### isVisible

```ts
isVisible: boolean = true;
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:26

***

### lengthMax

```ts
lengthMax: number = VectorOverlayConfigStore.defaultLengthMax;
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:34

***

### lengthMin

```ts
lengthMin: number = VectorOverlayConfigStore.defaultLengthMin;
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:33

***

### pixelAveraging

```ts
pixelAveraging: number = 0;
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:17

***

### qError

```ts
qError: number = 0;
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:21

***

### rotationOffset

```ts
rotationOffset: number = 0;
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:37

***

### thickness

```ts
thickness: number = 1;
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:27

***

### threshold

```ts
threshold: number = 0;
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:19

***

### thresholdOption

```ts
thresholdOption: any = CARTA.PolarizationType.I;
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:23

***

### uError

```ts
uError: number = 0;
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:22

***

### defaultLengthMax

```ts
static defaultLengthMax: number = 20;
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:41

***

### defaultLengthMin

```ts
static defaultLengthMin: number = 0;
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:40

## Methods

### setColor()

```ts
setColor(color): void;
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:95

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

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:106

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

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:114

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

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:118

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

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:110

#### Parameters

##### isColormapEnabled

`boolean`

#### Returns

`void`

***

### setEnabled()

```ts
setEnabled(isEnabled): void;
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:58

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

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:127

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

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:122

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

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:132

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

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:102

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

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:62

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

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:66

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

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:70

#### Parameters

##### angularSource

[`VectorOverlaySource`](https://cartavis.org/carta-frontend/api/enums/enumerations/VectorOverlaySource.md)

##### intensitySource

[`VectorOverlaySource`](https://cartavis.org/carta-frontend/api/enums/enumerations/VectorOverlaySource.md)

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

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:136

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

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:140

#### Returns

`void`

***

### updateFromWorkspace()

```ts
updateFromWorkspace(config): void;
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayConfigStore.ts:144

#### Parameters

##### config

[`WorkspaceVectorOverlayConfig`](https://cartavis.org/carta-frontend/api/models/interfaces/WorkspaceVectorOverlayConfig.md)

#### Returns

`void`
