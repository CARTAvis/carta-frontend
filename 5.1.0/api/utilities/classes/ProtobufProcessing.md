> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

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

### GetProcessedData()

```ts
static GetProcessedData(column): ProcessedColumnData;
```

Defined in: utilities/Processed/Processed.ts:123

#### Parameters

##### column

`IColumnData`

#### Returns

[`ProcessedColumnData`](https://cartavis.org/carta-frontend/5.1.0/api/utilities/interfaces/ProcessedColumnData.md)

***

### ProcessCatalogData()

```ts
static ProcessCatalogData(catalogData): Map<number, ProcessedColumnData>;
```

Defined in: utilities/Processed/Processed.ts:171

#### Parameters

##### catalogData

\{
\[`k`: `string`]: `IColumnData`;
}

#### Returns

`Map`\<`number`, [`ProcessedColumnData`](https://cartavis.org/carta-frontend/5.1.0/api/utilities/interfaces/ProcessedColumnData.md)>

***

### ProcessContourData()

```ts
static ProcessContourData(contourData): ProcessedContourData;
```

Defined in: utilities/Processed/Processed.ts:112

#### Parameters

##### contourData

`IContourImageData`

#### Returns

[`ProcessedContourData`](https://cartavis.org/carta-frontend/5.1.0/api/utilities/interfaces/ProcessedContourData.md)

***

### ProcessContourSet()

```ts
static ProcessContourSet(contourSet): ProcessedContourSet;
```

Defined in: utilities/Processed/Processed.ts:84

#### Parameters

##### contourSet

`IContourSet`

#### Returns

[`ProcessedContourSet`](https://cartavis.org/carta-frontend/5.1.0/api/utilities/interfaces/ProcessedContourSet.md)

***

### ProcessSpatialProfile()

```ts
static ProcessSpatialProfile(profile): ProcessedSpatialProfile;
```

Defined in: utilities/Processed/Processed.ts:37

#### Parameters

##### profile

`ISpatialProfile`

#### Returns

[`ProcessedSpatialProfile`](https://cartavis.org/carta-frontend/5.1.0/api/utilities/interfaces/ProcessedSpatialProfile.md)

***

### ProcessSpectralProfile()

```ts
static ProcessSpectralProfile(profile, progress): ProcessedSpectralProfile;
```

Defined in: utilities/Processed/Processed.ts:59

#### Parameters

##### profile

`ISpectralProfile`

##### progress

`number`

#### Returns

[`ProcessedSpectralProfile`](https://cartavis.org/carta-frontend/5.1.0/api/utilities/interfaces/ProcessedSpectralProfile.md)
