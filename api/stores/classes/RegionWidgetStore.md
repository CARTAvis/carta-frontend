> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: RegionWidgetStore

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:11

## Extended by

- [`HistogramWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/HistogramWidgetStore.md)
- [`PvGeneratorWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/PvGeneratorWidgetStore.md)
- [`SpatialProfileWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/SpatialProfileWidgetStore.md)
- [`SpectralProfileWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/SpectralProfileWidgetStore.md)
- [`StatsWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/StatsWidgetStore.md)
- [`StokesAnalysisWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/StokesAnalysisWidgetStore.md)

## Constructors

### Constructor

```ts
new RegionWidgetStore(type): RegionWidgetStore;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:17

#### Parameters

##### type

[`RegionsType`](https://cartavis.org/carta-frontend/api/enums/enumerations/RegionsType.md)

#### Returns

`RegionWidgetStore`

## Properties

### fileId

```ts
fileId: number = ACTIVE_FILE_ID;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:13

***

### regionIdMap

```ts
regionIdMap: Map<number, number>;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:14

***

### type

```ts
type: RegionsType;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:15

## Accessors

### effectiveFrame

#### Get Signature

```ts
get effectiveFrame(): FrameStore | null | undefined;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:39

##### Returns

[`FrameStore`](https://cartavis.org/carta-frontend/api/stores/classes/FrameStore.md) | `null` | `undefined`

***

### effectiveRegion

#### Get Signature

```ts
get effectiveRegion(): RegionStore | undefined;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:93

##### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md) | `undefined`

***

### effectiveRegionId

#### Get Signature

```ts
get effectiveRegionId(): number | null;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:53

##### Returns

`number` | `null`

***

### effectiveRegionInfo

#### Get Signature

```ts
get effectiveRegionInfo(): string | undefined;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:97

##### Returns

`string` | `undefined`

***

### frameOptions

#### Get Signature

```ts
get frameOptions(): OptionProps[];
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:121

##### Returns

`OptionProps`\[]

***

### isEffectiveFrameEqualToActiveFrame

#### Get Signature

```ts
get isEffectiveFrameEqualToActiveFrame(): boolean;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:46

##### Returns

`boolean`

***

### isMatchingSelectedRegion

#### Get Signature

```ts
get isMatchingSelectedRegion(): boolean;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:108

##### Returns

`boolean`

## Methods

### clearFrameEntry()

```ts
clearFrameEntry(fileId): void;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:23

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

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:27

#### Returns

`void`

***

### setFileId()

```ts
setFileId(fileId): void;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:35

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

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:31

#### Parameters

##### fileId

`number`

##### regionId

`number`

#### Returns

`void`

***

### calculateRequirementsArray()

```ts
static calculateRequirementsArray(widgetsMap): Map<number, number[]>;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:125

#### Parameters

##### widgetsMap

`Map`\<`string`, `RegionWidgetStore`>

#### Returns

`Map`\<`number`, `number`\[]>
