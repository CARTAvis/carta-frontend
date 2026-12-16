> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: TileCache

Defined in: [src/models/Tile/TileCache.ts:1](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Tile/TileCache.ts#L1)

## Constructors

### Constructor

```ts
new TileCache(): TileCache;
```

#### Returns

`TileCache`

## Properties

### GPU_DEFAULT

```ts
readonly static GPU_DEFAULT: 1024 = 1024;
```

Defined in: [src/models/Tile/TileCache.ts:5](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Tile/TileCache.ts#L5)

***

### GPU_MAX

```ts
readonly static GPU_MAX: 8192 = 8192;
```

Defined in: [src/models/Tile/TileCache.ts:3](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Tile/TileCache.ts#L3)

***

### GPU_MIN

```ts
readonly static GPU_MIN: 1024 = 1024;
```

Defined in: [src/models/Tile/TileCache.ts:2](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Tile/TileCache.ts#L2)

***

### GPU_STEP

```ts
readonly static GPU_STEP: 256 = 256;
```

Defined in: [src/models/Tile/TileCache.ts:4](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Tile/TileCache.ts#L4)

***

### SYSTEM_DEFAULT

```ts
readonly static SYSTEM_DEFAULT: 4096 = 4096;
```

Defined in: [src/models/Tile/TileCache.ts:10](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Tile/TileCache.ts#L10)

***

### SYSTEM_MAX

```ts
readonly static SYSTEM_MAX: 16384 = 16384;
```

Defined in: [src/models/Tile/TileCache.ts:8](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Tile/TileCache.ts#L8)

***

### SYSTEM_MIN

```ts
readonly static SYSTEM_MIN: 1024 = 1024;
```

Defined in: [src/models/Tile/TileCache.ts:7](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Tile/TileCache.ts#L7)

***

### SYSTEM_STEP

```ts
readonly static SYSTEM_STEP: 256 = 256;
```

Defined in: [src/models/Tile/TileCache.ts:9](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Tile/TileCache.ts#L9)

## Methods

### isGPUTileCacheValid()

```ts
static isGPUTileCacheValid(value): boolean;
```

Defined in: [src/models/Tile/TileCache.ts:12](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Tile/TileCache.ts#L12)

#### Parameters

##### value

`number`

#### Returns

`boolean`

***

### isSystemTileCacheValid()

```ts
static isSystemTileCacheValid(value): boolean;
```

Defined in: [src/models/Tile/TileCache.ts:16](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Tile/TileCache.ts#L16)

#### Parameters

##### value

`number`

#### Returns

`boolean`
