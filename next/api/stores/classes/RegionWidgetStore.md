> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: RegionWidgetStore

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:21](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L21)

## Extended by

- [`HistogramWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/HistogramWidgetStore.md)
- [`PvGeneratorWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/PvGeneratorWidgetStore.md)
- [`SpatialProfileWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/SpatialProfileWidgetStore.md)
- [`SpectralProfileWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/SpectralProfileWidgetStore.md)
- [`StatsWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/StatsWidgetStore.md)
- [`StokesAnalysisWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/StokesAnalysisWidgetStore.md)

## Constructors

### Constructor

```ts
new RegionWidgetStore(type): RegionWidgetStore;
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:29](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L29)

#### Parameters

##### type

[`RegionsType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/RegionsType.md)

#### Returns

`RegionWidgetStore`

## Properties

### fileId

```ts
fileId: number = ACTIVE_FILE_ID;
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:23](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L23)

***

### regionIdMap

```ts
regionIdMap: Map<number, number>;
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:24](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L24)

***

### type

```ts
type: RegionsType;
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:25](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L25)

## Accessors

### effectiveFrame

#### Get Signature

```ts
get effectiveFrame(): FrameStore | null | undefined;
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:118](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L118)

##### Returns

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md) | `null` | `undefined`

***

### effectiveRegion

#### Get Signature

```ts
get effectiveRegion(): RegionStore | undefined;
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:172](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L172)

##### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md) | `undefined`

***

### effectiveRegionId

#### Get Signature

```ts
get effectiveRegionId(): number | null;
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:132](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L132)

##### Returns

`number` | `null`

***

### effectiveRegionInfo

#### Get Signature

```ts
get effectiveRegionInfo(): string | undefined;
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:176](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L176)

##### Returns

`string` | `undefined`

***

### frameOptions

#### Get Signature

```ts
get frameOptions(): OptionProps[];
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:200](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L200)

##### Returns

`OptionProps`\[]

***

### isEffectiveFrameEqualToActiveFrame

#### Get Signature

```ts
get isEffectiveFrameEqualToActiveFrame(): boolean;
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:125](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L125)

##### Returns

`boolean`

***

### isMatchingSelectedRegion

#### Get Signature

```ts
get isMatchingSelectedRegion(): boolean;
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:187](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L187)

##### Returns

`boolean`

## Methods

### clearFrameEntry()

```ts
clearFrameEntry(fileId): void;
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:35](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L35)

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

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:39](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L39)

#### Returns

`void`

***

### setFileId()

```ts
setFileId(fileId): void;
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:47](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L47)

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

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:43](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L43)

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

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:204](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L204)

#### Parameters

##### widgetsMap

`Map`\<`string`, `RegionWidgetStore`>

#### Returns

`Map`\<`number`, `number`\[]>
