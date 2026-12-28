> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: PreviewWebGLService

Defined in: [src/services/TileWebGLService.ts:191](https://github.com/CARTAvis/carta-frontend/blob/a679bfe9b6a99a4375e21e6cc079449593ea1114/src/services/TileWebGLService.ts#L191)

## Extends

- [`TileWebGLService`](https://cartavis.org/carta-frontend/next/api/services/classes/TileWebGLService.md)

## Properties

### cmapTexture

```ts
cmapTexture: WebGLTexture;
```

Defined in: [src/services/TileWebGLService.ts:48](https://github.com/CARTAvis/carta-frontend/blob/a679bfe9b6a99a4375e21e6cc079449593ea1114/src/services/TileWebGLService.ts#L48)

#### Inherited from

[`TileWebGLService`](https://cartavis.org/carta-frontend/next/api/services/classes/TileWebGLService.md).[`cmapTexture`](https://cartavis.org/carta-frontend/next/api/services/classes/TileWebGLService.md#cmaptexture)

***

### gl

```ts
readonly gl: WebGL2RenderingContext | null;
```

Defined in: [src/services/TileWebGLService.ts:47](https://github.com/CARTAvis/carta-frontend/blob/a679bfe9b6a99a4375e21e6cc079449593ea1114/src/services/TileWebGLService.ts#L47)

#### Inherited from

[`TileWebGLService`](https://cartavis.org/carta-frontend/next/api/services/classes/TileWebGLService.md).[`gl`](https://cartavis.org/carta-frontend/next/api/services/classes/TileWebGLService.md#gl)

***

### shaderProgram

```ts
shaderProgram: WebGLProgram | null;
```

Defined in: [src/services/TileWebGLService.ts:56](https://github.com/CARTAvis/carta-frontend/blob/a679bfe9b6a99a4375e21e6cc079449593ea1114/src/services/TileWebGLService.ts#L56)

#### Inherited from

[`TileWebGLService`](https://cartavis.org/carta-frontend/next/api/services/classes/TileWebGLService.md).[`shaderProgram`](https://cartavis.org/carta-frontend/next/api/services/classes/TileWebGLService.md#shaderprogram)

***

### shaderUniforms

```ts
shaderUniforms: ShaderUniforms;
```

Defined in: [src/services/TileWebGLService.ts:57](https://github.com/CARTAvis/carta-frontend/blob/a679bfe9b6a99a4375e21e6cc079449593ea1114/src/services/TileWebGLService.ts#L57)

#### Inherited from

[`TileWebGLService`](https://cartavis.org/carta-frontend/next/api/services/classes/TileWebGLService.md).[`shaderUniforms`](https://cartavis.org/carta-frontend/next/api/services/classes/TileWebGLService.md#shaderuniforms)

***

### vertexPositionAttribute

```ts
vertexPositionAttribute: number;
```

Defined in: [src/services/TileWebGLService.ts:53](https://github.com/CARTAvis/carta-frontend/blob/a679bfe9b6a99a4375e21e6cc079449593ea1114/src/services/TileWebGLService.ts#L53)

#### Inherited from

[`TileWebGLService`](https://cartavis.org/carta-frontend/next/api/services/classes/TileWebGLService.md).[`vertexPositionAttribute`](https://cartavis.org/carta-frontend/next/api/services/classes/TileWebGLService.md#vertexpositionattribute)

***

### vertexPositionBuffer

```ts
vertexPositionBuffer: WebGLBuffer | null;
```

Defined in: [src/services/TileWebGLService.ts:50](https://github.com/CARTAvis/carta-frontend/blob/a679bfe9b6a99a4375e21e6cc079449593ea1114/src/services/TileWebGLService.ts#L50)

#### Inherited from

[`TileWebGLService`](https://cartavis.org/carta-frontend/next/api/services/classes/TileWebGLService.md).[`vertexPositionBuffer`](https://cartavis.org/carta-frontend/next/api/services/classes/TileWebGLService.md#vertexpositionbuffer)

***

### vertexUVAttribute

```ts
vertexUVAttribute: number;
```

Defined in: [src/services/TileWebGLService.ts:54](https://github.com/CARTAvis/carta-frontend/blob/a679bfe9b6a99a4375e21e6cc079449593ea1114/src/services/TileWebGLService.ts#L54)

#### Inherited from

[`TileWebGLService`](https://cartavis.org/carta-frontend/next/api/services/classes/TileWebGLService.md).[`vertexUVAttribute`](https://cartavis.org/carta-frontend/next/api/services/classes/TileWebGLService.md#vertexuvattribute)

***

### vertexUVBuffer

```ts
vertexUVBuffer: WebGLBuffer | null;
```

Defined in: [src/services/TileWebGLService.ts:51](https://github.com/CARTAvis/carta-frontend/blob/a679bfe9b6a99a4375e21e6cc079449593ea1114/src/services/TileWebGLService.ts#L51)

#### Inherited from

[`TileWebGLService`](https://cartavis.org/carta-frontend/next/api/services/classes/TileWebGLService.md).[`vertexUVBuffer`](https://cartavis.org/carta-frontend/next/api/services/classes/TileWebGLService.md#vertexuvbuffer)

## Accessors

### Instance

#### Get Signature

```ts
get static Instance(): PreviewWebGLService;
```

Defined in: [src/services/TileWebGLService.ts:194](https://github.com/CARTAvis/carta-frontend/blob/a679bfe9b6a99a4375e21e6cc079449593ea1114/src/services/TileWebGLService.ts#L194)

##### Returns

`PreviewWebGLService`

#### Overrides

[`TileWebGLService`](https://cartavis.org/carta-frontend/next/api/services/classes/TileWebGLService.md).[`Instance`](https://cartavis.org/carta-frontend/next/api/services/classes/TileWebGLService.md#instance)

## Methods

### setCanvasSize()

```ts
setCanvasSize(width, height): void;
```

Defined in: [src/services/TileWebGLService.ts:66](https://github.com/CARTAvis/carta-frontend/blob/a679bfe9b6a99a4375e21e6cc079449593ea1114/src/services/TileWebGLService.ts#L66)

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

Defined in: [src/services/TileWebGLService.ts:169](https://github.com/CARTAvis/carta-frontend/blob/a679bfe9b6a99a4375e21e6cc079449593ea1114/src/services/TileWebGLService.ts#L169)

#### Parameters

##### hex

`string`

##### startHex?

`string`

#### Returns

`void`

#### Inherited from

[`TileWebGLService`](https://cartavis.org/carta-frontend/next/api/services/classes/TileWebGLService.md).[`setCustomGradientUniforms`](https://cartavis.org/carta-frontend/next/api/services/classes/TileWebGLService.md#setcustomgradientuniforms)
