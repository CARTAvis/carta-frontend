> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: PreviewWebGLService

Defined in: [src/services/TileWebGLService.ts:194](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/services/TileWebGLService.ts#L194)

## Extends

- [`TileWebGLService`](https://cartavis.org/carta-frontend/next/api/services/classes/TileWebGLService.md)

## Properties

### cmapTexture

```ts
cmapTexture: WebGLTexture;
```

Defined in: [src/services/TileWebGLService.ts:49](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/services/TileWebGLService.ts#L49)

#### Inherited from

[`TileWebGLService`](https://cartavis.org/carta-frontend/next/api/services/classes/TileWebGLService.md).[`cmapTexture`](https://cartavis.org/carta-frontend/next/api/services/classes/TileWebGLService.md#cmaptexture)

***

### gl

```ts
readonly gl: WebGL2RenderingContext | null;
```

Defined in: [src/services/TileWebGLService.ts:48](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/services/TileWebGLService.ts#L48)

#### Inherited from

[`TileWebGLService`](https://cartavis.org/carta-frontend/next/api/services/classes/TileWebGLService.md).[`gl`](https://cartavis.org/carta-frontend/next/api/services/classes/TileWebGLService.md#gl)

***

### shaderProgram

```ts
shaderProgram: WebGLProgram | null;
```

Defined in: [src/services/TileWebGLService.ts:57](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/services/TileWebGLService.ts#L57)

#### Inherited from

[`TileWebGLService`](https://cartavis.org/carta-frontend/next/api/services/classes/TileWebGLService.md).[`shaderProgram`](https://cartavis.org/carta-frontend/next/api/services/classes/TileWebGLService.md#shaderprogram)

***

### shaderUniforms

```ts
shaderUniforms: ShaderUniforms;
```

Defined in: [src/services/TileWebGLService.ts:58](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/services/TileWebGLService.ts#L58)

#### Inherited from

[`TileWebGLService`](https://cartavis.org/carta-frontend/next/api/services/classes/TileWebGLService.md).[`shaderUniforms`](https://cartavis.org/carta-frontend/next/api/services/classes/TileWebGLService.md#shaderuniforms)

***

### vertexPositionAttribute

```ts
vertexPositionAttribute: number;
```

Defined in: [src/services/TileWebGLService.ts:54](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/services/TileWebGLService.ts#L54)

#### Inherited from

[`TileWebGLService`](https://cartavis.org/carta-frontend/next/api/services/classes/TileWebGLService.md).[`vertexPositionAttribute`](https://cartavis.org/carta-frontend/next/api/services/classes/TileWebGLService.md#vertexpositionattribute)

***

### vertexPositionBuffer

```ts
vertexPositionBuffer: WebGLBuffer | null;
```

Defined in: [src/services/TileWebGLService.ts:51](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/services/TileWebGLService.ts#L51)

#### Inherited from

[`TileWebGLService`](https://cartavis.org/carta-frontend/next/api/services/classes/TileWebGLService.md).[`vertexPositionBuffer`](https://cartavis.org/carta-frontend/next/api/services/classes/TileWebGLService.md#vertexpositionbuffer)

***

### vertexUVAttribute

```ts
vertexUVAttribute: number;
```

Defined in: [src/services/TileWebGLService.ts:55](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/services/TileWebGLService.ts#L55)

#### Inherited from

[`TileWebGLService`](https://cartavis.org/carta-frontend/next/api/services/classes/TileWebGLService.md).[`vertexUVAttribute`](https://cartavis.org/carta-frontend/next/api/services/classes/TileWebGLService.md#vertexuvattribute)

***

### vertexUVBuffer

```ts
vertexUVBuffer: WebGLBuffer | null;
```

Defined in: [src/services/TileWebGLService.ts:52](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/services/TileWebGLService.ts#L52)

#### Inherited from

[`TileWebGLService`](https://cartavis.org/carta-frontend/next/api/services/classes/TileWebGLService.md).[`vertexUVBuffer`](https://cartavis.org/carta-frontend/next/api/services/classes/TileWebGLService.md#vertexuvbuffer)

## Accessors

### Instance

#### Get Signature

```ts
get static Instance(): PreviewWebGLService;
```

Defined in: [src/services/TileWebGLService.ts:197](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/services/TileWebGLService.ts#L197)

##### Returns

`PreviewWebGLService`

#### Overrides

[`TileWebGLService`](https://cartavis.org/carta-frontend/next/api/services/classes/TileWebGLService.md).[`Instance`](https://cartavis.org/carta-frontend/next/api/services/classes/TileWebGLService.md#instance)

## Methods

### setCanvasSize()

```ts
setCanvasSize(width, height): void;
```

Defined in: [src/services/TileWebGLService.ts:67](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/services/TileWebGLService.ts#L67)

#### Parameters

##### width

`number`

##### height

`number`

#### Returns

`void`

#### Inherited from

[`TileWebGLService`](https://cartavis.org/carta-frontend/next/api/services/classes/TileWebGLService.md).[`setCanvasSize`](https://cartavis.org/carta-frontend/next/api/services/classes/TileWebGLService.md#setcanvassize)

***

### setCustomGradientUniforms()

```ts
setCustomGradientUniforms(hex, startHex?): void;
```

Defined in: [src/services/TileWebGLService.ts:172](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/services/TileWebGLService.ts#L172)

#### Parameters

##### hex

`string`

##### startHex?

`string`

#### Returns

`void`

#### Inherited from

[`TileWebGLService`](https://cartavis.org/carta-frontend/next/api/services/classes/TileWebGLService.md).[`setCustomGradientUniforms`](https://cartavis.org/carta-frontend/next/api/services/classes/TileWebGLService.md#setcustomgradientuniforms)
