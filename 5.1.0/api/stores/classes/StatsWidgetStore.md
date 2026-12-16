> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: StatsWidgetStore

Defined in: stores/Widgets/StatsWidgetStore/StatsWidgetStore.ts:8

## Extends

- [`RegionWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md)

## Constructors

### Constructor

```ts
new StatsWidgetStore(): StatsWidgetStore;
```

Defined in: stores/Widgets/StatsWidgetStore/StatsWidgetStore.ts:26

#### Returns

`StatsWidgetStore`

#### Overrides

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md).[`constructor`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md#constructor)

## Properties

### coordinate

```ts
coordinate: string;
```

Defined in: stores/Widgets/StatsWidgetStore/StatsWidgetStore.ts:9

***

### fileId

```ts
fileId: number;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:26

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md).[`fileId`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md#fileid)

***

### regionIdMap

```ts
regionIdMap: Map<number, number>;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:27

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md).[`regionIdMap`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md#regionidmap)

***

### type

```ts
type: RegionsType;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:28

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md).[`type`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md#type)

## Accessors

### effectiveFrame

#### Get Signature

```ts
get effectiveFrame(): FrameStore;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:54

##### Returns

[`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md)

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md).[`effectiveFrame`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md#effectiveframe)

***

### effectivePolarization

#### Get Signature

```ts
get effectivePolarization(): POLARIZATIONS;
```

Defined in: stores/Widgets/StatsWidgetStore/StatsWidgetStore.ts:18

##### Returns

[`POLARIZATIONS`](https://cartavis.org/carta-frontend/5.1.0/api/models/enumerations/POLARIZATIONS.md)

***

### effectiveRegion

#### Get Signature

```ts
get effectiveRegion(): RegionStore;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:108

##### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md)

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md).[`effectiveRegion`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md#effectiveregion)

***

### effectiveRegionId

#### Get Signature

```ts
get effectiveRegionId(): number;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:68

##### Returns

`number`

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md).[`effectiveRegionId`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md#effectiveregionid)

***

### effectiveRegionInfo

#### Get Signature

```ts
get effectiveRegionInfo(): string;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:112

##### Returns

`string`

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md).[`effectiveRegionInfo`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md#effectiveregioninfo)

***

### frameOptions

#### Get Signature

```ts
get frameOptions(): OptionProps[];
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:136

##### Returns

`OptionProps`\[]

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md).[`frameOptions`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md#frameoptions)

***

### isEffectiveFrameEqualToActiveFrame

#### Get Signature

```ts
get isEffectiveFrameEqualToActiveFrame(): boolean;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:61

##### Returns

`boolean`

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md).[`isEffectiveFrameEqualToActiveFrame`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md#iseffectiveframeequaltoactiveframe)

***

### matchesSelectedRegion

#### Get Signature

```ts
get matchesSelectedRegion(): boolean;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:123

##### Returns

`boolean`

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md).[`matchesSelectedRegion`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md#matchesselectedregion)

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

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md).[`clearFrameEntry`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md#clearframeentry)

***

### clearRegionMap()

```ts
clearRegionMap(): void;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:42

#### Returns

`void`

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md).[`clearRegionMap`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md#clearregionmap)

***

### setCoordinate()

```ts
setCoordinate(coordinate): void;
```

Defined in: stores/Widgets/StatsWidgetStore/StatsWidgetStore.ts:11

#### Parameters

##### coordinate

`string`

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

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md).[`setFileId`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md#setfileid)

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

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md).[`setRegionId`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md#setregionid)

***

### CalculateRequirementsArray()

```ts
static CalculateRequirementsArray(widgetsMap): Map<number, number[]>;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:140

#### Parameters

##### widgetsMap

`Map`\<`string`, [`RegionWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md)>

#### Returns

`Map`\<`number`, `number`\[]>

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md).[`CalculateRequirementsArray`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md#calculaterequirementsarray)

***

### CalculateRequirementsMap()

```ts
static CalculateRequirementsMap(widgetsMap): Map<number, Map<number, SetStatsRequirements>>;
```

Defined in: stores/Widgets/StatsWidgetStore/StatsWidgetStore.ts:32

#### Parameters

##### widgetsMap

`Map`\<`string`, `StatsWidgetStore`>

#### Returns

`Map`\<`number`, `Map`\<`number`, `SetStatsRequirements`>>

***

### DiffStatsRequirements()

```ts
static DiffStatsRequirements(originalRequirements, updatedRequirements): SetStatsRequirements[];
```

Defined in: stores/Widgets/StatsWidgetStore/StatsWidgetStore.ts:76

#### Parameters

##### originalRequirements

`Map`\<`number`, `Map`\<`number`, `SetStatsRequirements`>>

##### updatedRequirements

`Map`\<`number`, `Map`\<`number`, `SetStatsRequirements`>>

#### Returns

`SetStatsRequirements`\[]
