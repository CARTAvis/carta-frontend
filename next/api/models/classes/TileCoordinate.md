> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: TileCoordinate

Defined in: [src/models/Tile/TileCoordinate.ts:1](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Tile/TileCoordinate.ts#L1)

## Constructors

### Constructor

```ts
new TileCoordinate(
   x, 
   y, 
   layer
): TileCoordinate;
```

Defined in: [src/models/Tile/TileCoordinate.ts:9](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Tile/TileCoordinate.ts#L9)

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

Defined in: [src/models/Tile/TileCoordinate.ts:5](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Tile/TileCoordinate.ts#L5)

***

### x

```ts
x: number;
```

Defined in: [src/models/Tile/TileCoordinate.ts:6](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Tile/TileCoordinate.ts#L6)

***

### y

```ts
y: number;
```

Defined in: [src/models/Tile/TileCoordinate.ts:7](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Tile/TileCoordinate.ts#L7)

## Methods

### encode()

```ts
encode(): number;
```

Defined in: [src/models/Tile/TileCoordinate.ts:15](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Tile/TileCoordinate.ts#L15)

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

Defined in: [src/models/Tile/TileCoordinate.ts:26](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Tile/TileCoordinate.ts#L26)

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

Defined in: [src/models/Tile/TileCoordinate.ts:50](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Tile/TileCoordinate.ts#L50)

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

Defined in: [src/models/Tile/TileCoordinate.ts:38](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Tile/TileCoordinate.ts#L38)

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

Defined in: [src/models/Tile/TileCoordinate.ts:19](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Tile/TileCoordinate.ts#L19)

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

Defined in: [src/models/Tile/TileCoordinate.ts:66](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Tile/TileCoordinate.ts#L66)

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

Defined in: [src/models/Tile/TileCoordinate.ts:62](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Tile/TileCoordinate.ts#L62)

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

Defined in: [src/models/Tile/TileCoordinate.ts:58](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Tile/TileCoordinate.ts#L58)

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

Defined in: [src/models/Tile/TileCoordinate.ts:30](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Tile/TileCoordinate.ts#L30)

#### Parameters

##### encodedCoordinateWithFileIdAndChannel

`bigint`

#### Returns

`number`
