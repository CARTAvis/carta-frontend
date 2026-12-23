> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: ProtobufProcessing

Defined in: [src/utilities/Processed/Processed.ts:36](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/utilities/Processed/Processed.ts#L36)

## Constructors

### Constructor

```ts
new ProtobufProcessing(): ProtobufProcessing;
```

#### Returns

`ProtobufProcessing`

## Methods

### getProcessedData()

```ts
static getProcessedData(column): ProcessedColumnData;
```

Defined in: [src/utilities/Processed/Processed.ts:123](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/utilities/Processed/Processed.ts#L123)

#### Parameters

##### column

`$Properties`

#### Returns

[`ProcessedColumnData`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/ProcessedColumnData.md)

***

### processCatalogData()

```ts
static processCatalogData(catalogData): Map<number, ProcessedColumnData>;
```

Defined in: [src/utilities/Processed/Processed.ts:171](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/utilities/Processed/Processed.ts#L171)

#### Parameters

##### catalogData

\{
\[`k`: `string`]: `$Properties`;
}

#### Returns

`Map`\<`number`, [`ProcessedColumnData`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/ProcessedColumnData.md)>

***

### processContourData()

```ts
static processContourData(contourData): ProcessedContourData;
```

Defined in: [src/utilities/Processed/Processed.ts:112](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/utilities/Processed/Processed.ts#L112)

#### Parameters

##### contourData

`$Properties`

#### Returns

[`ProcessedContourData`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/ProcessedContourData.md)

***

### processContourSet()

```ts
static processContourSet(contourSet): ProcessedContourSet;
```

Defined in: [src/utilities/Processed/Processed.ts:84](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/utilities/Processed/Processed.ts#L84)

#### Parameters

##### contourSet

`$Properties`

#### Returns

[`ProcessedContourSet`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/ProcessedContourSet.md)

***

### processSpatialProfile()

```ts
static processSpatialProfile(profile): ProcessedSpatialProfile;
```

Defined in: [src/utilities/Processed/Processed.ts:37](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/utilities/Processed/Processed.ts#L37)

#### Parameters

##### profile

`$Properties`

#### Returns

[`ProcessedSpatialProfile`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/ProcessedSpatialProfile.md)

***

### processSpectralProfile()

```ts
static processSpectralProfile(profile, progress): ProcessedSpectralProfile;
```

Defined in: [src/utilities/Processed/Processed.ts:59](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/utilities/Processed/Processed.ts#L59)

#### Parameters

##### profile

`$Properties`

##### progress

`number`

#### Returns

[`ProcessedSpectralProfile`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/ProcessedSpectralProfile.md)
