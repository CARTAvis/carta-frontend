> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: SpatialProfileStore

Defined in: stores/SpatialProfileStore/SpatialProfileStore.ts:8

## Constructors

### Constructor

```ts
new SpatialProfileStore(fileId?, regionId?): SpatialProfileStore;
```

Defined in: stores/SpatialProfileStore/SpatialProfileStore.ts:17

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

Defined in: stores/SpatialProfileStore/SpatialProfileStore.ts:11

***

### fileId

```ts
readonly fileId: number;
```

Defined in: stores/SpatialProfileStore/SpatialProfileStore.ts:10

***

### profiles

```ts
profiles: Map<Coordinate, ProcessedSpatialProfile>;
```

Defined in: stores/SpatialProfileStore/SpatialProfileStore.ts:15

***

### regionId

```ts
readonly regionId: number;
```

Defined in: stores/SpatialProfileStore/SpatialProfileStore.ts:9

***

### value

```ts
value: number | null | undefined = undefined;
```

Defined in: stores/SpatialProfileStore/SpatialProfileStore.ts:12

***

### x

```ts
x: number | null | undefined = undefined;
```

Defined in: stores/SpatialProfileStore/SpatialProfileStore.ts:13

***

### y

```ts
y: number | null | undefined = undefined;
```

Defined in: stores/SpatialProfileStore/SpatialProfileStore.ts:14

## Methods

### getProfile()

```ts
getProfile(coordinate): 
  | ProcessedSpatialProfile
  | undefined;
```

Defined in: stores/SpatialProfileStore/SpatialProfileStore.ts:23

#### Parameters

##### coordinate

`Coordinate`

#### Returns

\| [`ProcessedSpatialProfile`](https://cartavis.org/carta-frontend/api/utilities/interfaces/ProcessedSpatialProfile.md)
\| `undefined`

***

### setProfile()

```ts
setProfile(coordinate, profile): void;
```

Defined in: stores/SpatialProfileStore/SpatialProfileStore.ts:37

#### Parameters

##### coordinate

`Coordinate`

##### profile

[`ProcessedSpatialProfile`](https://cartavis.org/carta-frontend/api/utilities/interfaces/ProcessedSpatialProfile.md)

#### Returns

`void`

***

### setProfiles()

```ts
setProfiles(profiles): void;
```

Defined in: stores/SpatialProfileStore/SpatialProfileStore.ts:41

#### Parameters

##### profiles

`Map`\<`Coordinate`, [`ProcessedSpatialProfile`](https://cartavis.org/carta-frontend/api/utilities/interfaces/ProcessedSpatialProfile.md)>

#### Returns

`void`

***

### updateFromStream()

```ts
updateFromStream(spatialProfileData): void;
```

Defined in: stores/SpatialProfileStore/SpatialProfileStore.ts:27

#### Parameters

##### spatialProfileData

`ISpatialProfileData`

#### Returns

`void`
