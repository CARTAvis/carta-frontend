> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: ContourConfigStore

Defined in: stores/Frame/ContourStore/ContourConfigStore.ts:22

## Constructors

### Constructor

```ts
new ContourConfigStore(preferenceStore): ContourConfigStore;
```

Defined in: stores/Frame/ContourStore/ContourConfigStore.ts:39

#### Parameters

##### preferenceStore

[`PreferenceStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/PreferenceStore.md)

#### Returns

`ContourConfigStore`

## Properties

### color

```ts
color: RGBColor;
```

Defined in: stores/Frame/ContourStore/ContourConfigStore.ts:28

***

### colormap

```ts
colormap: string;
```

Defined in: stores/Frame/ContourStore/ContourConfigStore.ts:30

***

### colormapBias

```ts
colormapBias: number;
```

Defined in: stores/Frame/ContourStore/ContourConfigStore.ts:32

***

### colormapContrast

```ts
colormapContrast: number;
```

Defined in: stores/Frame/ContourStore/ContourConfigStore.ts:31

***

### colormapEnabled

```ts
colormapEnabled: boolean;
```

Defined in: stores/Frame/ContourStore/ContourConfigStore.ts:29

***

### dashMode

```ts
dashMode: ContourDashMode;
```

Defined in: stores/Frame/ContourStore/ContourConfigStore.ts:33

***

### enabled

```ts
enabled: boolean;
```

Defined in: stores/Frame/ContourStore/ContourConfigStore.ts:23

***

### levels

```ts
levels: number[];
```

Defined in: stores/Frame/ContourStore/ContourConfigStore.ts:24

***

### smoothingFactor

```ts
smoothingFactor: number;
```

Defined in: stores/Frame/ContourStore/ContourConfigStore.ts:26

***

### smoothingMode

```ts
smoothingMode: SmoothingMode;
```

Defined in: stores/Frame/ContourStore/ContourConfigStore.ts:25

***

### thickness

```ts
thickness: number;
```

Defined in: stores/Frame/ContourStore/ContourConfigStore.ts:34

***

### visible

```ts
visible: boolean;
```

Defined in: stores/Frame/ContourStore/ContourConfigStore.ts:35

## Methods

### setColor()

```ts
setColor(color): void;
```

Defined in: stores/Frame/ContourStore/ContourConfigStore.ts:68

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

Defined in: stores/Frame/ContourStore/ContourConfigStore.ts:83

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

Defined in: stores/Frame/ContourStore/ContourConfigStore.ts:91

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

Defined in: stores/Frame/ContourStore/ContourConfigStore.ts:95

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

Defined in: stores/Frame/ContourStore/ContourConfigStore.ts:87

#### Parameters

##### val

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

Defined in: stores/Frame/ContourStore/ContourConfigStore.ts:61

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

Defined in: stores/Frame/ContourStore/ContourConfigStore.ts:75

#### Parameters

##### mode

[`ContourDashMode`](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/ContourDashMode.md)

#### Returns

`void`

***

### setEnabled()

```ts
setEnabled(val): void;
```

Defined in: stores/Frame/ContourStore/ContourConfigStore.ts:57

#### Parameters

##### val

`boolean`

#### Returns

`void`

***

### setThickness()

```ts
setThickness(val): void;
```

Defined in: stores/Frame/ContourStore/ContourConfigStore.ts:79

#### Parameters

##### val

`number`

#### Returns

`void`

***

### setVisible()

```ts
setVisible(visible): void;
```

Defined in: stores/Frame/ContourStore/ContourConfigStore.ts:99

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

Defined in: stores/Frame/ContourStore/ContourConfigStore.ts:103

#### Returns

`void`

***

### updateFromWorkspace()

```ts
updateFromWorkspace(config): void;
```

Defined in: stores/Frame/ContourStore/ContourConfigStore.ts:107

#### Parameters

##### config

[`WorkspaceContourConfig`](https://cartavis.org/carta-frontend/5.1.0/api/models/interfaces/WorkspaceContourConfig.md)

#### Returns

`void`
