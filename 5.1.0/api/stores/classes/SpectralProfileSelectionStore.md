> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: SpectralProfileSelectionStore

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:48

## Constructors

### Constructor

```ts
new SpectralProfileSelectionStore(widgetStore, coordinate): SpectralProfileSelectionStore;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:701

#### Parameters

##### widgetStore

[`SpectralProfileWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/SpectralProfileWidgetStore.md)

##### coordinate

`string`

#### Returns

`SpectralProfileSelectionStore`

## Properties

### activeProfileCategory

```ts
activeProfileCategory: MultiProfileCategory;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:50

***

### selectedCoordinates

```ts
selectedCoordinates: string[];
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:54

***

### selectedFileIds

```ts
selectedFileIds: number[];
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:51

***

### selectedRegionIds

```ts
selectedRegionIds: number[];
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:52

***

### selectedStatsTypes

```ts
selectedStatsTypes: StatsType[];
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:53

## Accessors

### coordinateOptions

#### Get Signature

```ts
get coordinateOptions(): LineOption[];
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:353

##### Returns

[`LineOption`](https://cartavis.org/carta-frontend/5.1.0/api/models/interfaces/LineOption.md)\[]

***

### effectiveRegionId

#### Get Signature

```ts
get effectiveRegionId(): number;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:373

##### Returns

`number`

***

### frameOptions

#### Get Signature

```ts
get frameOptions(): LineOption[];
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:273

##### Returns

[`LineOption`](https://cartavis.org/carta-frontend/5.1.0/api/models/interfaces/LineOption.md)\[]

***

### isCoordinatesIncludingNonIntensityUnit

#### Get Signature

```ts
get isCoordinatesIncludingNonIntensityUnit(): boolean;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:441

##### Returns

`boolean`

***

### isCoordinatesPangleOnly

#### Get Signature

```ts
get isCoordinatesPangleOnly(): boolean;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:433

##### Returns

`boolean`

***

### isCoordinatesPFtotalPFlinearOnly

#### Get Signature

```ts
get isCoordinatesPFtotalPFlinearOnly(): boolean;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:437

##### Returns

`boolean`

***

### isSameCoordinatesUnit

#### Get Signature

```ts
get isSameCoordinatesUnit(): boolean;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:445

##### Returns

`boolean`

***

### isSameStatsTypeUnit

#### Get Signature

```ts
get isSameStatsTypeUnit(): boolean;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:413

##### Returns

`boolean`

***

### isSelectingActiveFrame

#### Get Signature

```ts
get isSelectingActiveFrame(): boolean;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:377

##### Returns

`boolean`

***

### isSelectingActiveRegion

#### Get Signature

```ts
get isSelectingActiveRegion(): boolean;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:381

##### Returns

`boolean`

***

### isShowingProfilesOfMultiImages

#### Get Signature

```ts
get isShowingProfilesOfMultiImages(): boolean;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:454

##### Returns

`boolean`

***

### isSingleProfileMode

#### Get Signature

```ts
get isSingleProfileMode(): boolean;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:450

##### Returns

`boolean`

***

### isStatsTypeFluxDensityOnly

#### Get Signature

```ts
get isStatsTypeFluxDensityOnly(): boolean;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:405

##### Returns

`boolean`

***

### isStatsTypeSelectionAvailable

#### Get Signature

```ts
get isStatsTypeSelectionAvailable(): boolean;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:390

##### Returns

`boolean`

***

### isStatsTypeSumSqOnly

#### Get Signature

```ts
get isStatsTypeSumSqOnly(): boolean;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:409

##### Returns

`boolean`

***

### profileOptions

#### Get Signature

```ts
get profileOptions(): LineOption[];
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:258

##### Returns

[`LineOption`](https://cartavis.org/carta-frontend/5.1.0/api/models/interfaces/LineOption.md)\[]

***

### profileOrderedKeys

#### Get Signature

```ts
get profileOrderedKeys(): LineKey[];
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:243

##### Returns

[`LineKey`](https://cartavis.org/carta-frontend/5.1.0/api/models/index.md#linekey)\[]

***

### profiles

#### Get Signature

```ts
get profiles(): Profile[];
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:192

##### Returns

`Profile`\[]

***

### profilesPlotName

#### Get Signature

```ts
get profilesPlotName(): object;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:216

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

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:323

##### Returns

[`LineOption`](https://cartavis.org/carta-frontend/5.1.0/api/models/interfaces/LineOption.md)\[]

***

### selectedFrame

#### Get Signature

```ts
get selectedFrame(): FrameStore;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:361

##### Returns

[`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md)

***

### selectedFrameFileId

#### Get Signature

```ts
get selectedFrameFileId(): number;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:365

##### Returns

`number`

***

### selectedFrameWidgetFileId

#### Get Signature

```ts
get selectedFrameWidgetFileId(): number;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:369

##### Returns

`number`

***

### statsTypeOptions

#### Get Signature

```ts
get statsTypeOptions(): LineOption[];
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:344

##### Returns

[`LineOption`](https://cartavis.org/carta-frontend/5.1.0/api/models/interfaces/LineOption.md)\[]

## Methods

### getFormattedSpectralConfigs()

```ts
getFormattedSpectralConfigs(): SpectralConfig[];
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:62

#### Returns

`SpectralConfig`\[]

***

### removeSelectedFileMultiMode()

```ts
removeSelectedFileMultiMode(fileId): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:605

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

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:633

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

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:669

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

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:627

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

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:571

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

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:581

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

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:640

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

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:612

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

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:653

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

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:621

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

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:495

#### Parameters

##### profileCategory

[`MultiProfileCategory`](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/MultiProfileCategory.md)

#### Returns

`void`
