> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: ContourConfigStore

Defined in: [src/stores/Frame/ContourStore/ContourConfigStore.ts:10](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Frame/ContourStore/ContourConfigStore.ts#L10)

A store whose state can be saved as a config and applied again.

`TInput` is the type that [ConfigurableStore.applyConfig](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md#applyconfig) accepts. It is the config itself
when the config is validated before it reaches the store. It is [Persisted](https://cartavis.org/carta-frontend/next/api/models/index.md#persisted) when the store
validates the config.

## Implements

- [`ConfigurableStore`](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md)\<
  \| [`WorkspaceContourConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceContourConfig.md)
  \| `undefined`, [`WorkspaceContourConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceContourConfig.md)>

## Constructors

### Constructor

```ts
new ContourConfigStore(preferenceStore): ContourConfigStore;
```

Defined in: [src/stores/Frame/ContourStore/ContourConfigStore.ts:28](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Frame/ContourStore/ContourConfigStore.ts#L28)

#### Parameters

##### preferenceStore

[`PreferenceStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/PreferenceStore.md)

#### Returns

`ContourConfigStore`

## Properties

### color

```ts
color: RgbaColor;
```

Defined in: [src/stores/Frame/ContourStore/ContourConfigStore.ts:16](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Frame/ContourStore/ContourConfigStore.ts#L16)

***

### colormap

```ts
colormap: string;
```

Defined in: [src/stores/Frame/ContourStore/ContourConfigStore.ts:19](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Frame/ContourStore/ContourConfigStore.ts#L19)

***

### colormapBias

```ts
colormapBias: number = 0.0;
```

Defined in: [src/stores/Frame/ContourStore/ContourConfigStore.ts:21](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Frame/ContourStore/ContourConfigStore.ts#L21)

***

### colormapContrast

```ts
colormapContrast: number = 1.0;
```

Defined in: [src/stores/Frame/ContourStore/ContourConfigStore.ts:20](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Frame/ContourStore/ContourConfigStore.ts#L20)

***

### dashMode

```ts
dashMode: ContourDashMode = ContourDashMode.NegativeOnly;
```

Defined in: [src/stores/Frame/ContourStore/ContourConfigStore.ts:22](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Frame/ContourStore/ContourConfigStore.ts#L22)

***

### isColormapEnabled

```ts
isColormapEnabled: boolean = false;
```

Defined in: [src/stores/Frame/ContourStore/ContourConfigStore.ts:17](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Frame/ContourStore/ContourConfigStore.ts#L17)

***

### isColormapInverted

```ts
isColormapInverted: boolean = false;
```

Defined in: [src/stores/Frame/ContourStore/ContourConfigStore.ts:18](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Frame/ContourStore/ContourConfigStore.ts#L18)

***

### isEnabled

```ts
isEnabled: boolean = false;
```

Defined in: [src/stores/Frame/ContourStore/ContourConfigStore.ts:11](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Frame/ContourStore/ContourConfigStore.ts#L11)

***

### isVisible

```ts
isVisible: boolean = true;
```

Defined in: [src/stores/Frame/ContourStore/ContourConfigStore.ts:24](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Frame/ContourStore/ContourConfigStore.ts#L24)

***

### levels

```ts
levels: number[] = [];
```

Defined in: [src/stores/Frame/ContourStore/ContourConfigStore.ts:12](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Frame/ContourStore/ContourConfigStore.ts#L12)

***

### smoothingFactor

```ts
smoothingFactor: number;
```

Defined in: [src/stores/Frame/ContourStore/ContourConfigStore.ts:14](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Frame/ContourStore/ContourConfigStore.ts#L14)

***

### smoothingMode

```ts
smoothingMode: SmoothingMode;
```

Defined in: [src/stores/Frame/ContourStore/ContourConfigStore.ts:13](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Frame/ContourStore/ContourConfigStore.ts#L13)

***

### thickness

```ts
thickness: number;
```

Defined in: [src/stores/Frame/ContourStore/ContourConfigStore.ts:23](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Frame/ContourStore/ContourConfigStore.ts#L23)

## Methods

### applyConfig()

```ts
applyConfig(config): void;
```

Defined in: [src/stores/Frame/ContourStore/ContourConfigStore.ts:101](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Frame/ContourStore/ContourConfigStore.ts#L101)

Applies the settings that a workspace saved. A setting that is left out or not valid keeps its
value. The contours of an image that opens start from the preferences. The colormap inversion
is the exception. A workspace that leaves it out was saved before CARTA could invert the
colormap, so the colormap is not inverted.

#### Parameters

##### config

[`WorkspaceContourConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceContourConfig.md)

#### Returns

`void`

#### Implementation of

[`ConfigurableStore`](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md).[`applyConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md#applyconfig)

***

### setColor()

```ts
setColor(color): void;
```

Defined in: [src/stores/Frame/ContourStore/ContourConfigStore.ts:52](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Frame/ContourStore/ContourConfigStore.ts#L52)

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

Defined in: [src/stores/Frame/ContourStore/ContourConfigStore.ts:67](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Frame/ContourStore/ContourConfigStore.ts#L67)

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

Defined in: [src/stores/Frame/ContourStore/ContourConfigStore.ts:79](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Frame/ContourStore/ContourConfigStore.ts#L79)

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

Defined in: [src/stores/Frame/ContourStore/ContourConfigStore.ts:83](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Frame/ContourStore/ContourConfigStore.ts#L83)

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

Defined in: [src/stores/Frame/ContourStore/ContourConfigStore.ts:71](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Frame/ContourStore/ContourConfigStore.ts#L71)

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

Defined in: [src/stores/Frame/ContourStore/ContourConfigStore.ts:75](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Frame/ContourStore/ContourConfigStore.ts#L75)

#### Parameters

##### isColormapInverted

`boolean`

#### Returns

`void`

***

### setContourConfiguration()

```ts
setContourConfiguration(
   levels, 
   smoothingMode, 
   smoothingFactor
): void;
```

Defined in: [src/stores/Frame/ContourStore/ContourConfigStore.ts:45](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Frame/ContourStore/ContourConfigStore.ts#L45)

#### Parameters

##### levels

`number`\[]

##### smoothingMode

`SmoothingMode`

##### smoothingFactor

`number`

#### Returns

`void`

***

### setDashMode()

```ts
setDashMode(mode): void;
```

Defined in: [src/stores/Frame/ContourStore/ContourConfigStore.ts:59](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Frame/ContourStore/ContourConfigStore.ts#L59)

#### Parameters

##### mode

[`ContourDashMode`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/ContourDashMode.md)

#### Returns

`void`

***

### setEnabled()

```ts
setEnabled(isEnabled): void;
```

Defined in: [src/stores/Frame/ContourStore/ContourConfigStore.ts:41](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Frame/ContourStore/ContourConfigStore.ts#L41)

#### Parameters

##### isEnabled

`boolean`

#### Returns

`void`

***

### setThickness()

```ts
setThickness(val): void;
```

Defined in: [src/stores/Frame/ContourStore/ContourConfigStore.ts:63](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Frame/ContourStore/ContourConfigStore.ts#L63)

#### Parameters

##### val

`number`

#### Returns

`void`

***

### setVisible()

```ts
setVisible(isVisible): void;
```

Defined in: [src/stores/Frame/ContourStore/ContourConfigStore.ts:87](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Frame/ContourStore/ContourConfigStore.ts#L87)

#### Parameters

##### isVisible

`boolean`

#### Returns

`void`

***

### toConfig()

```ts
toConfig(): 
  | WorkspaceContourConfig
  | undefined;
```

Defined in: [src/stores/Frame/ContourStore/ContourConfigStore.ts:139](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Frame/ContourStore/ContourConfigStore.ts#L139)

#### Returns

\| [`WorkspaceContourConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceContourConfig.md)
\| `undefined`

#### Implementation of

[`ConfigurableStore`](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md).[`toConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md#toconfig)

***

### toggleVisibility()

```ts
toggleVisibility(): void;
```

Defined in: [src/stores/Frame/ContourStore/ContourConfigStore.ts:91](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Frame/ContourStore/ContourConfigStore.ts#L91)

#### Returns

`void`

***

### toUnappliedConfig()

```ts
toUnappliedConfig(): 
  | WorkspaceContourConfig
  | undefined;
```

Defined in: [src/stores/Frame/ContourStore/ContourConfigStore.ts:148](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Frame/ContourStore/ContourConfigStore.ts#L148)

Returns the settings when the contours are off. Otherwise returns undefined. The settings are
returned even when they are the ones that a new image starts with, because another user's
preferences can give a new image other settings.

#### Returns

\| [`WorkspaceContourConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceContourConfig.md)
\| `undefined`
