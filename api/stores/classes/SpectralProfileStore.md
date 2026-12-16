> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: SpectralProfileStore

Defined in: stores/SpectralProfileStore/SpectralProfileStore.ts:7

## Constructors

### Constructor

```ts
new SpectralProfileStore(fileId?, regionId?): SpectralProfileStore;
```

Defined in: stores/SpectralProfileStore/SpectralProfileStore.ts:12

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

Defined in: stores/SpectralProfileStore/SpectralProfileStore.ts:8

***

### profiles

```ts
profiles: Map<string, ObservableMap<StatsType, ProcessedSpectralProfile>>;
```

Defined in: stores/SpectralProfileStore/SpectralProfileStore.ts:10

***

### regionId

```ts
readonly regionId: number;
```

Defined in: stores/SpectralProfileStore/SpectralProfileStore.ts:9

## Methods

### getProfile()

```ts
getProfile(coordinate, statsType): 
  | ProcessedSpectralProfile
  | null
  | undefined;
```

Defined in: stores/SpectralProfileStore/SpectralProfileStore.ts:18

#### Parameters

##### coordinate

`string`

##### statsType

`StatsType`

#### Returns

\| [`ProcessedSpectralProfile`](https://cartavis.org/carta-frontend/api/utilities/interfaces/ProcessedSpectralProfile.md)
\| `null`
\| `undefined`

***

### resetProfilesProgress()

```ts
resetProfilesProgress(): void;
```

Defined in: stores/SpectralProfileStore/SpectralProfileStore.ts:26

#### Returns

`void`

***

### setProfile()

```ts
setProfile(profile): void;
```

Defined in: stores/SpectralProfileStore/SpectralProfileStore.ts:36

#### Parameters

##### profile

[`ProcessedSpectralProfile`](https://cartavis.org/carta-frontend/api/utilities/interfaces/ProcessedSpectralProfile.md)

#### Returns

`void`
