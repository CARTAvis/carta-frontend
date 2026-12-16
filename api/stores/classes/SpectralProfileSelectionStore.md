> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: SpectralProfileSelectionStore

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:42

## Constructors

### Constructor

```ts
new SpectralProfileSelectionStore(widgetStore, coordinate): SpectralProfileSelectionStore;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:697

#### Parameters

##### widgetStore

[`SpectralProfileWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/SpectralProfileWidgetStore.md)

##### coordinate

`string`

#### Returns

`SpectralProfileSelectionStore`

## Properties

### activeProfileCategory

```ts
activeProfileCategory: MultiProfileCategory = MultiProfileCategory.NONE;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:44

***

### selectedCoordinates

```ts
selectedCoordinates: string[] = [];
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:48

***

### selectedFileIds

```ts
selectedFileIds: number[] = [];
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:45

***

### selectedRegionIds

```ts
selectedRegionIds: number[] = [];
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:46

***

### selectedStatsTypes

```ts
selectedStatsTypes: StatsType[] = [];
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:47

## Accessors

### coordinateOptions

#### Get Signature

```ts
get coordinateOptions(): LineOption[];
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:349

##### Returns

[`LineOption`](https://cartavis.org/carta-frontend/api/models/interfaces/LineOption.md)\[]

***

### effectiveRegionId

#### Get Signature

```ts
get effectiveRegionId(): number | null;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:369

##### Returns

`number` | `null`

***

### frameOptions

#### Get Signature

```ts
get frameOptions(): LineOption[];
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:269

##### Returns

[`LineOption`](https://cartavis.org/carta-frontend/api/models/interfaces/LineOption.md)\[]

***

### isCoordinatesIncludingNonIntensityUnit

#### Get Signature

```ts
get isCoordinatesIncludingNonIntensityUnit(): boolean;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:437

##### Returns

`boolean`

***

### isCoordinatesPangleOnly

#### Get Signature

```ts
get isCoordinatesPangleOnly(): boolean;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:429

##### Returns

`boolean`

***

### isCoordinatesPFtotalPFlinearOnly

#### Get Signature

```ts
get isCoordinatesPFtotalPFlinearOnly(): boolean;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:433

##### Returns

`boolean`

***

### isSameCoordinatesUnit

#### Get Signature

```ts
get isSameCoordinatesUnit(): boolean;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:441

##### Returns

`boolean`

***

### isSameStatsTypeUnit

#### Get Signature

```ts
get isSameStatsTypeUnit(): boolean;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:409

##### Returns

`boolean`

***

### isSelectingActiveFrame

#### Get Signature

```ts
get isSelectingActiveFrame(): boolean;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:373

##### Returns

`boolean`

***

### isSelectingActiveRegion

#### Get Signature

```ts
get isSelectingActiveRegion(): boolean;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:377

##### Returns

`boolean`

***

### isShowingProfilesOfMultiImages

#### Get Signature

```ts
get isShowingProfilesOfMultiImages(): boolean;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:450

##### Returns

`boolean`

***

### isSingleProfileMode

#### Get Signature

```ts
get isSingleProfileMode(): boolean;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:446

##### Returns

`boolean`

***

### isStatsTypeFluxDensityOnly

#### Get Signature

```ts
get isStatsTypeFluxDensityOnly(): boolean;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:401

##### Returns

`boolean`

***

### isStatsTypeSelectionAvailable

#### Get Signature

```ts
get isStatsTypeSelectionAvailable(): boolean;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:386

##### Returns

`boolean`

***

### isStatsTypeSumSqOnly

#### Get Signature

```ts
get isStatsTypeSumSqOnly(): boolean;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:405

##### Returns

`boolean`

***

### profileOptions

#### Get Signature

```ts
get profileOptions(): LineOption[] | undefined;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:254

##### Returns

[`LineOption`](https://cartavis.org/carta-frontend/api/models/interfaces/LineOption.md)\[] | `undefined`

***

### profileOrderedKeys

#### Get Signature

```ts
get profileOrderedKeys(): LineKey[] | undefined;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:239

##### Returns

[`LineKey`](https://cartavis.org/carta-frontend/api/models/index.md#linekey)\[] | `undefined`

***

### profiles

#### Get Signature

```ts
get profiles(): Profile[];
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:187

##### Returns

`Profile`\[]

***

### profilesPlotName

#### Get Signature

```ts
get profilesPlotName(): object;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:212

##### Returns

`object`

###### image

```ts
image: string;
```

###### plot

```ts
plot: string;
```

***

### regionOptions

#### Get Signature

```ts
get regionOptions(): LineOption[];
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:319

##### Returns

[`LineOption`](https://cartavis.org/carta-frontend/api/models/interfaces/LineOption.md)\[]

***

### selectedFrame

#### Get Signature

```ts
get selectedFrame(): FrameStore | null | undefined;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:357

##### Returns

[`FrameStore`](https://cartavis.org/carta-frontend/api/stores/classes/FrameStore.md) | `null` | `undefined`

***

### selectedFrameFileId

#### Get Signature

```ts
get selectedFrameFileId(): number | undefined;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:361

##### Returns

`number` | `undefined`

***

### selectedFrameWidgetFileId

#### Get Signature

```ts
get selectedFrameWidgetFileId(): number;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:365

##### Returns

`number`

***

### statsTypeOptions

#### Get Signature

```ts
get statsTypeOptions(): LineOption[];
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:340

##### Returns

[`LineOption`](https://cartavis.org/carta-frontend/api/models/interfaces/LineOption.md)\[]

## Methods

### dispose()

```ts
dispose(): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:778

#### Returns

`void`

***

### getFormattedSpectralConfigs()

```ts
getFormattedSpectralConfigs(): SpectralConfig[];
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:57

#### Returns

`SpectralConfig`\[]

***

### removeSelectedFileMultiMode()

```ts
removeSelectedFileMultiMode(fileId): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:601

#### Parameters

##### fileId

`number`

#### Returns

`void`

***

### removeSelectedRegionMultiMode()

```ts
removeSelectedRegionMultiMode(regionId): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:629

#### Parameters

##### regionId

`number`

#### Returns

`void`

***

### selectCoordinateMultiMode()

```ts
selectCoordinateMultiMode(coordinate): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:665

#### Parameters

##### coordinate

`string`

#### Returns

`void`

***

### selectCoordinateSingleMode()

```ts
selectCoordinateSingleMode(coordinate): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:623

#### Parameters

##### coordinate

`string`

#### Returns

`void`

***

### selectFrame()

```ts
selectFrame(fileId): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:567

#### Parameters

##### fileId

`number`

#### Returns

`void`

***

### selectFrameMultiMode()

```ts
selectFrameMultiMode(fileId): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:577

#### Parameters

##### fileId

`number`

#### Returns

`void`

***

### selectRegionMultiMode()

```ts
selectRegionMultiMode(regionId): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:636

#### Parameters

##### regionId

`number`

#### Returns

`void`

***

### selectRegionSingleMode()

```ts
selectRegionSingleMode(regionId): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:608

#### Parameters

##### regionId

`number`

#### Returns

`void`

***

### selectStatMultiMode()

```ts
selectStatMultiMode(statsType): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:649

#### Parameters

##### statsType

`StatsType`

#### Returns

`void`

***

### selectStatSingleMode()

```ts
selectStatSingleMode(statsType): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:617

#### Parameters

##### statsType

`StatsType`

#### Returns

`void`

***

### setActiveProfileCategory()

```ts
setActiveProfileCategory(profileCategory): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:491

#### Parameters

##### profileCategory

[`MultiProfileCategory`](https://cartavis.org/carta-frontend/api/enums/enumerations/MultiProfileCategory.md)

#### Returns

`void`
