> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: TileWebGLService

Defined in: services/TileWebGLService.ts:45

## Extended by

- [`PreviewWebGLService`](https://cartavis.org/carta-frontend/api/services/classes/PreviewWebGLService.md)

## Properties

### cmapTexture

```ts
cmapTexture: WebGLTexture;
```

Defined in: services/TileWebGLService.ts:49

***

### gl

```ts
readonly gl: WebGL2RenderingContext | null;
```

Defined in: services/TileWebGLService.ts:48

***

### shaderProgram

```ts
shaderProgram: WebGLProgram | null;
```

Defined in: services/TileWebGLService.ts:57

***

### shaderUniforms

```ts
shaderUniforms: ShaderUniforms;
```

Defined in: services/TileWebGLService.ts:58

***

### vertexPositionAttribute

```ts
vertexPositionAttribute: number;
```

Defined in: services/TileWebGLService.ts:54

***

### vertexPositionBuffer

```ts
vertexPositionBuffer: WebGLBuffer | null;
```

Defined in: services/TileWebGLService.ts:51

***

### vertexUVAttribute

```ts
vertexUVAttribute: number;
```

Defined in: services/TileWebGLService.ts:55

***

### vertexUVBuffer

```ts
vertexUVBuffer: WebGLBuffer | null;
```

Defined in: services/TileWebGLService.ts:52

## Accessors

### Instance

#### Get Signature

```ts
get static Instance(): TileWebGLService;
```

Defined in: services/TileWebGLService.ts:60

##### Returns

`TileWebGLService`

## Methods

### setCanvasSize()

```ts
setCanvasSize(width, height): void;
```

Defined in: services/TileWebGLService.ts:67

#### Parameters

##### width

`number`

##### height

`number`

#### Returns

`void`

***

### setCustomGradientUniforms()

```ts
setCustomGradientUniforms(hex, startHex?): void;
```

Defined in: services/TileWebGLService.ts:172

#### Parameters

##### hex

`string`

##### startHex?

`string`

#### Returns

`void`
