> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: PvGeneratorWidgetStore

Defined in: stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:13

## Extends

- [`RegionWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md)

## Constructors

### Constructor

```ts
new PvGeneratorWidgetStore(): PvGeneratorWidgetStore;
```

Defined in: stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:204

#### Returns

`PvGeneratorWidgetStore`

#### Overrides

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md).[`constructor`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md#constructor)

## Properties

### fileId

```ts
fileId: number = ACTIVE_FILE_ID;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:13

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md).[`fileId`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md#fileid)

***

### isReverse

```ts
isReverse: boolean = PreferenceStore.Instance.isPVAxesOrderReverse;
```

Defined in: stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:15

***

### previewFrame

```ts
previewFrame: FrameStore | null = null;
```

Defined in: stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:21

***

### previewFullViewHeight

```ts
previewFullViewHeight: number = 1;
```

Defined in: stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:24

***

### previewFullViewWidth

```ts
previewFullViewWidth: number = 1;
```

Defined in: stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:23

***

### previewRegionId

```ts
previewRegionId: number = RegionId.NONE;
```

Defined in: stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:20

***

### pvCutRegionId

```ts
pvCutRegionId: number | null = null;
```

Defined in: stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:22

***

### range

```ts
range: IIntBounds;
```

Defined in: stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:17

***

### regionIdMap

```ts
regionIdMap: Map<number, number>;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:14

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md).[`regionIdMap`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md#regionidmap)

***

### shouldKeep

```ts
shouldKeep: boolean = false;
```

Defined in: stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:16

***

### type

```ts
type: RegionsType;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:15

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md).[`type`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md#type)

***

### width

```ts
width: number = 3;
```

Defined in: stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:14

***

### xyRebin

```ts
xyRebin: number = 1;
```

Defined in: stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:18

***

### zRebin

```ts
zRebin: number = 1;
```

Defined in: stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:19

## Accessors

### effectiveFrame

#### Get Signature

```ts
get effectiveFrame(): FrameStore | null | undefined;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:39

##### Returns

[`FrameStore`](https://cartavis.org/carta-frontend/api/stores/classes/FrameStore.md) | `null` | `undefined`

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md).[`effectiveFrame`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md#effectiveframe)

***

### effectivePreviewRegionId

#### Get Signature

```ts
get effectivePreviewRegionId(): number;
```

Defined in: stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:66

##### Returns

`number`

***

### effectiveRegion

#### Get Signature

```ts
get effectiveRegion(): RegionStore | undefined;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:93

##### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md) | `undefined`

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md).[`effectiveRegion`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md#effectiveregion)

***

### effectiveRegionId

#### Get Signature

```ts
get effectiveRegionId(): number | null;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:53

##### Returns

`number` | `null`

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md).[`effectiveRegionId`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md#effectiveregionid)

***

### effectiveRegionInfo

#### Get Signature

```ts
get effectiveRegionInfo(): string | undefined;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:97

##### Returns

`string` | `undefined`

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md).[`effectiveRegionInfo`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md#effectiveregioninfo)

***

### frameOptions

#### Get Signature

```ts
get frameOptions(): OptionProps[];
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:121

##### Returns

`OptionProps`\[]

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md).[`frameOptions`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md#frameoptions)

***

### isEffectiveFrameEqualToActiveFrame

#### Get Signature

```ts
get isEffectiveFrameEqualToActiveFrame(): boolean;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:46

##### Returns

`boolean`

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md).[`isEffectiveFrameEqualToActiveFrame`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md#iseffectiveframeequaltoactiveframe)

***

### isMatchingSelectedRegion

#### Get Signature

```ts
get isMatchingSelectedRegion(): boolean;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:108

##### Returns

`boolean`

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md).[`isMatchingSelectedRegion`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md#ismatchingselectedregion)

***

### previewRegionOptions

#### Get Signature

```ts
get previewRegionOptions(): OptionProps[];
```

Defined in: stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:47

##### Returns

`OptionProps`\[]

***

### regionOptions

#### Get Signature

```ts
get regionOptions(): OptionProps[];
```

Defined in: stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:28

##### Returns

`OptionProps`\[]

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

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md).[`clearFrameEntry`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md#clearframeentry)

***

### clearRegionMap()

```ts
clearRegionMap(): void;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:27

#### Returns

`void`

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md).[`clearRegionMap`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md#clearregionmap)

***

### dispose()

```ts
dispose(): void;
```

Defined in: stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:222

#### Returns

`void`

***

### onResizePreviewWidget()

```ts
onResizePreviewWidget(width, height): void;
```

Defined in: stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:196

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

Defined in: stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:190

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

Defined in: stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:133

#### Parameters

##### pvGeneratorId

`string`

#### Returns

() => `void`

***

### requestPV()

```ts
requestPV(isPreview?, pvGeneratorId?): void;
```

Defined in: stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:76

#### Parameters

##### isPreview?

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

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:35

#### Parameters

##### fileId

`number`

#### Returns

`void`

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md).[`setFileId`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md#setfileid)

***

### setKeep()

```ts
setKeep(shouldKeep): void;
```

Defined in: stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:160

#### Parameters

##### shouldKeep

`boolean`

#### Returns

`void`

***

### setPreviewFrame()

```ts
setPreviewFrame(frame): void;
```

Defined in: stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:182

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/api/stores/classes/FrameStore.md) | `null`

#### Returns

`void`

***

### setPreviewRegionId()

```ts
setPreviewRegionId(regionId): void;
```

Defined in: stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:178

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

Defined in: stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:186

#### Parameters

##### regionId

`number` | `null`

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

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md).[`setRegionId`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md#setregionid)

***

### setReverse()

```ts
setReverse(isReverse): void;
```

Defined in: stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:155

#### Parameters

##### isReverse

`boolean`

#### Returns

`void`

***

### setSpectralCoordinate()

```ts
setSpectralCoordinate(coordStr): void;
```

Defined in: stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:143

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

Defined in: stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:164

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

Defined in: stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:147

#### Parameters

##### specsys

[`SpectralSystem`](https://cartavis.org/carta-frontend/api/enums/enumerations/SpectralSystem.md)

#### Returns

`void`

***

### setWidth()

```ts
setWidth(val): void;
```

Defined in: stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:151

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

Defined in: stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:170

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

Defined in: stores/Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts:174

#### Parameters

##### val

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

`Map`\<`string`, [`RegionWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md)>

#### Returns

`Map`\<`number`, `number`\[]>

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md).[`calculateRequirementsArray`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md#calculaterequirementsarray)
