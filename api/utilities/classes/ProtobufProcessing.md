> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: ProtobufProcessing

Defined in: utilities/Processed/Processed.ts:36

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

Defined in: utilities/Processed/Processed.ts:123

#### Parameters

##### column

`IColumnData`

#### Returns

[`ProcessedColumnData`](https://cartavis.org/carta-frontend/api/utilities/interfaces/ProcessedColumnData.md)

***

### processCatalogData()

```ts
static processCatalogData(catalogData): Map<number, ProcessedColumnData>;
```

Defined in: utilities/Processed/Processed.ts:171

#### Parameters

##### catalogData

\{
\[`k`: `string`]: `IColumnData`;
}

#### Returns

`Map`\<`number`, [`ProcessedColumnData`](https://cartavis.org/carta-frontend/api/utilities/interfaces/ProcessedColumnData.md)>

***

### processContourData()

```ts
static processContourData(contourData): ProcessedContourData;
```

Defined in: utilities/Processed/Processed.ts:112

#### Parameters

##### contourData

`IContourImageData`

#### Returns

[`ProcessedContourData`](https://cartavis.org/carta-frontend/api/utilities/interfaces/ProcessedContourData.md)

***

### processContourSet()

```ts
static processContourSet(contourSet): ProcessedContourSet;
```

Defined in: utilities/Processed/Processed.ts:84

#### Parameters

##### contourSet

`IContourSet`

#### Returns

[`ProcessedContourSet`](https://cartavis.org/carta-frontend/api/utilities/interfaces/ProcessedContourSet.md)

***

### processSpatialProfile()

```ts
static processSpatialProfile(profile): ProcessedSpatialProfile;
```

Defined in: utilities/Processed/Processed.ts:37

#### Parameters

##### profile

`ISpatialProfile`

#### Returns

[`ProcessedSpatialProfile`](https://cartavis.org/carta-frontend/api/utilities/interfaces/ProcessedSpatialProfile.md)

***

### processSpectralProfile()

```ts
static processSpectralProfile(profile, progress): ProcessedSpectralProfile;
```

Defined in: utilities/Processed/Processed.ts:59

#### Parameters

##### profile

`ISpectralProfile`

##### progress

`number`

#### Returns

[`ProcessedSpectralProfile`](https://cartavis.org/carta-frontend/api/utilities/interfaces/ProcessedSpectralProfile.md)
