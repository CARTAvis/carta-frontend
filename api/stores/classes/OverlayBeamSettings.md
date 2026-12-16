> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: OverlayBeamSettings

Defined in: stores/OverlayStore/OverlayStore.ts:818

## Constructors

### Constructor

```ts
new OverlayBeamSettings(): OverlayBeamSettings;
```

Defined in: stores/OverlayStore/OverlayStore.ts:822

#### Returns

`OverlayBeamSettings`

## Properties

### selectedFileId

```ts
selectedFileId: number = -1;
```

Defined in: stores/OverlayStore/OverlayStore.ts:819

***

### settingsForDisplay

```ts
settingsForDisplay: OverlayBeamStore | null = null;
```

Defined in: stores/OverlayStore/OverlayStore.ts:820

## Accessors

### isSelectedFrameValid

#### Get Signature

```ts
get isSelectedFrameValid(): boolean;
```

Defined in: stores/OverlayStore/OverlayStore.ts:833

##### Returns

`boolean`

## Methods

### setSelectedFrame()

```ts
setSelectedFrame(selectedFileId): void;
```

Defined in: stores/OverlayStore/OverlayStore.ts:837

#### Parameters

##### selectedFileId

`number`

#### Returns

`void`
