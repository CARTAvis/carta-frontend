> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: CatalogOnlineQueryConfigStore

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:11

## Constructors

### Constructor

```ts
new CatalogOnlineQueryConfigStore(): CatalogOnlineQueryConfigStore;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:34

#### Returns

`CatalogOnlineQueryConfigStore`

## Properties

### catalogDB

```ts
catalogDB: CatalogDatabase = CatalogDatabase.SIMBAD;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:19

***

### centerPixelCoord

```ts
centerPixelCoord: object;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:23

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

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:22

***

### coordsType

```ts
coordsType: CatalogSystemType = CatalogSystemType.ICRS;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:21

***

### isObjectQuerying

```ts
isObjectQuerying: boolean = false;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:28

***

### isPointSelectionEnabled

```ts
isPointSelectionEnabled: boolean = false;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:25

***

### isQuerying

```ts
isQuerying: boolean = false;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:18

***

### maxObject

```ts
maxObject: number = CatalogOnlineQueryConfigStore.OBJECT_SIZE;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:24

***

### objectName

```ts
objectName: string = "";
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:27

***

### radiusUnits

```ts
radiusUnits: RadiusUnits = RadiusUnits.DEGREES;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:26

***

### searchRadius

```ts
searchRadius: number = 1;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:20

***

### vizierKeyWords

```ts
vizierKeyWords: string = "";
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:32

***

### vizierResource

```ts
vizierResource: Map<string, VizierResource>;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:30

***

### vizierSelectedTableName

```ts
vizierSelectedTableName: VizierItem[] = [];
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:31

***

### MAX_OBJECTS

```ts
readonly static MAX_OBJECTS: 10000000 = 10000000;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:14

***

### MIN_OBJECTS

```ts
readonly static MIN_OBJECTS: 1 = 1;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:13

***

### OBJECT_SIZE

```ts
readonly static OBJECT_SIZE: 1000 = 1000;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:15

***

### QUERY_DEG_PRECISION

```ts
readonly static QUERY_DEG_PRECISION: "10" = "10";
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:16

## Accessors

### activeFrame

#### Get Signature

```ts
get activeFrame(): FrameStore | null;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:261

##### Returns

[`FrameStore`](https://cartavis.org/carta-frontend/api/stores/classes/FrameStore.md) | `null`

***

### canLoadVizier

#### Get Signature

```ts
get canLoadVizier(): boolean;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:275

##### Returns

`boolean`

***

### centerPixelCoordAsPoint2D

#### Get Signature

```ts
get centerPixelCoordAsPoint2D(): Point2D;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:254

##### Returns

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

***

### isObjectSearchDisabled

#### Get Signature

```ts
get isObjectSearchDisabled(): boolean;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:234

##### Returns

`boolean`

***

### maxRadius

#### Get Signature

```ts
get maxRadius(): number;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:223

##### Returns

`number`

***

### radiusAsArcm

#### Get Signature

```ts
get radiusAsArcm(): number;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:192

##### Returns

`number`

***

### radiusAsArcs

#### Get Signature

```ts
get radiusAsArcs(): number;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:207

##### Returns

`number`

***

### radiusAsDeg

#### Get Signature

```ts
get radiusAsDeg(): number;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:177

##### Returns

`number`

***

### searchRadiusInDegree

#### Get Signature

```ts
get searchRadiusInDegree(): number;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:238

##### Returns

`number`

***

### selectedVizierSource

#### Get Signature

```ts
get selectedVizierSource(): (VizierResource | undefined)[];
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:269

##### Returns

([`VizierResource`](https://cartavis.org/carta-frontend/api/utilities/index.md#vizierresource) | `undefined`)\[]

***

### shouldShowVizierResult

#### Get Signature

```ts
get shouldShowVizierResult(): boolean;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:265

##### Returns

`boolean`

***

### vizierTable

#### Get Signature

```ts
get vizierTable(): VizierItem[];
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:279

##### Returns

[`VizierItem`](https://cartavis.org/carta-frontend/api/stores/index.md#vizieritem)\[]

***

### Instance

#### Get Signature

```ts
get static Instance(): CatalogOnlineQueryConfigStore;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:55

##### Returns

`CatalogOnlineQueryConfigStore`

## Methods

### convertToDeg()

```ts
convertToDeg(
   pixelCoords, 
   system?, 
   precision?
): object;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:302

#### Parameters

##### pixelCoords

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

##### system?

[`SystemType`](https://cartavis.org/carta-frontend/api/enums/enumerations/SystemType.md)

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

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:324

#### Parameters

##### coords

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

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

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:84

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

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:122

#### Returns

`void`

***

### resetObjectName()

```ts
resetObjectName(): void;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:153

#### Returns

`void`

***

### resetSearchRadius()

```ts
resetSearchRadius(): void;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:161

#### Returns

`void`

***

### resetVizier()

```ts
resetVizier(): void;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:92

#### Returns

`void`

***

### resetVizierSelectedTable()

```ts
resetVizierSelectedTable(): void;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:88

#### Returns

`void`

***

### setCatalogDB()

```ts
setCatalogDB(db): void;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:101

#### Parameters

##### db

[`CatalogDatabase`](https://cartavis.org/carta-frontend/api/enums/enumerations/CatalogDatabase.md)

#### Returns

`void`

***

### setCoordsFormat()

```ts
setCoordsFormat(format): void;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:145

#### Parameters

##### format

[`NumberFormatType`](https://cartavis.org/carta-frontend/api/enums/enumerations/NumberFormatType.md)

#### Returns

`void`

***

### setCoordsType()

```ts
setCoordsType(type): void;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:109

#### Parameters

##### type

[`CatalogSystemType`](https://cartavis.org/carta-frontend/api/enums/enumerations/CatalogSystemType.md)

#### Returns

`void`

***

### setFrameCenter()

```ts
setFrameCenter(): void;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:62

#### Returns

`void`

***

### setMaxObjects()

```ts
setMaxObjects(size): void;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:118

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

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:149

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

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:157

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

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:126

#### Returns

`void`

***

### setQueryStatus()

```ts
setQueryStatus(isQuerying): void;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:97

#### Parameters

##### isQuerying

`boolean`

#### Returns

`void`

***

### setRadiusUnits()

```ts
setRadiusUnits(units): void;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:130

#### Parameters

##### units

[`RadiusUnits`](https://cartavis.org/carta-frontend/api/enums/enumerations/RadiusUnits.md)

#### Returns

`void`

***

### setSearchRadius()

```ts
setSearchRadius(radius): void;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:105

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

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:70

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

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:74

#### Parameters

##### resources

`Map`\<`string`, [`VizierResource`](https://cartavis.org/carta-frontend/api/utilities/index.md#vizierresource)>

#### Returns

`void`

***

### updateCenterPixelCoord()

```ts
updateCenterPixelCoord(center): void;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:113

#### Parameters

##### center

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

#### Returns

`void`

***

### updateVizierSelectedTable()

```ts
updateVizierSelectedTable(table): void;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:78

#### Parameters

##### table

[`VizierItem`](https://cartavis.org/carta-frontend/api/stores/index.md#vizieritem)

#### Returns

`void`
