> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: OverlayBeamSettings

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1288](https://github.com/CARTAvis/carta-frontend/blob/a679bfe9b6a99a4375e21e6cc079449593ea1114/src/stores/OverlayStore/OverlayStore.ts#L1288)

## Constructors

### Constructor

```ts
new OverlayBeamSettings(): OverlayBeamSettings;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1292](https://github.com/CARTAvis/carta-frontend/blob/a679bfe9b6a99a4375e21e6cc079449593ea1114/src/stores/OverlayStore/OverlayStore.ts#L1292)

#### Returns

`OverlayBeamSettings`

## Properties

### selectedFileId

```ts
selectedFileId: number = -1;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1289](https://github.com/CARTAvis/carta-frontend/blob/a679bfe9b6a99a4375e21e6cc079449593ea1114/src/stores/OverlayStore/OverlayStore.ts#L1289)

***

### settingsForDisplay

```ts
settingsForDisplay: OverlayBeamStore | null = null;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1290](https://github.com/CARTAvis/carta-frontend/blob/a679bfe9b6a99a4375e21e6cc079449593ea1114/src/stores/OverlayStore/OverlayStore.ts#L1290)

## Accessors

### isSelectedFrameValid

#### Get Signature

```ts
get isSelectedFrameValid(): boolean;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1303](https://github.com/CARTAvis/carta-frontend/blob/a679bfe9b6a99a4375e21e6cc079449593ea1114/src/stores/OverlayStore/OverlayStore.ts#L1303)

##### Returns

`boolean`

## Methods

### setSelectedFrame()

```ts
setSelectedFrame(selectedFileId): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1307](https://github.com/CARTAvis/carta-frontend/blob/a679bfe9b6a99a4375e21e6cc079449593ea1114/src/stores/OverlayStore/OverlayStore.ts#L1307)

#### Parameters

##### selectedFileId

`number`

#### Returns

`void`
