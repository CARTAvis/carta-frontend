> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: SpectralProfileSelectionStore

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:71](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L71)

## Constructors

### Constructor

```ts
new SpectralProfileSelectionStore(widgetStore, coordinate): SpectralProfileSelectionStore;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:761](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L761)

#### Parameters

##### widgetStore

[`SpectralProfileWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/SpectralProfileWidgetStore.md)

##### coordinate

`string`

#### Returns

`SpectralProfileSelectionStore`

## Properties

### activeProfileCategory

```ts
activeProfileCategory: MultiProfileCategory = MultiProfileCategory.NONE;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:73](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L73)

***

### selectedCoordinates

```ts
selectedCoordinates: string[] = [];
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:77](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L77)

***

### selectedFileIds

```ts
selectedFileIds: number[] = [];
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:74](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L74)

***

### selectedRegionIds

```ts
selectedRegionIds: number[] = [];
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:75](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L75)

***

### selectedStatsTypes

```ts
selectedStatsTypes: StatsType[] = [];
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:76](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L76)

## Accessors

### coordinateOptions

#### Get Signature

```ts
get coordinateOptions(): LineOption[];
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:389](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L389)

##### Returns

[`LineOption`](https://cartavis.org/carta-frontend/next/api/models/interfaces/LineOption.md)\[]

***

### effectiveRegionId

#### Get Signature

```ts
get effectiveRegionId(): number | null;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:409](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L409)

##### Returns

`number` | `null`

***

### frameOptions

#### Get Signature

```ts
get frameOptions(): LineOption[];
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:311](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L311)

##### Returns

[`LineOption`](https://cartavis.org/carta-frontend/next/api/models/interfaces/LineOption.md)\[]

***

### isCoordinatesIncludingNonIntensityUnit

#### Get Signature

```ts
get isCoordinatesIncludingNonIntensityUnit(): boolean;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:477](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L477)

##### Returns

`boolean`

***

### isCoordinatesPangleOnly

#### Get Signature

```ts
get isCoordinatesPangleOnly(): boolean;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:469](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L469)

##### Returns

`boolean`

***

### isCoordinatesPFtotalPFlinearOnly

#### Get Signature

```ts
get isCoordinatesPFtotalPFlinearOnly(): boolean;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:473](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L473)

##### Returns

`boolean`

***

### isSameCoordinatesUnit

#### Get Signature

```ts
get isSameCoordinatesUnit(): boolean;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:481](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L481)

##### Returns

`boolean`

***

### isSameStatsTypeUnit

#### Get Signature

```ts
get isSameStatsTypeUnit(): boolean;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:449](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L449)

##### Returns

`boolean`

***

### isSelectingActiveFrame

#### Get Signature

```ts
get isSelectingActiveFrame(): boolean;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:413](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L413)

##### Returns

`boolean`

***

### isSelectingActiveRegion

#### Get Signature

```ts
get isSelectingActiveRegion(): boolean;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:417](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L417)

##### Returns

`boolean`

***

### isShowingProfilesOfMultiImages

#### Get Signature

```ts
get isShowingProfilesOfMultiImages(): boolean;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:490](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L490)

##### Returns

`boolean`

***

### isSingleProfileMode

#### Get Signature

```ts
get isSingleProfileMode(): boolean;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:486](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L486)

##### Returns

`boolean`

***

### isStatsTypeFluxDensityOnly

#### Get Signature

```ts
get isStatsTypeFluxDensityOnly(): boolean;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:441](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L441)

##### Returns

`boolean`

***

### isStatsTypeSelectionAvailable

#### Get Signature

```ts
get isStatsTypeSelectionAvailable(): boolean;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:426](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L426)

##### Returns

`boolean`

***

### isStatsTypeSumSqOnly

#### Get Signature

```ts
get isStatsTypeSumSqOnly(): boolean;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:445](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L445)

##### Returns

`boolean`

***

### profileOptions

#### Get Signature

```ts
get profileOptions(): LineOption[] | undefined;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:296](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L296)

##### Returns

[`LineOption`](https://cartavis.org/carta-frontend/next/api/models/interfaces/LineOption.md)\[] | `undefined`

***

### profileOrderedKeys

#### Get Signature

```ts
get profileOrderedKeys(): LineKey[] | undefined;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:281](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L281)

##### Returns

[`LineKey`](https://cartavis.org/carta-frontend/next/api/models/index.md#linekey)\[] | `undefined`

***

### profiles

#### Get Signature

```ts
get profiles(): Profile[];
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:233](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L233)

##### Returns

`Profile`\[]

***

### profilesPlotName

#### Get Signature

```ts
get profilesPlotName(): object;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:268](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L268)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:361](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L361)

##### Returns

[`LineOption`](https://cartavis.org/carta-frontend/next/api/models/interfaces/LineOption.md)\[]

***

### selectedFrame

#### Get Signature

```ts
get selectedFrame(): FrameStore | null | undefined;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:397](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L397)

##### Returns

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md) | `null` | `undefined`

***

### selectedFrameFileId

#### Get Signature

```ts
get selectedFrameFileId(): number | undefined;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:401](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L401)

##### Returns

`number` | `undefined`

***

### selectedFrameWidgetFileId

#### Get Signature

```ts
get selectedFrameWidgetFileId(): number;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:405](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L405)

##### Returns

`number`

***

### statsTypeOptions

#### Get Signature

```ts
get statsTypeOptions(): LineOption[];
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:382](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L382)

##### Returns

[`LineOption`](https://cartavis.org/carta-frontend/next/api/models/interfaces/LineOption.md)\[]

## Methods

### applyWorkspaceSelection()

```ts
applyWorkspaceSelection(selection): void;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:730](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L730)

Shows the profiles that the workspace saved, when they are still valid. Sets the category
without the defaults that choosing a category sets. The rest of the selection replaces those
defaults.

#### Parameters

##### selection

###### category?

[`MultiProfileCategory`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/MultiProfileCategory.md)

###### coordinates?

`string`\[]

###### fileIds?

`number`\[]

###### regionIds?

`number`\[]

###### statsTypes?

`StatsType`\[]

#### Returns

`void`

***

### dispose()

```ts
dispose(): void;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:865](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L865)

#### Returns

`void`

***

### getFormattedSpectralConfigs()

```ts
getFormattedSpectralConfigs(): SpectralConfig[];
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:86](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L86)

#### Returns

`SpectralConfig`\[]

***

### removeSelectedFileMultiMode()

```ts
removeSelectedFileMultiMode(fileId): void;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:641](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L641)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:669](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L669)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:703](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L703)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:663](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L663)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:607](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L607)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:617](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L617)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:676](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L676)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:648](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L648)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:689](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L689)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:657](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L657)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:531](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L531)

#### Parameters

##### profileCategory

[`MultiProfileCategory`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/MultiProfileCategory.md)

#### Returns

`void`
