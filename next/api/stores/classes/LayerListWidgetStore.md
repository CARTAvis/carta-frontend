> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: LayerListWidgetStore

Defined in: [src/stores/Widgets/LayerListWidgetStore/LayerListWidgetStore.ts:23](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Widgets/LayerListWidgetStore/LayerListWidgetStore.ts#L23)

A widget store that keeps more settings in the layout copy of a workspace than in a regular
layout. `toWorkspaceLayoutConfig` returns the settings of a regular layout and the extra
settings. `applyWorkspaceLayoutConfig` applies them.

## Implements

- [`WorkspaceLayoutConfigurable`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceLayoutConfigurable.md)\<[`LayerListWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/LayerListWidgetConfig.md)>

## Constructors

### Constructor

```ts
new LayerListWidgetStore(): LayerListWidgetStore;
```

Defined in: [src/stores/Widgets/LayerListWidgetStore/LayerListWidgetStore.ts:95](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Widgets/LayerListWidgetStore/LayerListWidgetStore.ts#L95)

#### Returns

`LayerListWidgetStore`

## Properties

### columnWidths

```ts
columnWidths: number[];
```

Defined in: [src/stores/Widgets/LayerListWidgetStore/LayerListWidgetStore.ts:27](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Widgets/LayerListWidgetStore/LayerListWidgetStore.ts#L27)

***

### selectedFrameIndex

```ts
selectedFrameIndex: number = -1;
```

Defined in: [src/stores/Widgets/LayerListWidgetStore/LayerListWidgetStore.ts:26](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Widgets/LayerListWidgetStore/LayerListWidgetStore.ts#L26)

***

### settingsTabId

```ts
settingsTabId: TabId = LayerListSettingsTabs.MATCHING;
```

Defined in: [src/stores/Widgets/LayerListWidgetStore/LayerListWidgetStore.ts:25](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Widgets/LayerListWidgetStore/LayerListWidgetStore.ts#L25)

***

### widgetId

```ts
widgetId: string = "";
```

Defined in: [src/stores/Widgets/LayerListWidgetStore/LayerListWidgetStore.ts:24](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Widgets/LayerListWidgetStore/LayerListWidgetStore.ts#L24)

## Accessors

### restFreqFrameOptions

#### Get Signature

```ts
get restFreqFrameOptions(): object[];
```

Defined in: [src/stores/Widgets/LayerListWidgetStore/LayerListWidgetStore.ts:71](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Widgets/LayerListWidgetStore/LayerListWidgetStore.ts#L71)

##### Returns

`object`\[]

## Methods

### applyWorkspaceLayoutConfig()

```ts
applyWorkspaceLayoutConfig(config): void;
```

Defined in: [src/stores/Widgets/LayerListWidgetStore/LayerListWidgetStore.ts:46](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Widgets/LayerListWidgetStore/LayerListWidgetStore.ts#L46)

Applies what the layout copy of a workspace saved. The restore checks the index of the rest
frequency image against the images after the layout is applied.

#### Parameters

##### config

[`Persisted`](https://cartavis.org/carta-frontend/next/api/models/index.md#persisted)\<[`LayerListWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/LayerListWidgetConfig.md)>

#### Returns

`void`

#### Implementation of

[`WorkspaceLayoutConfigurable`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceLayoutConfigurable.md).[`applyWorkspaceLayoutConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceLayoutConfigurable.md#applyworkspacelayoutconfig)

***

### resetSelectedFrameIndex()

```ts
resetSelectedFrameIndex(): void;
```

Defined in: [src/stores/Widgets/LayerListWidgetStore/LayerListWidgetStore.ts:67](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Widgets/LayerListWidgetStore/LayerListWidgetStore.ts#L67)

#### Returns

`void`

***

### setColumnWidth()

```ts
setColumnWidth(index, width): void;
```

Defined in: [src/stores/Widgets/LayerListWidgetStore/LayerListWidgetStore.ts:29](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Widgets/LayerListWidgetStore/LayerListWidgetStore.ts#L29)

#### Parameters

##### index

`number`

##### width

`number`

#### Returns

`void`

***

### setSelectedFrameIndex()

```ts
setSelectedFrameIndex(index): void;
```

Defined in: [src/stores/Widgets/LayerListWidgetStore/LayerListWidgetStore.ts:63](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Widgets/LayerListWidgetStore/LayerListWidgetStore.ts#L63)

#### Parameters

##### index

`number`

#### Returns

`void`

***

### setSettingsTabId()

```ts
setSettingsTabId(tab): void;
```

Defined in: [src/stores/Widgets/LayerListWidgetStore/LayerListWidgetStore.ts:59](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Widgets/LayerListWidgetStore/LayerListWidgetStore.ts#L59)

#### Parameters

##### tab

`TabId`

#### Returns

`void`

***

### toWorkspaceLayoutConfig()

```ts
toWorkspaceLayoutConfig(): LayerListWidgetConfig;
```

Defined in: [src/stores/Widgets/LayerListWidgetStore/LayerListWidgetStore.ts:35](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Widgets/LayerListWidgetStore/LayerListWidgetStore.ts#L35)

#### Returns

[`LayerListWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/LayerListWidgetConfig.md)

#### Implementation of

[`WorkspaceLayoutConfigurable`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceLayoutConfigurable.md).[`toWorkspaceLayoutConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceLayoutConfigurable.md#toworkspacelayoutconfig)
