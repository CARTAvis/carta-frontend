> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: PvGeneratorWidgetStore

Defined in: [src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:60](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts#L60)

A widget store that keeps more settings in the layout copy of a workspace than in a regular
layout. `toWorkspaceLayoutConfig` returns the settings of a regular layout and the extra
settings. `applyWorkspaceLayoutConfig` applies them.

## Extends

- [`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md)

## Implements

- [`WorkspaceLayoutConfigurable`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceLayoutConfigurable.md)\<[`PvGeneratorWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/PvGeneratorWidgetConfig.md)>
- [`WorkspaceConfigurableWidget`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md)\<[`WorkspacePvGeneratorWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspacePvGeneratorWidgetConfig.md)>

## Constructors

### Constructor

```ts
new PvGeneratorWidgetStore(): PvGeneratorWidgetStore;
```

Defined in: [src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:410](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts#L410)

#### Returns

`PvGeneratorWidgetStore`

#### Overrides

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md).[`constructor`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md#constructor)

## Properties

### fileId

```ts
fileId: number = ACTIVE_FILE_ID;
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:23](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L23)

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md).[`fileId`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md#fileid)

***

### isReverse

```ts
isReverse: boolean = PreferenceStore.Instance.isPVAxesOrderReverse;
```

Defined in: [src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:63](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts#L63)

***

### previewFrame

```ts
previewFrame: FrameStore | null = null;
```

Defined in: [src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:69](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts#L69)

***

### previewFullViewHeight

```ts
previewFullViewHeight: number = 1;
```

Defined in: [src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:72](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts#L72)

***

### previewFullViewWidth

```ts
previewFullViewWidth: number = 1;
```

Defined in: [src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:71](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts#L71)

***

### previewRegionId

```ts
previewRegionId: number = RegionId.NONE;
```

Defined in: [src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:68](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts#L68)

***

### pvCutRegionId

```ts
pvCutRegionId: number | null = null;
```

Defined in: [src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:70](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts#L70)

***

### range

```ts
range: $Properties;
```

Defined in: [src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:65](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts#L65)

***

### regionIdMap

```ts
regionIdMap: Map<number, number>;
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:24](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L24)

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md).[`regionIdMap`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md#regionidmap)

***

### shouldKeep

```ts
shouldKeep: boolean = false;
```

Defined in: [src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:64](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts#L64)

***

### type

```ts
type: RegionsType;
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:25](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L25)

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md).[`type`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md#type)

***

### widgetId

```ts
widgetId: string = "";
```

Defined in: [src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:61](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts#L61)

#### Implementation of

[`WorkspaceConfigurableWidget`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md).[`widgetId`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md#widgetid)

***

### width

```ts
width: number = PV_DEFAULT_WIDTH;
```

Defined in: [src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:62](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts#L62)

***

### xyRebin

```ts
xyRebin: number = 1;
```

Defined in: [src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:66](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts#L66)

***

### zRebin

```ts
zRebin: number = 1;
```

Defined in: [src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:67](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts#L67)

## Accessors

### effectiveFrame

#### Get Signature

```ts
get effectiveFrame(): FrameStore | null | undefined;
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:118](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L118)

##### Returns

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md) | `null` | `undefined`

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md).[`effectiveFrame`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md#effectiveframe)

***

### effectivePreviewRegionId

#### Get Signature

```ts
get effectivePreviewRegionId(): number;
```

Defined in: [src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:122](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts#L122)

##### Returns

`number`

***

### effectiveRegion

#### Get Signature

```ts
get effectiveRegion(): RegionStore | undefined;
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:172](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L172)

##### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md) | `undefined`

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md).[`effectiveRegion`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md#effectiveregion)

***

### effectiveRegionId

#### Get Signature

```ts
get effectiveRegionId(): number | null;
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:132](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L132)

##### Returns

`number` | `null`

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md).[`effectiveRegionId`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md#effectiveregionid)

***

### effectiveRegionInfo

#### Get Signature

```ts
get effectiveRegionInfo(): string | undefined;
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:176](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L176)

##### Returns

`string` | `undefined`

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md).[`effectiveRegionInfo`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md#effectiveregioninfo)

***

### estimatedCubeSize

#### Get Signature

```ts
get estimatedCubeSize(): number | undefined;
```

Defined in: [src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:133](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts#L133)

Returns the size of the cube that a preview with the settings of the widget reads, in GB, or nothing when it cannot be estimated.

##### Returns

`number` | `undefined`

***

### frameOptions

#### Get Signature

```ts
get frameOptions(): OptionProps[];
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:200](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L200)

##### Returns

`OptionProps`\[]

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md).[`frameOptions`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md#frameoptions)

***

### isCubeSizeBelowLimit

#### Get Signature

```ts
get isCubeSizeBelowLimit(): boolean;
```

Defined in: [src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:194](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts#L194)

##### Returns

`boolean`

***

### isEffectiveFrameEqualToActiveFrame

#### Get Signature

```ts
get isEffectiveFrameEqualToActiveFrame(): boolean;
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:125](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L125)

##### Returns

`boolean`

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md).[`isEffectiveFrameEqualToActiveFrame`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md#iseffectiveframeequaltoactiveframe)

***

### isMatchingSelectedRegion

#### Get Signature

```ts
get isMatchingSelectedRegion(): boolean;
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:187](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L187)

##### Returns

`boolean`

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md).[`isMatchingSelectedRegion`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md#ismatchingselectedregion)

***

### previewCubeSize

#### Get Signature

```ts
get previewCubeSize(): number | undefined;
```

Defined in: [src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:147](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts#L147)

Returns the size of the cube that the shown preview read, in GB, or nothing when it cannot be estimated.

##### Returns

`number` | `undefined`

***

### previewRegionOptions

#### Get Signature

```ts
get previewRegionOptions(): OptionProps[];
```

Defined in: [src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:103](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts#L103)

##### Returns

`OptionProps`\[]

***

### regionOptions

#### Get Signature

```ts
get regionOptions(): OptionProps[];
```

Defined in: [src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:84](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts#L84)

##### Returns

`OptionProps`\[]

## Methods

### applyWorkspaceBinding()

```ts
applyWorkspaceBinding(config, ids): string[];
```

Defined in: [src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:694](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts#L694)

#### Parameters

##### config

[`WorkspacePvGeneratorWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspacePvGeneratorWidgetConfig.md)

##### ids

[`WorkspaceIdReader`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceIdReader.md)

#### Returns

`string`\[]

#### Implementation of

[`WorkspaceConfigurableWidget`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md).[`applyWorkspaceBinding`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md#applyworkspacebinding)

***

### applyWorkspaceConfig()

```ts
applyWorkspaceConfig(config, ids): string[];
```

Defined in: [src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:697](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts#L697)

Applies the saved settings. A value that is not valid keeps its default. The reverse setting does not change the preference.

#### Parameters

##### config

[`WorkspacePvGeneratorWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspacePvGeneratorWidgetConfig.md)

##### ids

[`WorkspaceIdReader`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceIdReader.md)

#### Returns

`string`\[]

#### Implementation of

[`WorkspaceConfigurableWidget`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md).[`applyWorkspaceConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md#applyworkspaceconfig)

***

### applyWorkspaceLayoutConfig()

```ts
applyWorkspaceLayoutConfig(widgetSettings): void;
```

Defined in: [src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:430](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts#L430)

#### Parameters

##### widgetSettings

[`Persisted`](https://cartavis.org/carta-frontend/next/api/models/index.md#persisted)\<[`PvGeneratorWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/PvGeneratorWidgetConfig.md)>

#### Returns

`void`

#### Implementation of

[`WorkspaceLayoutConfigurable`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceLayoutConfigurable.md).[`applyWorkspaceLayoutConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceLayoutConfigurable.md#applyworkspacelayoutconfig)

***

### applyWorkspaceView()

```ts
applyWorkspaceView(config): void;
```

Defined in: [src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:741](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts#L741)

Applies the saved spectral range. Apply it last. A change of the image or of its spectral
coordinate resets the range to the whole spectral axis. The range is not applied when the
image that it was chosen on was not restored, because it would land on another image.

#### Parameters

##### config

[`WorkspacePvGeneratorWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspacePvGeneratorWidgetConfig.md)

#### Returns

`void`

#### Implementation of

[`WorkspaceConfigurableWidget`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md).[`applyWorkspaceView`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md#applyworkspaceview)

***

### clearFrameEntry()

```ts
clearFrameEntry(fileId): void;
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:35](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L35)

#### Parameters

##### fileId

`number`

#### Returns

`void`

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md).[`clearFrameEntry`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md#clearframeentry)

***

### clearRegionMap()

```ts
clearRegionMap(): void;
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:39](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L39)

#### Returns

`void`

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md).[`clearRegionMap`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md#clearregionmap)

***

### dispose()

```ts
dispose(): void;
```

Defined in: [src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:751](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts#L751)

#### Returns

`void`

***

### isPreviewSaved()

```ts
isPreviewSaved(ids): boolean;
```

Defined in: [src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:489](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts#L489)

Returns whether the workspace saves the request of the preview that is shown. A restore then makes the preview again.

#### Parameters

##### ids

[`WorkspaceIdWriter`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceIdWriter.md)

#### Returns

`boolean`

***

### onResizePreviewWidget()

```ts
onResizePreviewWidget(width, height): void;
```

Defined in: [src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:398](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts#L398)

#### Parameters

##### width

`number`

##### height

`number`

#### Returns

`void`

***

### removePreviewFrame()

```ts
removePreviewFrame(id): void;
```

Defined in: [src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:391](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts#L391)

#### Parameters

##### id

`number`

#### Returns

`void`

***

### requestingPVCancelled()

```ts
requestingPVCancelled(pvGeneratorId): () => void;
```

Defined in: [src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:334](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts#L334)

#### Parameters

##### pvGeneratorId

`string`

#### Returns

() => `void`

***

### requestPV()

```ts
requestPV(isPreview?, pvGeneratorId?): Promise<void> | undefined;
```

Defined in: [src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:199](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts#L199)

#### Parameters

##### isPreview?

`boolean` = `false`

##### pvGeneratorId?

`string`

#### Returns

`Promise`\<`void`> | `undefined`

the request of a preview, which ends when the preview is shown or the request fails.

***

### restoreWorkspaceResult()

```ts
restoreWorkspaceResult(config, isWanted?): Promise<string[]>;
```

Defined in: [src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:558](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts#L558)

Asks the backend for the saved PV preview again, and draws it and places its viewer panel as
they were. A preview larger than the PV preview cube size limit of the preferences is not
made again. When the preview is not made again, closes a docked viewer that the layout copy
opened for it.

#### Parameters

##### config

[`WorkspacePvGeneratorWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspacePvGeneratorWidgetConfig.md)

##### isWanted?

() => `boolean`

#### Returns

`Promise`\<`string`\[]>

the problems, as sentences about the widget.

#### Implementation of

[`WorkspaceConfigurableWidget`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md).[`restoreWorkspaceResult`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md#restoreworkspaceresult)

***

### setFileId()

```ts
setFileId(fileId): void;
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:47](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L47)

#### Parameters

##### fileId

`number`

#### Returns

`void`

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md).[`setFileId`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md#setfileid)

***

### setKeep()

```ts
setKeep(shouldKeep): void;
```

Defined in: [src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:361](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts#L361)

#### Parameters

##### shouldKeep

`boolean`

#### Returns

`void`

***

### setPreviewFrame()

```ts
setPreviewFrame(frame): void;
```

Defined in: [src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:383](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts#L383)

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md) | `null`

#### Returns

`void`

***

### setPreviewRegionId()

```ts
setPreviewRegionId(regionId): void;
```

Defined in: [src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:379](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts#L379)

#### Parameters

##### regionId

`number`

#### Returns

`void`

***

### setPvCutRegionId()

```ts
setPvCutRegionId(regionId): void;
```

Defined in: [src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:387](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts#L387)

#### Parameters

##### regionId

`number` | `null`

#### Returns

`void`

***

### setRegionId()

```ts
setRegionId(fileId, regionId): void;
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:43](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L43)

#### Parameters

##### fileId

`number`

##### regionId

`number`

#### Returns

`void`

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md).[`setRegionId`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md#setregionid)

***

### setReverse()

```ts
setReverse(isReverse): void;
```

Defined in: [src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:356](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts#L356)

#### Parameters

##### isReverse

`boolean`

#### Returns

`void`

***

### setSpectralCoordinate()

```ts
setSpectralCoordinate(coordStr): void;
```

Defined in: [src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:344](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts#L344)

#### Parameters

##### coordStr

`string`

#### Returns

`void`

***

### setSpectralRange()

```ts
setSpectralRange(range): void;
```

Defined in: [src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:365](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts#L365)

#### Parameters

##### range

`$Properties`

#### Returns

`void`

***

### setSpectralSystem()

```ts
setSpectralSystem(specsys): void;
```

Defined in: [src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:348](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts#L348)

#### Parameters

##### specsys

[`SpectralSystem`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/SpectralSystem.md)

#### Returns

`void`

***

### setWidth()

```ts
setWidth(val): void;
```

Defined in: [src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:352](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts#L352)

#### Parameters

##### val

`number`

#### Returns

`void`

***

### setXYRebin()

```ts
setXYRebin(val): void;
```

Defined in: [src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:371](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts#L371)

#### Parameters

##### val

`number`

#### Returns

`void`

***

### setZRebin()

```ts
setZRebin(val): void;
```

Defined in: [src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:375](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts#L375)

#### Parameters

##### val

`number`

#### Returns

`void`

***

### toWorkspaceConfig()

```ts
toWorkspaceConfig(ids): WorkspacePvGeneratorWidgetConfig;
```

Defined in: [src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:455](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts#L455)

Returns the settings that a workspace saves. Leaves out a range of the whole spectral axis, so
that a restore in another spectral coordinate does not report a range that the user did not
choose. When the range was chosen on an image that is not the image of the widget, such as
the image of a PV cut while the PV image is active, saves that image with the range.

#### Parameters

##### ids

[`WorkspaceIdWriter`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceIdWriter.md)

#### Returns

[`WorkspacePvGeneratorWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspacePvGeneratorWidgetConfig.md)

#### Implementation of

[`WorkspaceConfigurableWidget`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md).[`toWorkspaceConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md#toworkspaceconfig)

***

### toWorkspaceLayoutConfig()

```ts
toWorkspaceLayoutConfig(): PvGeneratorWidgetConfig;
```

Defined in: [src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:436](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts#L436)

#### Returns

[`PvGeneratorWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/PvGeneratorWidgetConfig.md)

#### Implementation of

[`WorkspaceLayoutConfigurable`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceLayoutConfigurable.md).[`toWorkspaceLayoutConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceLayoutConfigurable.md#toworkspacelayoutconfig)

***

### calculateRequirementsArray()

```ts
static calculateRequirementsArray(widgetsMap): Map<number, number[]>;
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:204](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L204)

#### Parameters

##### widgetsMap

`Map`\<`string`, [`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md)>

#### Returns

`Map`\<`number`, `number`\[]>

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md).[`calculateRequirementsArray`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md#calculaterequirementsarray)
