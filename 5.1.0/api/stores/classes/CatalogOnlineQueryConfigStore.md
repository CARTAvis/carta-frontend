> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: CatalogOnlineQueryConfigStore

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:17

## Constructors

### Constructor

```ts
new CatalogOnlineQueryConfigStore(): CatalogOnlineQueryConfigStore;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:39

#### Returns

`CatalogOnlineQueryConfigStore`

## Properties

### catalogDB

```ts
catalogDB: CatalogDatabase;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:24

***

### centerPixelCoord

```ts
centerPixelCoord: object;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:28

#### x

```ts
x: string;
```

#### y

```ts
y: string;
```

***

### coordsFormat

```ts
coordsFormat: NumberFormatType;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:27

***

### coordsType

```ts
coordsType: CatalogSystemType;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:26

***

### enablePointSelection

```ts
enablePointSelection: boolean;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:30

***

### isObjectQuerying

```ts
isObjectQuerying: boolean;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:33

***

### isQuerying

```ts
isQuerying: boolean;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:23

***

### maxObject

```ts
maxObject: number;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:29

***

### objectName

```ts
objectName: string;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:32

***

### radiusUnits

```ts
radiusUnits: RadiusUnits;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:31

***

### searchRadius

```ts
searchRadius: number;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:25

***

### vizierKeyWords

```ts
vizierKeyWords: string;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:37

***

### vizierResource

```ts
vizierResource: Map<string, VizierResource>;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:35

***

### vizierSelectedTableName

```ts
vizierSelectedTableName: VizierItem[];
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:36

***

### MAX_OBJECTS

```ts
readonly static MAX_OBJECTS: 10000000 = 10000000;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:20

***

### MIN_OBJECTS

```ts
readonly static MIN_OBJECTS: 1 = 1;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:19

***

### OBJECT_SIZE

```ts
readonly static OBJECT_SIZE: 1000 = 1000;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:21

## Accessors

### activeFrame

#### Get Signature

```ts
get activeFrame(): FrameStore;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:284

##### Returns

[`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md)

***

### centerPixelCoordAsPoint2D

#### Get Signature

```ts
get centerPixelCoordAsPoint2D(): Point2D;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:277

##### Returns

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

***

### disableObjectSearch

#### Get Signature

```ts
get disableObjectSearch(): boolean;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:257

##### Returns

`boolean`

***

### enableLoadVizier

#### Get Signature

```ts
get enableLoadVizier(): boolean;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:298

##### Returns

`boolean`

***

### maxRadius

#### Get Signature

```ts
get maxRadius(): number;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:246

##### Returns

`number`

***

### radiusAsArcm

#### Get Signature

```ts
get radiusAsArcm(): number;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:215

##### Returns

`number`

***

### radiusAsArcs

#### Get Signature

```ts
get radiusAsArcs(): number;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:230

##### Returns

`number`

***

### radiusAsDeg

#### Get Signature

```ts
get radiusAsDeg(): number;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:200

##### Returns

`number`

***

### searchRadiusInDegree

#### Get Signature

```ts
get searchRadiusInDegree(): number;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:261

##### Returns

`number`

***

### selectedVizierSource

#### Get Signature

```ts
get selectedVizierSource(): VizierResource[];
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:292

##### Returns

[`VizierResource`](https://cartavis.org/carta-frontend/5.1.0/api/utilities/index.md#vizierresource)\[]

***

### showVizierResult

#### Get Signature

```ts
get showVizierResult(): boolean;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:288

##### Returns

`boolean`

***

### vizierTable

#### Get Signature

```ts
get vizierTable(): VizierItem[];
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:302

##### Returns

[`VizierItem`](https://cartavis.org/carta-frontend/5.1.0/api/stores/index.md#vizieritem)\[]

***

### Instance

#### Get Signature

```ts
get static Instance(): CatalogOnlineQueryConfigStore;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:78

##### Returns

`CatalogOnlineQueryConfigStore`

## Methods

### convertToDeg()

```ts
convertToDeg(pixelCoords, system?): object;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:313

#### Parameters

##### pixelCoords

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

##### system?

[`SystemType`](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/SystemType.md)

#### Returns

`object`

##### x

```ts
x: string;
```

##### y

```ts
y: string;
```

***

### convertToPixel()

```ts
convertToPixel(coords): object;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:336

#### Parameters

##### coords

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

#### Returns

`object`

##### x

```ts
x: number;
```

##### y

```ts
y: number;
```

***

### removeVizierSelectedTable()

```ts
removeVizierSelectedTable(table): void;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:107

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

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:145

#### Returns

`void`

***

### resetObjectName()

```ts
resetObjectName(): void;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:176

#### Returns

`void`

***

### resetSearchRadius()

```ts
resetSearchRadius(): void;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:184

#### Returns

`void`

***

### resetVizier()

```ts
resetVizier(): void;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:115

#### Returns

`void`

***

### resetVizierSelectedTable()

```ts
resetVizierSelectedTable(): void;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:111

#### Returns

`void`

***

### setCatalogDB()

```ts
setCatalogDB(db): void;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:124

#### Parameters

##### db

[`CatalogDatabase`](https://cartavis.org/carta-frontend/5.1.0/api/services/enumerations/CatalogDatabase.md)

#### Returns

`void`

***

### setCoordsFormat()

```ts
setCoordsFormat(format): void;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:168

#### Parameters

##### format

[`NumberFormatType`](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/NumberFormatType.md)

#### Returns

`void`

***

### setCoordsType()

```ts
setCoordsType(type): void;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:132

#### Parameters

##### type

[`CatalogSystemType`](https://cartavis.org/carta-frontend/5.1.0/api/models/enumerations/CatalogSystemType.md)

#### Returns

`void`

***

### setFrameCenter()

```ts
setFrameCenter(): void;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:85

#### Returns

`void`

***

### setMaxObjects()

```ts
setMaxObjects(size): void;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:141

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

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:172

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

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:180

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

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:149

#### Returns

`void`

***

### setQueryStatus()

```ts
setQueryStatus(isQuerying): void;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:120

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

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:153

#### Parameters

##### units

[`RadiusUnits`](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/RadiusUnits.md)

#### Returns

`void`

***

### setSearchRadius()

```ts
setSearchRadius(radius): void;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:128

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

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:93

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

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:97

#### Parameters

##### resources

`Map`\<`string`, [`VizierResource`](https://cartavis.org/carta-frontend/5.1.0/api/utilities/index.md#vizierresource)>

#### Returns

`void`

***

### updateCenterPixelCoord()

```ts
updateCenterPixelCoord(center): void;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:136

#### Parameters

##### center

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

#### Returns

`void`

***

### updateVizierSelectedTable()

```ts
updateVizierSelectedTable(table): void;
```

Defined in: stores/CatalogOnlineQuery/CatalogOnlineQueryConfigStore.ts:101

#### Parameters

##### table

[`VizierItem`](https://cartavis.org/carta-frontend/5.1.0/api/stores/index.md#vizieritem)

#### Returns

`void`
