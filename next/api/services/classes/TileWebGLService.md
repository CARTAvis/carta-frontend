> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: TileWebGLService

Defined in: [src/services/TileWebGLService.ts:46](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/services/TileWebGLService.ts#L46)

Draws the raster tiles of all images, and the PV previews.

## Properties

### cmapTexture

```ts
cmapTexture: WebGLTexture | null = null;
```

Defined in: [src/services/TileWebGLService.ts:51](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/services/TileWebGLService.ts#L51)

The colormaps. They load after the service starts, and nothing can be drawn before that.

***

### gl

```ts
readonly gl: WebGL2RenderingContext | null;
```

Defined in: [src/services/TileWebGLService.ts:49](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/services/TileWebGLService.ts#L49)

***

### shaderProgram

```ts
shaderProgram: WebGLProgram | null;
```

Defined in: [src/services/TileWebGLService.ts:59](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/services/TileWebGLService.ts#L59)

***

### shaderUniforms

```ts
shaderUniforms: ShaderUniforms;
```

Defined in: [src/services/TileWebGLService.ts:60](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/services/TileWebGLService.ts#L60)

***

### vertexPositionAttribute

```ts
vertexPositionAttribute: number;
```

Defined in: [src/services/TileWebGLService.ts:56](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/services/TileWebGLService.ts#L56)

***

### vertexPositionBuffer

```ts
vertexPositionBuffer: WebGLBuffer | null;
```

Defined in: [src/services/TileWebGLService.ts:53](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/services/TileWebGLService.ts#L53)

***

### vertexUVAttribute

```ts
vertexUVAttribute: number;
```

Defined in: [src/services/TileWebGLService.ts:57](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/services/TileWebGLService.ts#L57)

***

### vertexUVBuffer

```ts
vertexUVBuffer: WebGLBuffer | null;
```

Defined in: [src/services/TileWebGLService.ts:54](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/services/TileWebGLService.ts#L54)

## Accessors

### Instance

#### Get Signature

```ts
get static Instance(): TileWebGLService;
```

Defined in: [src/services/TileWebGLService.ts:62](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/services/TileWebGLService.ts#L62)

##### Returns

`TileWebGLService`

## Methods

### setCanvasSize()

```ts
setCanvasSize(width, height): void;
```

Defined in: [src/services/TileWebGLService.ts:69](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/services/TileWebGLService.ts#L69)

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

Defined in: [src/services/TileWebGLService.ts:172](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/services/TileWebGLService.ts#L172)

#### Parameters

##### hex

`string`

##### startHex?

`string`

#### Returns

`void`
