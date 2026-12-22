> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: SpectralProfileStore

Defined in: [src/stores/SpectralProfileStore/SpectralProfileStore.ts:7](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/SpectralProfileStore/SpectralProfileStore.ts#L7)

## Constructors

### Constructor

```ts
new SpectralProfileStore(fileId?, regionId?): SpectralProfileStore;
```

Defined in: [src/stores/SpectralProfileStore/SpectralProfileStore.ts:12](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/SpectralProfileStore/SpectralProfileStore.ts#L12)

#### Parameters

##### fileId?

`number` = `0`

##### regionId?

`number` = `0`

#### Returns

`SpectralProfileStore`

## Properties

### fileId

```ts
readonly fileId: number;
```

Defined in: [src/stores/SpectralProfileStore/SpectralProfileStore.ts:8](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/SpectralProfileStore/SpectralProfileStore.ts#L8)

***

### profiles

```ts
profiles: Map<string, ObservableMap<StatsType, ProcessedSpectralProfile>>;
```

Defined in: [src/stores/SpectralProfileStore/SpectralProfileStore.ts:10](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/SpectralProfileStore/SpectralProfileStore.ts#L10)

***

### regionId

```ts
readonly regionId: number;
```

Defined in: [src/stores/SpectralProfileStore/SpectralProfileStore.ts:9](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/SpectralProfileStore/SpectralProfileStore.ts#L9)

## Methods

### getProfile()

```ts
getProfile(coordinate, statsType): 
  | ProcessedSpectralProfile
  | null
  | undefined;
```

Defined in: [src/stores/SpectralProfileStore/SpectralProfileStore.ts:18](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/SpectralProfileStore/SpectralProfileStore.ts#L18)

#### Parameters

##### coordinate

`string`

##### statsType

`StatsType`

#### Returns

\| [`ProcessedSpectralProfile`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/ProcessedSpectralProfile.md)
\| `null`
\| `undefined`

***

### resetProfilesProgress()

```ts
resetProfilesProgress(): void;
```

Defined in: [src/stores/SpectralProfileStore/SpectralProfileStore.ts:26](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/SpectralProfileStore/SpectralProfileStore.ts#L26)

#### Returns

`void`

***

### setProfile()

```ts
setProfile(profile): void;
```

Defined in: [src/stores/SpectralProfileStore/SpectralProfileStore.ts:36](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/SpectralProfileStore/SpectralProfileStore.ts#L36)

#### Parameters

##### profile

[`ProcessedSpectralProfile`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/ProcessedSpectralProfile.md)

#### Returns

`void`
