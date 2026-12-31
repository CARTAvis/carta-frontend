> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: SpectralProfileSelectionStore

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:73](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L73)

## Constructors

### Constructor

```ts
new SpectralProfileSelectionStore(widgetStore, coordinate): SpectralProfileSelectionStore;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:764](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L764)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:75](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L75)

***

### selectedCoordinates

```ts
selectedCoordinates: string[] = [];
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:79](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L79)

***

### selectedFileIds

```ts
selectedFileIds: number[] = [];
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:76](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L76)

***

### selectedRegionIds

```ts
selectedRegionIds: number[] = [];
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:77](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L77)

***

### selectedStatsTypes

```ts
selectedStatsTypes: StatsType[] = [];
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:78](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L78)

## Accessors

### coordinateOptions

#### Get Signature

```ts
get coordinateOptions(): LineOption[];
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:392](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L392)

##### Returns

[`LineOption`](https://cartavis.org/carta-frontend/next/api/models/interfaces/LineOption.md)\[]

***

### effectiveRegionId

#### Get Signature

```ts
get effectiveRegionId(): number | null;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:412](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L412)

##### Returns

`number` | `null`

***

### frameOptions

#### Get Signature

```ts
get frameOptions(): LineOption[];
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:314](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L314)

##### Returns

[`LineOption`](https://cartavis.org/carta-frontend/next/api/models/interfaces/LineOption.md)\[]

***

### isCoordinatesIncludingNonIntensityUnit

#### Get Signature

```ts
get isCoordinatesIncludingNonIntensityUnit(): boolean;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:480](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L480)

##### Returns

`boolean`

***

### isCoordinatesPangleOnly

#### Get Signature

```ts
get isCoordinatesPangleOnly(): boolean;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:472](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L472)

##### Returns

`boolean`

***

### isCoordinatesPFtotalPFlinearOnly

#### Get Signature

```ts
get isCoordinatesPFtotalPFlinearOnly(): boolean;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:476](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L476)

##### Returns

`boolean`

***

### isSameCoordinatesUnit

#### Get Signature

```ts
get isSameCoordinatesUnit(): boolean;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:484](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L484)

##### Returns

`boolean`

***

### isSameStatsTypeUnit

#### Get Signature

```ts
get isSameStatsTypeUnit(): boolean;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:452](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L452)

##### Returns

`boolean`

***

### isSelectingActiveFrame

#### Get Signature

```ts
get isSelectingActiveFrame(): boolean;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:416](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L416)

##### Returns

`boolean`

***

### isSelectingActiveRegion

#### Get Signature

```ts
get isSelectingActiveRegion(): boolean;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:420](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L420)

##### Returns

`boolean`

***

### isShowingProfilesOfMultiImages

#### Get Signature

```ts
get isShowingProfilesOfMultiImages(): boolean;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:493](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L493)

##### Returns

`boolean`

***

### isSingleProfileMode

#### Get Signature

```ts
get isSingleProfileMode(): boolean;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:489](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L489)

##### Returns

`boolean`

***

### isStatsTypeFluxDensityOnly

#### Get Signature

```ts
get isStatsTypeFluxDensityOnly(): boolean;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:444](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L444)

##### Returns

`boolean`

***

### isStatsTypeSelectionAvailable

#### Get Signature

```ts
get isStatsTypeSelectionAvailable(): boolean;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:429](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L429)

##### Returns

`boolean`

***

### isStatsTypeSumSqOnly

#### Get Signature

```ts
get isStatsTypeSumSqOnly(): boolean;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:448](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L448)

##### Returns

`boolean`

***

### profileOptions

#### Get Signature

```ts
get profileOptions(): LineOption[] | undefined;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:299](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L299)

##### Returns

[`LineOption`](https://cartavis.org/carta-frontend/next/api/models/interfaces/LineOption.md)\[] | `undefined`

***

### profileOrderedKeys

#### Get Signature

```ts
get profileOrderedKeys(): LineKey[] | undefined;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:284](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L284)

##### Returns

[`LineKey`](https://cartavis.org/carta-frontend/next/api/models/index.md#linekey)\[] | `undefined`

***

### profiles

#### Get Signature

```ts
get profiles(): Profile[];
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:235](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L235)

##### Returns

`Profile`\[]

***

### profilesPlotName

#### Get Signature

```ts
get profilesPlotName(): object;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:271](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L271)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:364](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L364)

##### Returns

[`LineOption`](https://cartavis.org/carta-frontend/next/api/models/interfaces/LineOption.md)\[]

***

### selectedFrame

#### Get Signature

```ts
get selectedFrame(): FrameStore | null | undefined;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:400](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L400)

##### Returns

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md) | `null` | `undefined`

***

### selectedFrameFileId

#### Get Signature

```ts
get selectedFrameFileId(): number | undefined;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:404](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L404)

##### Returns

`number` | `undefined`

***

### selectedFrameWidgetFileId

#### Get Signature

```ts
get selectedFrameWidgetFileId(): number;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:408](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L408)

##### Returns

`number`

***

### statsTypeOptions

#### Get Signature

```ts
get statsTypeOptions(): LineOption[];
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:385](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L385)

##### Returns

[`LineOption`](https://cartavis.org/carta-frontend/next/api/models/interfaces/LineOption.md)\[]

## Methods

### applyWorkspaceSelection()

```ts
applyWorkspaceSelection(selection): void;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:733](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L733)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:868](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L868)

#### Returns

`void`

***

### getFormattedSpectralConfigs()

```ts
getFormattedSpectralConfigs(): SpectralConfig[];
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:88](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L88)

#### Returns

`SpectralConfig`\[]

***

### removeSelectedFileMultiMode()

```ts
removeSelectedFileMultiMode(fileId): void;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:644](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L644)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:672](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L672)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:706](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L706)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:666](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L666)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:610](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L610)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:620](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L620)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:679](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L679)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:651](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L651)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:692](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L692)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:660](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L660)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts:534](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileSelectionStore.ts#L534)

#### Parameters

##### profileCategory

[`MultiProfileCategory`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/MultiProfileCategory.md)

#### Returns

`void`
