> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: CatalogOnlineQueryConfigStore

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:11](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts#L11)

## Constructors

### Constructor

```ts
new CatalogOnlineQueryConfigStore(): CatalogOnlineQueryConfigStore;
```

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:33](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts#L33)

#### Returns

`CatalogOnlineQueryConfigStore`

## Properties

### catalogDB

```ts
catalogDB: CatalogDatabase = CatalogDatabase.SIMBAD;
```

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:18](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts#L18)

***

### centerPixelCoord

```ts
centerPixelCoord: object;
```

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:22](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts#L22)

#### x

```ts
x: string | undefined;
```

#### y

```ts
y: string | undefined;
```

***

### coordsFormat

```ts
coordsFormat: NumberFormatType = NumberFormatType.Degrees;
```

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:21](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts#L21)

***

### coordsType

```ts
coordsType: CatalogSystemType = CatalogSystemType.ICRS;
```

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:20](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts#L20)

***

### isObjectQuerying

```ts
isObjectQuerying: boolean = false;
```

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:27](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts#L27)

***

### isPointSelectionEnabled

```ts
isPointSelectionEnabled: boolean = false;
```

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:24](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts#L24)

***

### maxObject

```ts
maxObject: number = CatalogOnlineQueryConfigStore.OBJECT_SIZE;
```

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:23](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts#L23)

***

### objectName

```ts
objectName: string = "";
```

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:26](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts#L26)

***

### radiusUnits

```ts
radiusUnits: RadiusUnits = RadiusUnits.DEGREES;
```

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:25](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts#L25)

***

### searchRadius

```ts
searchRadius: number = 1;
```

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:19](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts#L19)

***

### vizierKeyWords

```ts
vizierKeyWords: string = "";
```

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:31](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts#L31)

***

### vizierResource

```ts
vizierResource: Map<string, VizierResource>;
```

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:29](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts#L29)

***

### vizierSelectedTableName

```ts
vizierSelectedTableName: VizierItem[] = [];
```

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:30](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts#L30)

***

### MAX_OBJECTS

```ts
readonly static MAX_OBJECTS: 10000000 = 10000000;
```

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:14](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts#L14)

***

### MIN_OBJECTS

```ts
readonly static MIN_OBJECTS: 1 = 1;
```

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:13](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts#L13)

***

### OBJECT_SIZE

```ts
readonly static OBJECT_SIZE: 1000 = 1000;
```

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:15](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts#L15)

***

### QUERY_DEG_PRECISION

```ts
readonly static QUERY_DEG_PRECISION: "10" = "10";
```

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:16](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts#L16)

## Accessors

### activeFrame

#### Get Signature

```ts
get activeFrame(): FrameStore | null;
```

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:312](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts#L312)

##### Returns

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md) | `null`

***

### canLoadVizier

#### Get Signature

```ts
get canLoadVizier(): boolean;
```

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:326](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts#L326)

##### Returns

`boolean`

***

### centerPixelCoordAsPoint2D

#### Get Signature

```ts
get centerPixelCoordAsPoint2D(): Point2D;
```

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:305](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts#L305)

##### Returns

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

***

### isObjectSearchDisabled

#### Get Signature

```ts
get isObjectSearchDisabled(): boolean;
```

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:283](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts#L283)

##### Returns

`boolean`

***

### maxRadius

#### Get Signature

```ts
get maxRadius(): number;
```

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:279](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts#L279)

##### Returns

`number`

***

### searchRadiusInDegree

#### Get Signature

```ts
get searchRadiusInDegree(): number;
```

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:288](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts#L288)

The largest distance on the sky from the center of the view to its corners and to the middle of its edges.

##### Returns

`number`

***

### selectedVizierSource

#### Get Signature

```ts
get selectedVizierSource(): (VizierResource | undefined)[];
```

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:320](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts#L320)

##### Returns

([`VizierResource`](https://cartavis.org/carta-frontend/next/api/utilities/index.md#vizierresource) | `undefined`)\[]

***

### shouldShowVizierResult

#### Get Signature

```ts
get shouldShowVizierResult(): boolean;
```

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:316](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts#L316)

##### Returns

`boolean`

***

### vizierTable

#### Get Signature

```ts
get vizierTable(): VizierItem[];
```

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:330](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts#L330)

##### Returns

[`VizierItem`](https://cartavis.org/carta-frontend/next/api/stores/index.md#vizieritem)\[]

***

### Instance

#### Get Signature

```ts
get static Instance(): CatalogOnlineQueryConfigStore;
```

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:54](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts#L54)

##### Returns

`CatalogOnlineQueryConfigStore`

## Methods

### applyWorkspaceConfig()

```ts
applyWorkspaceConfig(config): void;
```

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:121](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts#L121)

Applies the fields that a workspace saved. A value that is not valid keeps the value of the
session. Apply them after the image in front is chosen and the cursor is frozen. Both of these
move the center of the dialog.

#### Parameters

##### config

[`WorkspaceOnlineCatalogQuery`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceOnlineCatalogQuery.md)

#### Returns

`void`

***

### convertToDeg()

```ts
convertToDeg(
   pixelCoords, 
   system?, 
   precision?
): object;
```

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:354](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts#L354)

Converts an image coordinate to degrees. x and y are undefined for a point with no world coordinate, such as outside the sky.

#### Parameters

##### pixelCoords

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

##### system?

[`SystemType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/SystemType.md)

##### precision?

`string`

#### Returns

`object`

##### x

```ts
x: string | undefined;
```

##### y

```ts
y: string | undefined;
```

***

### convertToPixel()

```ts
convertToPixel(coords, precision?): 
  | {
  x: number | undefined;
  y: number | undefined;
}
  | null;
```

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:379](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts#L379)

#### Parameters

##### coords

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

##### precision?

`string`

#### Returns

\| \{
`x`: `number` | `undefined`;
`y`: `number` | `undefined`;
}
\| `null`

***

### removeVizierSelectedTable()

```ts
removeVizierSelectedTable(table): void;
```

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:206](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts#L206)

#### Parameters

##### table

`string`

#### Returns

`void`

***

### resetMaxObjects()

```ts
resetMaxObjects(): void;
```

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:244](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts#L244)

#### Returns

`void`

***

### resetObjectName()

```ts
resetObjectName(): void;
```

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:265](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts#L265)

#### Returns

`void`

***

### resetSearchRadius()

```ts
resetSearchRadius(): void;
```

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:273](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts#L273)

#### Returns

`void`

***

### resetVizier()

```ts
resetVizier(): void;
```

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:214](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts#L214)

#### Returns

`void`

***

### resetVizierSelectedTable()

```ts
resetVizierSelectedTable(): void;
```

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:210](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts#L210)

#### Returns

`void`

***

### resetWorkspaceConfig()

```ts
resetWorkspaceConfig(): void;
```

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:161](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts#L161)

Sets the fields back to the defaults, as for a workspace that saved none. The center and the
radius come from the image in front. Without an image in front, the center is empty.

#### Returns

`void`

***

### setCatalogDB()

```ts
setCatalogDB(db): void;
```

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:219](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts#L219)

#### Parameters

##### db

[`CatalogDatabase`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/CatalogDatabase.md)

#### Returns

`void`

***

### setCoordsFormat()

```ts
setCoordsFormat(format): void;
```

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:257](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts#L257)

#### Parameters

##### format

[`NumberFormatType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/NumberFormatType.md)

#### Returns

`void`

***

### setCoordsType()

```ts
setCoordsType(type): void;
```

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:227](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts#L227)

#### Parameters

##### type

[`CatalogSystemType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/CatalogSystemType.md)

#### Returns

`void`

***

### setFrameCenter()

```ts
setFrameCenter(): void;
```

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:176](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts#L176)

#### Returns

`void`

***

### setMaxObjects()

```ts
setMaxObjects(size): void;
```

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:237](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts#L237)

Sets the maximum number of objects. A cleared input gives NaN, which keeps the number as it is.

#### Parameters

##### size

`number`

#### Returns

`void`

***

### setObjectName()

```ts
setObjectName(object): void;
```

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:261](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts#L261)

#### Parameters

##### object

`string`

#### Returns

`void`

***

### setObjectQueryStatus()

```ts
setObjectQueryStatus(isQuerying): void;
```

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:269](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts#L269)

#### Parameters

##### isQuerying

`boolean`

#### Returns

`void`

***

### setPointSelection()

```ts
setPointSelection(): void;
```

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:248](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts#L248)

#### Returns

`void`

***

### setRadiusUnits()

```ts
setRadiusUnits(units): void;
```

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:252](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts#L252)

#### Parameters

##### units

[`RadiusUnits`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/RadiusUnits.md)

#### Returns

`void`

***

### setSearchRadius()

```ts
setSearchRadius(radius): void;
```

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:223](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts#L223)

#### Parameters

##### radius

`number`

#### Returns

`void`

***

### setVizierKeyWords()

```ts
setVizierKeyWords(keyWords): void;
```

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:184](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts#L184)

#### Parameters

##### keyWords

`string`

#### Returns

`void`

***

### setVizierQueryResult()

```ts
setVizierQueryResult(resources): void;
```

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:188](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts#L188)

#### Parameters

##### resources

`Map`\<`string`, [`VizierResource`](https://cartavis.org/carta-frontend/next/api/utilities/index.md#vizierresource)>

#### Returns

`void`

***

### toggleVizierSelectedTable()

```ts
toggleVizierSelectedTable(table): void;
```

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:198](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts#L198)

#### Parameters

##### table

[`VizierItem`](https://cartavis.org/carta-frontend/next/api/stores/index.md#vizieritem)

#### Returns

`void`

***

### toWorkspaceConfig()

```ts
toWorkspaceConfig(): WorkspaceOnlineCatalogQuery;
```

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:62](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts#L62)

Returns the fields of the dialog, and the list of VizieR tables, that a workspace saves.

#### Returns

[`WorkspaceOnlineCatalogQuery`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceOnlineCatalogQuery.md)

***

### updateCenterPixelCoord()

```ts
updateCenterPixelCoord(center): void;
```

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:231](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts#L231)

#### Parameters

##### center

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

#### Returns

`void`

***

### updateVizierSelectedTable()

```ts
updateVizierSelectedTable(table): void;
```

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:192](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts#L192)

#### Parameters

##### table

[`VizierItem`](https://cartavis.org/carta-frontend/next/api/stores/index.md#vizieritem)

#### Returns

`void`
