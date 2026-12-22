> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: SpatialProfileStore

Defined in: [src/stores/SpatialProfileStore/SpatialProfileStore.ts:8](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/SpatialProfileStore/SpatialProfileStore.ts#L8)

## Constructors

### Constructor

```ts
new SpatialProfileStore(fileId?, regionId?): SpatialProfileStore;
```

Defined in: [src/stores/SpatialProfileStore/SpatialProfileStore.ts:17](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/SpatialProfileStore/SpatialProfileStore.ts#L17)

#### Parameters

##### fileId?

`number` = `0`

##### regionId?

`number` = `0`

#### Returns

`SpatialProfileStore`

## Properties

### channel

```ts
channel: number | null | undefined = undefined;
```

Defined in: [src/stores/SpatialProfileStore/SpatialProfileStore.ts:11](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/SpatialProfileStore/SpatialProfileStore.ts#L11)

***

### fileId

```ts
readonly fileId: number;
```

Defined in: [src/stores/SpatialProfileStore/SpatialProfileStore.ts:10](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/SpatialProfileStore/SpatialProfileStore.ts#L10)

***

### profiles

```ts
profiles: Map<Coordinate, ProcessedSpatialProfile>;
```

Defined in: [src/stores/SpatialProfileStore/SpatialProfileStore.ts:15](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/SpatialProfileStore/SpatialProfileStore.ts#L15)

***

### regionId

```ts
readonly regionId: number;
```

Defined in: [src/stores/SpatialProfileStore/SpatialProfileStore.ts:9](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/SpatialProfileStore/SpatialProfileStore.ts#L9)

***

### value

```ts
value: number | null | undefined = undefined;
```

Defined in: [src/stores/SpatialProfileStore/SpatialProfileStore.ts:12](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/SpatialProfileStore/SpatialProfileStore.ts#L12)

***

### x

```ts
x: number | null | undefined = undefined;
```

Defined in: [src/stores/SpatialProfileStore/SpatialProfileStore.ts:13](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/SpatialProfileStore/SpatialProfileStore.ts#L13)

***

### y

```ts
y: number | null | undefined = undefined;
```

Defined in: [src/stores/SpatialProfileStore/SpatialProfileStore.ts:14](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/SpatialProfileStore/SpatialProfileStore.ts#L14)

## Methods

### getProfile()

```ts
getProfile(coordinate): 
  | ProcessedSpatialProfile
  | undefined;
```

Defined in: [src/stores/SpatialProfileStore/SpatialProfileStore.ts:23](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/SpatialProfileStore/SpatialProfileStore.ts#L23)

#### Parameters

##### coordinate

`Coordinate`

#### Returns

\| [`ProcessedSpatialProfile`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/ProcessedSpatialProfile.md)
\| `undefined`

***

### setProfile()

```ts
setProfile(coordinate, profile): void;
```

Defined in: [src/stores/SpatialProfileStore/SpatialProfileStore.ts:37](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/SpatialProfileStore/SpatialProfileStore.ts#L37)

#### Parameters

##### coordinate

`Coordinate`

##### profile

[`ProcessedSpatialProfile`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/ProcessedSpatialProfile.md)

#### Returns

`void`

***

### setProfiles()

```ts
setProfiles(profiles): void;
```

Defined in: [src/stores/SpatialProfileStore/SpatialProfileStore.ts:41](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/SpatialProfileStore/SpatialProfileStore.ts#L41)

#### Parameters

##### profiles

`Map`\<`Coordinate`, [`ProcessedSpatialProfile`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/ProcessedSpatialProfile.md)>

#### Returns

`void`

***

### updateFromStream()

```ts
updateFromStream(spatialProfileData): void;
```

Defined in: [src/stores/SpatialProfileStore/SpatialProfileStore.ts:27](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/SpatialProfileStore/SpatialProfileStore.ts#L27)

#### Parameters

##### spatialProfileData

`$Properties`

#### Returns

`void`
