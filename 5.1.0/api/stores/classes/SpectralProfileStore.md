> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: SpectralProfileStore

Defined in: stores/SpectralProfileStore/SpectralProfileStore.ts:8

## Constructors

### Constructor

```ts
new SpectralProfileStore(fileId?, regionId?): SpectralProfileStore;
```

Defined in: stores/SpectralProfileStore/SpectralProfileStore.ts:13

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

Defined in: stores/SpectralProfileStore/SpectralProfileStore.ts:9

***

### profiles

```ts
profiles: Map<string, ObservableMap<StatsType, ProcessedSpectralProfile>>;
```

Defined in: stores/SpectralProfileStore/SpectralProfileStore.ts:11

***

### regionId

```ts
readonly regionId: number;
```

Defined in: stores/SpectralProfileStore/SpectralProfileStore.ts:10

## Methods

### getProfile()

```ts
getProfile(coordinate, statsType): ProcessedSpectralProfile;
```

Defined in: stores/SpectralProfileStore/SpectralProfileStore.ts:20

#### Parameters

##### coordinate

`string`

##### statsType

`StatsType`

#### Returns

[`ProcessedSpectralProfile`](https://cartavis.org/carta-frontend/5.1.0/api/utilities/interfaces/ProcessedSpectralProfile.md)

***

### resetProfilesProgress()

```ts
resetProfilesProgress(): void;
```

Defined in: stores/SpectralProfileStore/SpectralProfileStore.ts:28

#### Returns

`void`

***

### setProfile()

```ts
setProfile(profile): void;
```

Defined in: stores/SpectralProfileStore/SpectralProfileStore.ts:38

#### Parameters

##### profile

[`ProcessedSpectralProfile`](https://cartavis.org/carta-frontend/5.1.0/api/utilities/interfaces/ProcessedSpectralProfile.md)

#### Returns

`void`
