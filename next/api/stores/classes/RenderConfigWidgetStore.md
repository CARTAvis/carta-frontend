> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: RenderConfigWidgetStore

Defined in: [src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:35](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts#L35)

A store whose state can be saved as a config and applied again.

`TInput` is the type that [ConfigurableStore.applyConfig](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md#applyconfig) accepts. It is the config itself
when the config is validated before it reaches the store. It is [Persisted](https://cartavis.org/carta-frontend/next/api/models/index.md#persisted) when the store
validates the config.

## Implements

- [`ConfigurableStore`](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md)\<[`RenderConfigWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/RenderConfigWidgetConfig.md), [`Persisted`](https://cartavis.org/carta-frontend/next/api/models/index.md#persisted)\<[`RenderConfigWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/RenderConfigWidgetConfig.md)>>
- [`WorkspaceLayoutConfigurable`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceLayoutConfigurable.md)\<[`RenderConfigWorkspaceLayoutConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/RenderConfigWorkspaceLayoutConfig.md)>
- [`WorkspaceConfigurableWidget`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md)\<[`WorkspaceRenderConfigWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceRenderConfigWidgetConfig.md)>

## Constructors

### Constructor

```ts
new RenderConfigWidgetStore(): RenderConfigWidgetStore;
```

Defined in: [src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:110](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts#L110)

#### Returns

`RenderConfigWidgetStore`

## Properties

### cursorX

```ts
cursorX: number = 0;
```

Defined in: [src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:44](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts#L44)

***

### isBiasContrastOpen

```ts
isBiasContrastOpen: boolean = false;
```

Defined in: [src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:39](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts#L39)

***

### isLogScaleY

```ts
isLogScaleY: boolean = true;
```

Defined in: [src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:51](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts#L51)

***

### isMarkerTextVisible

```ts
isMarkerTextVisible: boolean = true;
```

Defined in: [src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:52](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts#L52)

***

### isMeanRmsVisible

```ts
isMeanRmsVisible: boolean = true;
```

Defined in: [src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:53](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts#L53)

***

### linePlotInitXYBoundaries

```ts
linePlotInitXYBoundaries: object;
```

Defined in: [src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:54](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts#L54)

#### maxXVal

```ts
maxXVal: number;
```

#### maxYVal

```ts
maxYVal: number;
```

#### minXVal

```ts
minXVal: number;
```

#### minYVal

```ts
minYVal: number;
```

***

### linePlotPointSize

```ts
linePlotPointSize: number = 1.5;
```

Defined in: [src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:50](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts#L50)

***

### lineWidth

```ts
lineWidth: number = 1;
```

Defined in: [src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:49](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts#L49)

***

### maxX

```ts
maxX: number | undefined = undefined;
```

Defined in: [src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:41](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts#L41)

***

### maxY

```ts
maxY: number | undefined = undefined;
```

Defined in: [src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:43](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts#L43)

***

### minX

```ts
minX: number | undefined = undefined;
```

Defined in: [src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:40](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts#L40)

***

### minY

```ts
minY: number | undefined = undefined;
```

Defined in: [src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:42](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts#L42)

***

### plotType

```ts
plotType: PlotType = PlotType.STEPS;
```

Defined in: [src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:47](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts#L47)

***

### primaryLineColor

```ts
primaryLineColor: string = "auto-blue";
```

Defined in: [src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:48](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts#L48)

***

### widgetId

```ts
widgetId: string = "";
```

Defined in: [src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:38](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts#L38)

#### Implementation of

[`WorkspaceConfigurableWidget`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md).[`widgetId`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md#widgetid)

## Accessors

### isAutoScaledX

#### Get Signature

```ts
get isAutoScaledX(): boolean;
```

Defined in: [src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:114](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts#L114)

##### Returns

`boolean`

***

### isAutoScaledY

#### Get Signature

```ts
get isAutoScaledY(): boolean;
```

Defined in: [src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:118](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts#L118)

##### Returns

`boolean`

## Methods

### applyConfig()

```ts
applyConfig(widgetSettings): void;
```

Defined in: [src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:183](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts#L183)

Applies the settings of a regular layout.

#### Parameters

##### widgetSettings

[`Persisted`](https://cartavis.org/carta-frontend/next/api/models/index.md#persisted)\<[`RenderConfigWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/RenderConfigWidgetConfig.md)>

#### Returns

`void`

#### Implementation of

[`ConfigurableStore`](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md).[`applyConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md#applyconfig)

***

### applyWorkspaceBinding()

```ts
applyWorkspaceBinding(_config, ids): string[];
```

Defined in: [src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:164](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts#L164)

#### Parameters

##### \_config

[`WorkspaceRenderConfigWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceRenderConfigWidgetConfig.md)

##### ids

[`WorkspaceIdReader`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceIdReader.md)

#### Returns

`string`\[]

#### Implementation of

[`WorkspaceConfigurableWidget`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md).[`applyWorkspaceBinding`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md#applyworkspacebinding)

***

### applyWorkspaceConfig()

```ts
applyWorkspaceConfig(config): string[];
```

Defined in: [src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:171](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts#L171)

#### Parameters

##### config

[`WorkspaceRenderConfigWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceRenderConfigWidgetConfig.md)

#### Returns

`string`\[]

#### Implementation of

[`WorkspaceConfigurableWidget`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md).[`applyWorkspaceConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md#applyworkspaceconfig)

***

### applyWorkspaceLayoutConfig()

```ts
applyWorkspaceLayoutConfig(widgetSettings): void;
```

Defined in: [src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:195](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts#L195)

Applies the settings in the layout copy of a workspace. The range of the data is not applied.
The workspace restores the range that the widget was zoomed to.

#### Parameters

##### widgetSettings

[`Persisted`](https://cartavis.org/carta-frontend/next/api/models/index.md#persisted)\<[`RenderConfigWorkspaceLayoutConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/RenderConfigWorkspaceLayoutConfig.md)>

#### Returns

`void`

#### Implementation of

[`WorkspaceLayoutConfigurable`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceLayoutConfigurable.md).[`applyWorkspaceLayoutConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceLayoutConfigurable.md#applyworkspacelayoutconfig)

***

### applyWorkspaceView()

```ts
applyWorkspaceView(config): void;
```

Defined in: [src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:176](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts#L176)

#### Parameters

##### config

[`WorkspaceRenderConfigWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceRenderConfigWidgetConfig.md)

#### Returns

`void`

#### Implementation of

[`WorkspaceConfigurableWidget`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md).[`applyWorkspaceView`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md#applyworkspaceview)

***

### clearXBounds()

```ts
clearXBounds(): void;
```

Defined in: [src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:61](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts#L61)

#### Returns

`void`

***

### clearXYBounds()

```ts
clearXYBounds(): void;
```

Defined in: [src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:83](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts#L83)

#### Returns

`void`

***

### clearYBounds()

```ts
clearYBounds(): void;
```

Defined in: [src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:71](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts#L71)

#### Returns

`void`

***

### initXYBoundaries()

```ts
initXYBoundaries(
   minXVal, 
   maxXVal, 
   minYVal, 
   maxYVal
): void;
```

Defined in: [src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:139](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts#L139)

#### Parameters

##### minXVal

`number`

##### maxXVal

`number`

##### minYVal

`number`

##### maxYVal

`number`

#### Returns

`void`

***

### setBiasContrastOpen()

```ts
setBiasContrastOpen(isOpen): void;
```

Defined in: [src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:143](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts#L143)

#### Parameters

##### isOpen

`boolean`

#### Returns

`void`

***

### setCursor()

```ts
setCursor(cursorVal): void;
```

Defined in: [src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:106](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts#L106)

#### Parameters

##### cursorVal

`number`

#### Returns

`void`

***

### setLinePlotPointSize()

```ts
setLinePlotPointSize(val): void;
```

Defined in: [src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:133](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts#L133)

#### Parameters

##### val

`number`

#### Returns

`void`

***

### setLineWidth()

```ts
setLineWidth(val): void;
```

Defined in: [src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:127](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts#L127)

#### Parameters

##### val

`number`

#### Returns

`void`

***

### setLogScale()

```ts
setLogScale(isLogScale): void;
```

Defined in: [src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:98](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts#L98)

#### Parameters

##### isLogScale

`boolean`

#### Returns

`void`

***

### setMarkerTextVisible()

```ts
setMarkerTextVisible(isMarkerTextVisible): void;
```

Defined in: [src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:90](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts#L90)

#### Parameters

##### isMarkerTextVisible

`boolean`

#### Returns

`void`

***

### setMeanRmsVisible()

```ts
setMeanRmsVisible(isMeanRmsVisible): void;
```

Defined in: [src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:94](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts#L94)

#### Parameters

##### isMeanRmsVisible

`boolean`

#### Returns

`void`

***

### setPlotType()

```ts
setPlotType(val): void;
```

Defined in: [src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:102](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts#L102)

#### Parameters

##### val

[`PlotType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/PlotType.md)

#### Returns

`void`

***

### setPrimaryLineColor()

```ts
setPrimaryLineColor(color): void;
```

Defined in: [src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:123](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts#L123)

#### Parameters

##### color

`string`

#### Returns

`void`

***

### setXBounds()

```ts
setXBounds(minVal, maxVal): void;
```

Defined in: [src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:56](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts#L56)

#### Parameters

##### minVal

`number`

##### maxVal

`number`

#### Returns

`void`

***

### setXYBounds()

```ts
setXYBounds(
   minX, 
   maxX, 
   minY, 
   maxY
): void;
```

Defined in: [src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:76](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts#L76)

#### Parameters

##### minX

`number`

##### maxX

`number`

##### minY

`number`

##### maxY

`number`

#### Returns

`void`

***

### setYBounds()

```ts
setYBounds(minVal, maxVal): void;
```

Defined in: [src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:66](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts#L66)

#### Parameters

##### minVal

`number`

##### maxVal

`number`

#### Returns

`void`

***

### toConfig()

```ts
toConfig(): RenderConfigWidgetConfig;
```

Defined in: [src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:230](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts#L230)

Returns the settings of a regular layout.

#### Returns

[`RenderConfigWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/RenderConfigWidgetConfig.md)

#### Implementation of

[`ConfigurableStore`](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md).[`toConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md#toconfig)

***

### toWorkspaceConfig()

```ts
toWorkspaceConfig(ids): WorkspaceRenderConfigWidgetConfig;
```

Defined in: [src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:152](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts#L152)

Returns whether the Bias / Contrast section is open, and the zoom range of the histogram of the
image in front. The range is saved when a restore shows the image in front again: an image that
the workspace saves, or a PV preview that it makes again.

#### Parameters

##### ids

[`WorkspaceIdWriter`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceIdWriter.md)

#### Returns

[`WorkspaceRenderConfigWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceRenderConfigWidgetConfig.md)

#### Implementation of

[`WorkspaceConfigurableWidget`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md).[`toWorkspaceConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md#toworkspaceconfig)

***

### toWorkspaceLayoutConfig()

```ts
toWorkspaceLayoutConfig(): RenderConfigWorkspaceLayoutConfig;
```

Defined in: [src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:247](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts#L247)

Returns the settings in the layout copy of a workspace. It keeps no range of the data.

#### Returns

[`RenderConfigWorkspaceLayoutConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/RenderConfigWorkspaceLayoutConfig.md)

#### Implementation of

[`WorkspaceLayoutConfigurable`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceLayoutConfigurable.md).[`toWorkspaceLayoutConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceLayoutConfigurable.md#toworkspacelayoutconfig)
