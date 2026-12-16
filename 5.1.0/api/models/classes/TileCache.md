> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: TileCache

Defined in: models/Tile/TileCache.ts:1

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

Defined in: models/Tile/TileCache.ts:5

***

### GPU_MAX

```ts
readonly static GPU_MAX: 8192 = 8192;
```

Defined in: models/Tile/TileCache.ts:3

***

### GPU_MIN

```ts
readonly static GPU_MIN: 1024 = 1024;
```

Defined in: models/Tile/TileCache.ts:2

***

### GPU_STEP

```ts
readonly static GPU_STEP: 256 = 256;
```

Defined in: models/Tile/TileCache.ts:4

***

### SYSTEM_DEFAULT

```ts
readonly static SYSTEM_DEFAULT: 4096 = 4096;
```

Defined in: models/Tile/TileCache.ts:10

***

### SYSTEM_MAX

```ts
readonly static SYSTEM_MAX: 16384 = 16384;
```

Defined in: models/Tile/TileCache.ts:8

***

### SYSTEM_MIN

```ts
readonly static SYSTEM_MIN: 1024 = 1024;
```

Defined in: models/Tile/TileCache.ts:7

***

### SYSTEM_STEP

```ts
readonly static SYSTEM_STEP: 256 = 256;
```

Defined in: models/Tile/TileCache.ts:9

## Methods

### isGPUTileCacheValid()

```ts
static isGPUTileCacheValid(value): boolean;
```

Defined in: models/Tile/TileCache.ts:12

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

Defined in: models/Tile/TileCache.ts:16

#### Parameters

##### value

`number`

#### Returns

`boolean`
