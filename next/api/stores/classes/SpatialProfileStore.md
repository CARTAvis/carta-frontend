> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: SpatialProfileStore

Defined in: [src/stores/SpatialProfileStore/SpatialProfileStore.ts:8](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/SpatialProfileStore/SpatialProfileStore.ts#L8)

## Constructors

### Constructor

```ts
new SpatialProfileStore(fileId?, regionId?): SpatialProfileStore;
```

Defined in: [src/stores/SpatialProfileStore/SpatialProfileStore.ts:18](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/SpatialProfileStore/SpatialProfileStore.ts#L18)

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

Defined in: [src/stores/SpatialProfileStore/SpatialProfileStore.ts:11](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/SpatialProfileStore/SpatialProfileStore.ts#L11)

***

### fileId

```ts
readonly fileId: number;
```

Defined in: [src/stores/SpatialProfileStore/SpatialProfileStore.ts:10](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/SpatialProfileStore/SpatialProfileStore.ts#L10)

***

### profiles

```ts
profiles: Map<Coordinate, ProcessedSpatialProfile>;
```

Defined in: [src/stores/SpatialProfileStore/SpatialProfileStore.ts:16](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/SpatialProfileStore/SpatialProfileStore.ts#L16)

***

### regionId

```ts
readonly regionId: number;
```

Defined in: [src/stores/SpatialProfileStore/SpatialProfileStore.ts:9](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/SpatialProfileStore/SpatialProfileStore.ts#L9)

***

### values

```ts
values: Map<Coordinate, number | null | undefined>;
```

Defined in: [src/stores/SpatialProfileStore/SpatialProfileStore.ts:13](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/SpatialProfileStore/SpatialProfileStore.ts#L13)

The pixel value at the point, for each coordinate. The polarizations have different values.

***

### x

```ts
x: number | null | undefined = undefined;
```

Defined in: [src/stores/SpatialProfileStore/SpatialProfileStore.ts:14](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/SpatialProfileStore/SpatialProfileStore.ts#L14)

***

### y

```ts
y: number | null | undefined = undefined;
```

Defined in: [src/stores/SpatialProfileStore/SpatialProfileStore.ts:15](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/SpatialProfileStore/SpatialProfileStore.ts#L15)

## Methods

### getProfile()

```ts
getProfile(coordinate): 
  | ProcessedSpatialProfile
  | undefined;
```

Defined in: [src/stores/SpatialProfileStore/SpatialProfileStore.ts:24](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/SpatialProfileStore/SpatialProfileStore.ts#L24)

#### Parameters

##### coordinate

`Coordinate`

#### Returns

\| [`ProcessedSpatialProfile`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/ProcessedSpatialProfile.md)
\| `undefined`

***

### getValue()

```ts
getValue(coordinate): number | null | undefined;
```

Defined in: [src/stores/SpatialProfileStore/SpatialProfileStore.ts:28](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/SpatialProfileStore/SpatialProfileStore.ts#L28)

#### Parameters

##### coordinate

`Coordinate`

#### Returns

`number` | `null` | `undefined`

***

### setProfile()

```ts
setProfile(coordinate, profile): void;
```

Defined in: [src/stores/SpatialProfileStore/SpatialProfileStore.ts:45](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/SpatialProfileStore/SpatialProfileStore.ts#L45)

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

Defined in: [src/stores/SpatialProfileStore/SpatialProfileStore.ts:49](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/SpatialProfileStore/SpatialProfileStore.ts#L49)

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

Defined in: [src/stores/SpatialProfileStore/SpatialProfileStore.ts:32](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/SpatialProfileStore/SpatialProfileStore.ts#L32)

#### Parameters

##### spatialProfileData

`$Properties`

#### Returns

`void`
