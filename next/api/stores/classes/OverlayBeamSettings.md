> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: OverlayBeamSettings

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1286](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/OverlayStore/OverlayStore.ts#L1286)

## Constructors

### Constructor

```ts
new OverlayBeamSettings(): OverlayBeamSettings;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1290](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/OverlayStore/OverlayStore.ts#L1290)

#### Returns

`OverlayBeamSettings`

## Properties

### selectedFileId

```ts
selectedFileId: number = -1;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1287](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/OverlayStore/OverlayStore.ts#L1287)

***

### settingsForDisplay

```ts
settingsForDisplay: OverlayBeamStore | null = null;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1288](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/OverlayStore/OverlayStore.ts#L1288)

## Accessors

### isSelectedFrameValid

#### Get Signature

```ts
get isSelectedFrameValid(): boolean;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1301](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/OverlayStore/OverlayStore.ts#L1301)

##### Returns

`boolean`

## Methods

### setSelectedFrame()

```ts
setSelectedFrame(selectedFileId): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1305](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/OverlayStore/OverlayStore.ts#L1305)

#### Parameters

##### selectedFileId

`number`

#### Returns

`void`
