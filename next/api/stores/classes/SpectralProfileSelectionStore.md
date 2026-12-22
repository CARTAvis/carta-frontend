> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: SpectralProfileSelectionStore

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:81](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L81)

## Constructors

### Constructor

```ts
new SpectralProfileSelectionStore(widgetStore, coordinate): SpectralProfileSelectionStore;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:774](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L774)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:83](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L83)

***

### selectedCoordinates

```ts
selectedCoordinates: string[] = [];
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:87](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L87)

***

### selectedFileIds

```ts
selectedFileIds: number[] = [];
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:84](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L84)

***

### selectedRegionIds

```ts
selectedRegionIds: number[] = [];
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:85](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L85)

***

### selectedStatsTypes

```ts
selectedStatsTypes: StatsType[] = [];
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:86](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L86)

## Accessors

### coordinateOptions

#### Get Signature

```ts
get coordinateOptions(): LineOption[];
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:401](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L401)

##### Returns

[`LineOption`](https://cartavis.org/carta-frontend/next/api/models/interfaces/LineOption.md)\[]

***

### effectiveRegionId

#### Get Signature

```ts
get effectiveRegionId(): number | null;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:421](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L421)

##### Returns

`number` | `null`

***

### frameOptions

#### Get Signature

```ts
get frameOptions(): LineOption[];
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:321](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L321)

##### Returns

[`LineOption`](https://cartavis.org/carta-frontend/next/api/models/interfaces/LineOption.md)\[]

***

### isCoordinatesIncludingNonIntensityUnit

#### Get Signature

```ts
get isCoordinatesIncludingNonIntensityUnit(): boolean;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:489](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L489)

##### Returns

`boolean`

***

### isCoordinatesPangleOnly

#### Get Signature

```ts
get isCoordinatesPangleOnly(): boolean;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:481](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L481)

##### Returns

`boolean`

***

### isCoordinatesPFtotalPFlinearOnly

#### Get Signature

```ts
get isCoordinatesPFtotalPFlinearOnly(): boolean;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:485](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L485)

##### Returns

`boolean`

***

### isSameCoordinatesUnit

#### Get Signature

```ts
get isSameCoordinatesUnit(): boolean;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:493](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L493)

##### Returns

`boolean`

***

### isSameStatsTypeUnit

#### Get Signature

```ts
get isSameStatsTypeUnit(): boolean;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:461](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L461)

##### Returns

`boolean`

***

### isSelectingActiveFrame

#### Get Signature

```ts
get isSelectingActiveFrame(): boolean;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:425](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L425)

##### Returns

`boolean`

***

### isSelectingActiveRegion

#### Get Signature

```ts
get isSelectingActiveRegion(): boolean;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:429](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L429)

##### Returns

`boolean`

***

### isShowingProfilesOfMultiImages

#### Get Signature

```ts
get isShowingProfilesOfMultiImages(): boolean;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:502](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L502)

##### Returns

`boolean`

***

### isSingleProfileMode

#### Get Signature

```ts
get isSingleProfileMode(): boolean;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:498](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L498)

##### Returns

`boolean`

***

### isStatsTypeFluxDensityOnly

#### Get Signature

```ts
get isStatsTypeFluxDensityOnly(): boolean;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:453](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L453)

##### Returns

`boolean`

***

### isStatsTypeSelectionAvailable

#### Get Signature

```ts
get isStatsTypeSelectionAvailable(): boolean;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:438](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L438)

##### Returns

`boolean`

***

### isStatsTypeSumSqOnly

#### Get Signature

```ts
get isStatsTypeSumSqOnly(): boolean;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:457](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L457)

##### Returns

`boolean`

***

### profileOptions

#### Get Signature

```ts
get profileOptions(): LineOption[] | undefined;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:306](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L306)

##### Returns

[`LineOption`](https://cartavis.org/carta-frontend/next/api/models/interfaces/LineOption.md)\[] | `undefined`

***

### profileOrderedKeys

#### Get Signature

```ts
get profileOrderedKeys(): LineKey[] | undefined;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:291](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L291)

##### Returns

[`LineKey`](https://cartavis.org/carta-frontend/next/api/models/index.md#linekey)\[] | `undefined`

***

### profiles

#### Get Signature

```ts
get profiles(): Profile[];
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:243](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L243)

##### Returns

`Profile`\[]

***

### profilesPlotName

#### Get Signature

```ts
get profilesPlotName(): object;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:278](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L278)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:371](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L371)

##### Returns

[`LineOption`](https://cartavis.org/carta-frontend/next/api/models/interfaces/LineOption.md)\[]

***

### selectedFrame

#### Get Signature

```ts
get selectedFrame(): FrameStore | null | undefined;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:409](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L409)

##### Returns

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md) | `null` | `undefined`

***

### selectedFrameFileId

#### Get Signature

```ts
get selectedFrameFileId(): number | undefined;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:413](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L413)

##### Returns

`number` | `undefined`

***

### selectedFrameWidgetFileId

#### Get Signature

```ts
get selectedFrameWidgetFileId(): number;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:417](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L417)

##### Returns

`number`

***

### statsTypeOptions

#### Get Signature

```ts
get statsTypeOptions(): LineOption[];
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:392](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L392)

##### Returns

[`LineOption`](https://cartavis.org/carta-frontend/next/api/models/interfaces/LineOption.md)\[]

## Methods

### applyWorkspaceSelection()

```ts
applyWorkspaceSelection(selection): void;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:744](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L744)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:855](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L855)

#### Returns

`void`

***

### getFormattedSpectralConfigs()

```ts
getFormattedSpectralConfigs(): SpectralConfig[];
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:96](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L96)

#### Returns

`SpectralConfig`\[]

***

### removeSelectedFileMultiMode()

```ts
removeSelectedFileMultiMode(fileId): void;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:653](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L653)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:681](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L681)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:717](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L717)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:675](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L675)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:619](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L619)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:629](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L629)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:688](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L688)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:660](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L660)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:701](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L701)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:669](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L669)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:543](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L543)

#### Parameters

##### profileCategory

[`MultiProfileCategory`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/MultiProfileCategory.md)

#### Returns

`void`
