> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: TileCoordinate

Defined in: models/Tile/TileCoordinate.ts:1

## Constructors

### Constructor

```ts
new TileCoordinate(
   x, 
   y, 
   layer
): TileCoordinate;
```

Defined in: models/Tile/TileCoordinate.ts:9

#### Parameters

##### x

`number`

##### y

`number`

##### layer

`number`

#### Returns

`TileCoordinate`

## Properties

### layer

```ts
layer: number;
```

Defined in: models/Tile/TileCoordinate.ts:5

***

### x

```ts
x: number;
```

Defined in: models/Tile/TileCoordinate.ts:6

***

### y

```ts
y: number;
```

Defined in: models/Tile/TileCoordinate.ts:7

## Methods

### encode()

```ts
encode(): number;
```

Defined in: models/Tile/TileCoordinate.ts:15

#### Returns

`number`

***

### addFileIdAndChannel()

```ts
static addFileIdAndChannel(
   encodedCoordinate, 
   fileId, 
   channel
): bigint;
```

Defined in: models/Tile/TileCoordinate.ts:26

#### Parameters

##### encodedCoordinate

`number`

##### fileId

`number`

##### channel

`number`

#### Returns

`bigint`

***

### decode()

```ts
static decode(encodedCoordinate): TileCoordinate;
```

Defined in: models/Tile/TileCoordinate.ts:50

#### Parameters

##### encodedCoordinate

`number`

#### Returns

`TileCoordinate`

***

### encode()

```ts
static encode(
   x, 
   y, 
   layer
): number;
```

Defined in: models/Tile/TileCoordinate.ts:38

#### Parameters

##### x

`number`

##### y

`number`

##### layer

`number`

#### Returns

`number`

***

### encodeCoordinate()

```ts
static encodeCoordinate(coordinate): number;
```

Defined in: models/Tile/TileCoordinate.ts:19

#### Parameters

##### coordinate

###### layer

`number`

###### x

`number`

###### y

`number`

#### Returns

`number`

***

### getChannel()

```ts
static getChannel(encodedCoordinateWithFileIdAndChannel): number;
```

Defined in: models/Tile/TileCoordinate.ts:66

#### Parameters

##### encodedCoordinateWithFileIdAndChannel

`bigint`

#### Returns

`number`

***

### getFileId()

```ts
static getFileId(encodedCoordinateWithFileIdAndChannel): number;
```

Defined in: models/Tile/TileCoordinate.ts:62

#### Parameters

##### encodedCoordinateWithFileIdAndChannel

`bigint`

#### Returns

`number`

***

### getLayer()

```ts
static getLayer(encodedCoordinate): number;
```

Defined in: models/Tile/TileCoordinate.ts:58

#### Parameters

##### encodedCoordinate

`number`

#### Returns

`number`

***

### removeFileIdAndChannel()

```ts
static removeFileIdAndChannel(encodedCoordinateWithFileIdAndChannel): number;
```

Defined in: models/Tile/TileCoordinate.ts:30

#### Parameters

##### encodedCoordinateWithFileIdAndChannel

`bigint`

#### Returns

`number`
