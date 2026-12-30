> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: OverlayBeamSettings

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1289](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/OverlayStore/OverlayStore.ts#L1289)

## Constructors

### Constructor

```ts
new OverlayBeamSettings(): OverlayBeamSettings;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1293](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/OverlayStore/OverlayStore.ts#L1293)

#### Returns

`OverlayBeamSettings`

## Properties

### selectedFileId

```ts
selectedFileId: number = -1;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1290](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/OverlayStore/OverlayStore.ts#L1290)

***

### settingsForDisplay

```ts
settingsForDisplay: OverlayBeamStore | null = null;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1291](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/OverlayStore/OverlayStore.ts#L1291)

## Accessors

### isSelectedFrameValid

#### Get Signature

```ts
get isSelectedFrameValid(): boolean;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1304](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/OverlayStore/OverlayStore.ts#L1304)

##### Returns

`boolean`

## Methods

### setSelectedFrame()

```ts
setSelectedFrame(selectedFileId): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1308](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/OverlayStore/OverlayStore.ts#L1308)

#### Parameters

##### selectedFileId

`number`

#### Returns

`void`
