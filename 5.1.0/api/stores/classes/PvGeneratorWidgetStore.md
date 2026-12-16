> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: PvGeneratorWidgetStore

Defined in: stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:18

## Extends

- [`RegionWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md)

## Constructors

### Constructor

```ts
new PvGeneratorWidgetStore(): PvGeneratorWidgetStore;
```

Defined in: stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:203

#### Returns

`PvGeneratorWidgetStore`

#### Overrides

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md).[`constructor`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md#constructor)

## Properties

### fileId

```ts
fileId: number;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:26

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md).[`fileId`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md#fileid)

***

### keep

```ts
keep: boolean;
```

Defined in: stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:21

***

### previewFrame

```ts
previewFrame: FrameStore;
```

Defined in: stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:26

***

### previewFullViewHeight

```ts
previewFullViewHeight: number = 1;
```

Defined in: stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:29

***

### previewFullViewWidth

```ts
previewFullViewWidth: number = 1;
```

Defined in: stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:28

***

### previewRegionId

```ts
previewRegionId: number;
```

Defined in: stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:25

***

### pvCutRegionId

```ts
pvCutRegionId: number;
```

Defined in: stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:27

***

### range

```ts
range: IIntBounds;
```

Defined in: stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:22

***

### regionIdMap

```ts
regionIdMap: Map<number, number>;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:27

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md).[`regionIdMap`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md#regionidmap)

***

### reverse

```ts
reverse: boolean;
```

Defined in: stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:20

***

### type

```ts
type: RegionsType;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:28

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md).[`type`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md#type)

***

### width

```ts
width: number;
```

Defined in: stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:19

***

### xyRebin

```ts
xyRebin: number = 1;
```

Defined in: stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:23

***

### zRebin

```ts
zRebin: number = 1;
```

Defined in: stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:24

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

### effectivePreviewRegionId

#### Get Signature

```ts
get effectivePreviewRegionId(): number;
```

Defined in: stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:69

##### Returns

`number`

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

***

### previewRegionOptions

#### Get Signature

```ts
get previewRegionOptions(): OptionProps[];
```

Defined in: stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:50

##### Returns

`OptionProps`\[]

***

### regionOptions

#### Get Signature

```ts
get regionOptions(): OptionProps[];
```

Defined in: stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:31

##### Returns

`OptionProps`\[]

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

### onResizePreviewWidget()

```ts
onResizePreviewWidget(width, height): void;
```

Defined in: stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:195

#### Parameters

##### width

`number`

##### height

`number`

#### Returns

`void`

***

### removePreviewFrame()

```ts
removePreviewFrame(id): void;
```

Defined in: stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:189

#### Parameters

##### id

`number`

#### Returns

`void`

***

### requestingPVCancelled()

```ts
requestingPVCancelled(pvGeneratorId): () => void;
```

Defined in: stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:132

#### Parameters

##### pvGeneratorId

`string`

#### Returns

() => `void`

***

### requestPV()

```ts
requestPV(preview?, pvGeneratorId?): void;
```

Defined in: stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:79

#### Parameters

##### preview?

`boolean` = `false`

##### pvGeneratorId?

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

### setKeep()

```ts
setKeep(bool): void;
```

Defined in: stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:159

#### Parameters

##### bool

`boolean`

#### Returns

`void`

***

### setPreviewFrame()

```ts
setPreviewFrame(frame): void;
```

Defined in: stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:181

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md)

#### Returns

`void`

***

### setPreviewRegionId()

```ts
setPreviewRegionId(regionId): void;
```

Defined in: stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:177

#### Parameters

##### regionId

`number`

#### Returns

`void`

***

### setPvCutRegionId()

```ts
setPvCutRegionId(regionId): void;
```

Defined in: stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:185

#### Parameters

##### regionId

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

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md).[`setRegionId`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md#setregionid)

***

### setReverse()

```ts
setReverse(bool): void;
```

Defined in: stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:154

#### Parameters

##### bool

`boolean`

#### Returns

`void`

***

### setSpectralCoordinate()

```ts
setSpectralCoordinate(coordStr): void;
```

Defined in: stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:142

#### Parameters

##### coordStr

`string`

#### Returns

`void`

***

### setSpectralRange()

```ts
setSpectralRange(range): void;
```

Defined in: stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:163

#### Parameters

##### range

`IIntBounds`

#### Returns

`void`

***

### setSpectralSystem()

```ts
setSpectralSystem(specsys): void;
```

Defined in: stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:146

#### Parameters

##### specsys

[`SpectralSystem`](https://cartavis.org/carta-frontend/5.1.0/api/models/enumerations/SpectralSystem.md)

#### Returns

`void`

***

### setWidth()

```ts
setWidth(val): void;
```

Defined in: stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:150

#### Parameters

##### val

`number`

#### Returns

`void`

***

### setXYRebin()

```ts
setXYRebin(val): void;
```

Defined in: stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:169

#### Parameters

##### val

`number`

#### Returns

`void`

***

### setZRebin()

```ts
setZRebin(val): void;
```

Defined in: stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:173

#### Parameters

##### val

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

`Map`\<`string`, [`RegionWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md)>

#### Returns

`Map`\<`number`, `number`\[]>

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md).[`CalculateRequirementsArray`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md#calculaterequirementsarray)
