> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: LayerListWidgetStore

Defined in: stores/Widgets/LayerListWidgetStore/LayerListWidgetStore.ts:12

## Constructors

### Constructor

```ts
new LayerListWidgetStore(): LayerListWidgetStore;
```

Defined in: stores/Widgets/LayerListWidgetStore/LayerListWidgetStore.ts:52

#### Returns

`LayerListWidgetStore`

## Properties

### selectedFrameIndex

```ts
selectedFrameIndex: number = -1;
```

Defined in: stores/Widgets/LayerListWidgetStore/LayerListWidgetStore.ts:14

***

### settingsTabId

```ts
settingsTabId: TabId = LayerListSettingsTabs.MATCHING;
```

Defined in: stores/Widgets/LayerListWidgetStore/LayerListWidgetStore.ts:13

## Accessors

### restFreqFrameOptions

#### Get Signature

```ts
get restFreqFrameOptions(): object[];
```

Defined in: stores/Widgets/LayerListWidgetStore/LayerListWidgetStore.ts:28

##### Returns

`object`\[]

## Methods

### resetSelectedFrameIndex()

```ts
resetSelectedFrameIndex(): void;
```

Defined in: stores/Widgets/LayerListWidgetStore/LayerListWidgetStore.ts:24

#### Returns

`void`

***

### setSelectedFrameIndex()

```ts
setSelectedFrameIndex(index): void;
```

Defined in: stores/Widgets/LayerListWidgetStore/LayerListWidgetStore.ts:20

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

Defined in: stores/Widgets/LayerListWidgetStore/LayerListWidgetStore.ts:16

#### Parameters

##### tab

`TabId`

#### Returns

`void`
