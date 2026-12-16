> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: RegionWidgetStore

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:24

## Extended by

- [`HistogramWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/HistogramWidgetStore.md)
- [`PvGeneratorWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/PvGeneratorWidgetStore.md)
- [`SpatialProfileWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/SpatialProfileWidgetStore.md)
- [`SpectralProfileWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/SpectralProfileWidgetStore.md)
- [`StatsWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/StatsWidgetStore.md)
- [`StokesAnalysisWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/StokesAnalysisWidgetStore.md)

## Constructors

### Constructor

```ts
new RegionWidgetStore(type): RegionWidgetStore;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:30

#### Parameters

##### type

[`RegionsType`](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/RegionsType.md)

#### Returns

`RegionWidgetStore`

## Properties

### fileId

```ts
fileId: number;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:26

***

### regionIdMap

```ts
regionIdMap: Map<number, number>;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:27

***

### type

```ts
type: RegionsType;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:28

## Accessors

### effectiveFrame

#### Get Signature

```ts
get effectiveFrame(): FrameStore;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:54

##### Returns

[`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md)

***

### effectiveRegion

#### Get Signature

```ts
get effectiveRegion(): RegionStore;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:108

##### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md)

***

### effectiveRegionId

#### Get Signature

```ts
get effectiveRegionId(): number;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:68

##### Returns

`number`

***

### effectiveRegionInfo

#### Get Signature

```ts
get effectiveRegionInfo(): string;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:112

##### Returns

`string`

***

### frameOptions

#### Get Signature

```ts
get frameOptions(): OptionProps[];
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:136

##### Returns

`OptionProps`\[]

***

### isEffectiveFrameEqualToActiveFrame

#### Get Signature

```ts
get isEffectiveFrameEqualToActiveFrame(): boolean;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:61

##### Returns

`boolean`

***

### matchesSelectedRegion

#### Get Signature

```ts
get matchesSelectedRegion(): boolean;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:123

##### Returns

`boolean`

## Methods

### clearFrameEntry()

```ts
clearFrameEntry(fileId): void;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:38

#### Parameters

##### fileId

`number`

#### Returns

`void`

***

### clearRegionMap()

```ts
clearRegionMap(): void;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:42

#### Returns

`void`

***

### setFileId()

```ts
setFileId(fileId): void;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:50

#### Parameters

##### fileId

`number`

#### Returns

`void`

***

### setRegionId()

```ts
setRegionId(fileId, regionId): void;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:46

#### Parameters

##### fileId

`number`

##### regionId

`number`

#### Returns

`void`

***

### CalculateRequirementsArray()

```ts
static CalculateRequirementsArray(widgetsMap): Map<number, number[]>;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:140

#### Parameters

##### widgetsMap

`Map`\<`string`, `RegionWidgetStore`>

#### Returns

`Map`\<`number`, `number`\[]>
