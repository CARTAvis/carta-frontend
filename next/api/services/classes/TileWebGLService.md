> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: TileWebGLService

Defined in: [src/services/TileWebGLService.ts:45](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/services/TileWebGLService.ts#L45)

## Extended by

- [`PreviewWebGLService`](https://cartavis.org/carta-frontend/next/api/services/classes/PreviewWebGLService.md)

## Properties

### cmapTexture

```ts
cmapTexture: WebGLTexture;
```

Defined in: [src/services/TileWebGLService.ts:49](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/services/TileWebGLService.ts#L49)

***

### gl

```ts
readonly gl: WebGL2RenderingContext | null;
```

Defined in: [src/services/TileWebGLService.ts:48](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/services/TileWebGLService.ts#L48)

***

### shaderProgram

```ts
shaderProgram: WebGLProgram | null;
```

Defined in: [src/services/TileWebGLService.ts:57](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/services/TileWebGLService.ts#L57)

***

### shaderUniforms

```ts
shaderUniforms: ShaderUniforms;
```

Defined in: [src/services/TileWebGLService.ts:58](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/services/TileWebGLService.ts#L58)

***

### vertexPositionAttribute

```ts
vertexPositionAttribute: number;
```

Defined in: [src/services/TileWebGLService.ts:54](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/services/TileWebGLService.ts#L54)

***

### vertexPositionBuffer

```ts
vertexPositionBuffer: WebGLBuffer | null;
```

Defined in: [src/services/TileWebGLService.ts:51](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/services/TileWebGLService.ts#L51)

***

### vertexUVAttribute

```ts
vertexUVAttribute: number;
```

Defined in: [src/services/TileWebGLService.ts:55](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/services/TileWebGLService.ts#L55)

***

### vertexUVBuffer

```ts
vertexUVBuffer: WebGLBuffer | null;
```

Defined in: [src/services/TileWebGLService.ts:52](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/services/TileWebGLService.ts#L52)

## Accessors

### Instance

#### Get Signature

```ts
get static Instance(): TileWebGLService;
```

Defined in: [src/services/TileWebGLService.ts:60](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/services/TileWebGLService.ts#L60)

##### Returns

`TileWebGLService`

## Methods

### setCanvasSize()

```ts
setCanvasSize(width, height): void;
```

Defined in: [src/services/TileWebGLService.ts:67](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/services/TileWebGLService.ts#L67)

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

Defined in: [src/services/TileWebGLService.ts:172](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/services/TileWebGLService.ts#L172)

#### Parameters

##### hex

`string`

##### startHex?

`string`

#### Returns

`void`
