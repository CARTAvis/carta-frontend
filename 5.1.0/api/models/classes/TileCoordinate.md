> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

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

### AddFileIdAndChannel()

```ts
static AddFileIdAndChannel(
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

### Decode()

```ts
static Decode(encodedCoordinate): TileCoordinate;
```

Defined in: models/Tile/TileCoordinate.ts:50

#### Parameters

##### encodedCoordinate

`number`

#### Returns

`TileCoordinate`

***

### Encode()

```ts
static Encode(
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

### EncodeCoordinate()

```ts
static EncodeCoordinate(coordinate): number;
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

### GetChannel()

```ts
static GetChannel(encodedCoordinateWithFileIdAndChannel): number;
```

Defined in: models/Tile/TileCoordinate.ts:66

#### Parameters

##### encodedCoordinateWithFileIdAndChannel

`bigint`

#### Returns

`number`

***

### GetFileId()

```ts
static GetFileId(encodedCoordinateWithFileIdAndChannel): number;
```

Defined in: models/Tile/TileCoordinate.ts:62

#### Parameters

##### encodedCoordinateWithFileIdAndChannel

`bigint`

#### Returns

`number`

***

### GetLayer()

```ts
static GetLayer(encodedCoordinate): number;
```

Defined in: models/Tile/TileCoordinate.ts:58

#### Parameters

##### encodedCoordinate

`number`

#### Returns

`number`

***

### RemoveFileIdAndChannel()

```ts
static RemoveFileIdAndChannel(encodedCoordinateWithFileIdAndChannel): number;
```

Defined in: models/Tile/TileCoordinate.ts:30

#### Parameters

##### encodedCoordinateWithFileIdAndChannel

`bigint`

#### Returns

`number`
