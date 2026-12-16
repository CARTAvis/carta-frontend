> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: ContourConfigStore

Defined in: stores/Frame/ContourStore/ContourConfigStore.ts:10

## Constructors

### Constructor

```ts
new ContourConfigStore(preferenceStore): ContourConfigStore;
```

Defined in: stores/Frame/ContourStore/ContourConfigStore.ts:27

#### Parameters

##### preferenceStore

[`PreferenceStore`](https://cartavis.org/carta-frontend/api/stores/classes/PreferenceStore.md)

#### Returns

`ContourConfigStore`

## Properties

### color

```ts
color: RGBColor;
```

Defined in: stores/Frame/ContourStore/ContourConfigStore.ts:16

***

### colormap

```ts
colormap: string;
```

Defined in: stores/Frame/ContourStore/ContourConfigStore.ts:18

***

### colormapBias

```ts
colormapBias: number = 0.0;
```

Defined in: stores/Frame/ContourStore/ContourConfigStore.ts:20

***

### colormapContrast

```ts
colormapContrast: number = 1.0;
```

Defined in: stores/Frame/ContourStore/ContourConfigStore.ts:19

***

### dashMode

```ts
dashMode: ContourDashMode = ContourDashMode.NegativeOnly;
```

Defined in: stores/Frame/ContourStore/ContourConfigStore.ts:21

***

### isColormapEnabled

```ts
isColormapEnabled: boolean = false;
```

Defined in: stores/Frame/ContourStore/ContourConfigStore.ts:17

***

### isEnabled

```ts
isEnabled: boolean = false;
```

Defined in: stores/Frame/ContourStore/ContourConfigStore.ts:11

***

### isVisible

```ts
isVisible: boolean = true;
```

Defined in: stores/Frame/ContourStore/ContourConfigStore.ts:23

***

### levels

```ts
levels: number[] = [];
```

Defined in: stores/Frame/ContourStore/ContourConfigStore.ts:12

***

### smoothingFactor

```ts
smoothingFactor: number;
```

Defined in: stores/Frame/ContourStore/ContourConfigStore.ts:14

***

### smoothingMode

```ts
smoothingMode: SmoothingMode;
```

Defined in: stores/Frame/ContourStore/ContourConfigStore.ts:13

***

### thickness

```ts
thickness: number;
```

Defined in: stores/Frame/ContourStore/ContourConfigStore.ts:22

## Methods

### setColor()

```ts
setColor(color): void;
```

Defined in: stores/Frame/ContourStore/ContourConfigStore.ts:50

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

Defined in: stores/Frame/ContourStore/ContourConfigStore.ts:65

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

Defined in: stores/Frame/ContourStore/ContourConfigStore.ts:73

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

Defined in: stores/Frame/ContourStore/ContourConfigStore.ts:77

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

Defined in: stores/Frame/ContourStore/ContourConfigStore.ts:69

#### Parameters

##### isColormapEnabled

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

Defined in: stores/Frame/ContourStore/ContourConfigStore.ts:43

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

Defined in: stores/Frame/ContourStore/ContourConfigStore.ts:57

#### Parameters

##### mode

[`ContourDashMode`](https://cartavis.org/carta-frontend/api/enums/enumerations/ContourDashMode.md)

#### Returns

`void`

***

### setEnabled()

```ts
setEnabled(isEnabled): void;
```

Defined in: stores/Frame/ContourStore/ContourConfigStore.ts:39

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

Defined in: stores/Frame/ContourStore/ContourConfigStore.ts:61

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

Defined in: stores/Frame/ContourStore/ContourConfigStore.ts:81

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

Defined in: stores/Frame/ContourStore/ContourConfigStore.ts:85

#### Returns

`void`

***

### updateFromWorkspace()

```ts
updateFromWorkspace(config): void;
```

Defined in: stores/Frame/ContourStore/ContourConfigStore.ts:89

#### Parameters

##### config

[`WorkspaceContourConfig`](https://cartavis.org/carta-frontend/api/models/interfaces/WorkspaceContourConfig.md)

#### Returns

`void`
