> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: LayerListWidgetStore

Defined in: stores/Widgets/LayerListWidgetStore/LayerListWidgetStore.ts:7

## Constructors

### Constructor

```ts
new LayerListWidgetStore(): LayerListWidgetStore;
```

Defined in: stores/Widgets/LayerListWidgetStore/LayerListWidgetStore.ts:47

#### Returns

`LayerListWidgetStore`

## Properties

### selectedFrameIndex

```ts
selectedFrameIndex: number = -1;
```

Defined in: stores/Widgets/LayerListWidgetStore/LayerListWidgetStore.ts:9

***

### settingsTabId

```ts
settingsTabId: TabId = LayerListSettingsTabs.MATCHING;
```

Defined in: stores/Widgets/LayerListWidgetStore/LayerListWidgetStore.ts:8

## Accessors

### restFreqFrameOptions

#### Get Signature

```ts
get restFreqFrameOptions(): object[];
```

Defined in: stores/Widgets/LayerListWidgetStore/LayerListWidgetStore.ts:23

##### Returns

`object`\[]

## Methods

### resetSelectedFrameIndex()

```ts
resetSelectedFrameIndex(): void;
```

Defined in: stores/Widgets/LayerListWidgetStore/LayerListWidgetStore.ts:19

#### Returns

`void`

***

### setSelectedFrameIndex()

```ts
setSelectedFrameIndex(index): void;
```

Defined in: stores/Widgets/LayerListWidgetStore/LayerListWidgetStore.ts:15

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

Defined in: stores/Widgets/LayerListWidgetStore/LayerListWidgetStore.ts:11

#### Parameters

##### tab

`TabId`

#### Returns

`void`
