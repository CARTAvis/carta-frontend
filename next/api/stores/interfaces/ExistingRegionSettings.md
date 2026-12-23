> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: ExistingRegionSettings

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:23](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Frame/Region/RegionSetStore.ts#L23)

The settings of a region that [RegionSetStore.addExistingRegionsAsync](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionSetStore.md#addexistingregionsasync) adds.

## Properties

### annotationStyles?

```ts
annotationStyles?: any;
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:34](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Frame/Region/RegionSetStore.ts#L34)

***

### color

```ts
color: string | undefined;
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:29](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Frame/Region/RegionSetStore.ts#L29)

Undefined gives the default of the region type.

***

### dashes

```ts
dashes: number[] | undefined;
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:33](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Frame/Region/RegionSetStore.ts#L33)

Undefined or an empty list gives the default of the region type.

***

### lineWidth

```ts
lineWidth: number | undefined;
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:31](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Frame/Region/RegionSetStore.ts#L31)

Undefined gives the default of the region type.

***

### name

```ts
name: string;
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:27](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Frame/Region/RegionSetStore.ts#L27)

***

### points

```ts
points: Point2D[];
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:24](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Frame/Region/RegionSetStore.ts#L24)

***

### regionType

```ts
regionType: RegionType;
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:26](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Frame/Region/RegionSetStore.ts#L26)

***

### requestedId?

```ts
requestedId?: number;
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:36](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Frame/Region/RegionSetStore.ts#L36)

A positive ID to ask the backend for, or -1 for a new ID.

***

### rotation

```ts
rotation: number;
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:25](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Frame/Region/RegionSetStore.ts#L25)
