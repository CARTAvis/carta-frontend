> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: TileWebGLService

Defined in: [src/services/TileWebGLService.ts:44](https://github.com/CARTAvis/carta-frontend/blob/6abb45810bc3579aa057b2e9251b441e95939c48/src/services/TileWebGLService.ts#L44)

## Extended by

- [`PreviewWebGLService`](https://cartavis.org/carta-frontend/next/api/services/classes/PreviewWebGLService.md)

## Properties

### cmapTexture

```ts
cmapTexture: WebGLTexture;
```

Defined in: [src/services/TileWebGLService.ts:48](https://github.com/CARTAvis/carta-frontend/blob/6abb45810bc3579aa057b2e9251b441e95939c48/src/services/TileWebGLService.ts#L48)

***

### gl

```ts
readonly gl: WebGL2RenderingContext | null;
```

Defined in: [src/services/TileWebGLService.ts:47](https://github.com/CARTAvis/carta-frontend/blob/6abb45810bc3579aa057b2e9251b441e95939c48/src/services/TileWebGLService.ts#L47)

***

### shaderProgram

```ts
shaderProgram: WebGLProgram | null;
```

Defined in: [src/services/TileWebGLService.ts:56](https://github.com/CARTAvis/carta-frontend/blob/6abb45810bc3579aa057b2e9251b441e95939c48/src/services/TileWebGLService.ts#L56)

***

### shaderUniforms

```ts
shaderUniforms: ShaderUniforms;
```

Defined in: [src/services/TileWebGLService.ts:57](https://github.com/CARTAvis/carta-frontend/blob/6abb45810bc3579aa057b2e9251b441e95939c48/src/services/TileWebGLService.ts#L57)

***

### vertexPositionAttribute

```ts
vertexPositionAttribute: number;
```

Defined in: [src/services/TileWebGLService.ts:53](https://github.com/CARTAvis/carta-frontend/blob/6abb45810bc3579aa057b2e9251b441e95939c48/src/services/TileWebGLService.ts#L53)

***

### vertexPositionBuffer

```ts
vertexPositionBuffer: WebGLBuffer | null;
```

Defined in: [src/services/TileWebGLService.ts:50](https://github.com/CARTAvis/carta-frontend/blob/6abb45810bc3579aa057b2e9251b441e95939c48/src/services/TileWebGLService.ts#L50)

***

### vertexUVAttribute

```ts
vertexUVAttribute: number;
```

Defined in: [src/services/TileWebGLService.ts:54](https://github.com/CARTAvis/carta-frontend/blob/6abb45810bc3579aa057b2e9251b441e95939c48/src/services/TileWebGLService.ts#L54)

***

### vertexUVBuffer

```ts
vertexUVBuffer: WebGLBuffer | null;
```

Defined in: [src/services/TileWebGLService.ts:51](https://github.com/CARTAvis/carta-frontend/blob/6abb45810bc3579aa057b2e9251b441e95939c48/src/services/TileWebGLService.ts#L51)

## Accessors

### Instance

#### Get Signature

```ts
get static Instance(): TileWebGLService;
```

Defined in: [src/services/TileWebGLService.ts:59](https://github.com/CARTAvis/carta-frontend/blob/6abb45810bc3579aa057b2e9251b441e95939c48/src/services/TileWebGLService.ts#L59)

##### Returns

`TileWebGLService`

## Methods

### setCanvasSize()

```ts
setCanvasSize(width, height): void;
```

Defined in: [src/services/TileWebGLService.ts:66](https://github.com/CARTAvis/carta-frontend/blob/6abb45810bc3579aa057b2e9251b441e95939c48/src/services/TileWebGLService.ts#L66)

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

Defined in: [src/services/TileWebGLService.ts:169](https://github.com/CARTAvis/carta-frontend/blob/6abb45810bc3579aa057b2e9251b441e95939c48/src/services/TileWebGLService.ts#L169)

#### Parameters

##### hex

`string`

##### startHex?

`string`

#### Returns

`void`
