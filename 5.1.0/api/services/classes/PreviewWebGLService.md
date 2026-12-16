> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: PreviewWebGLService

Defined in: services/TileWebGLService.ts:194

## Extends

- [`TileWebGLService`](https://cartavis.org/carta-frontend/5.1.0/api/services/classes/TileWebGLService.md)

## Properties

### cmapTexture

```ts
cmapTexture: WebGLTexture;
```

Defined in: services/TileWebGLService.ts:49

#### Inherited from

[`TileWebGLService`](https://cartavis.org/carta-frontend/5.1.0/api/services/classes/TileWebGLService.md).[`cmapTexture`](https://cartavis.org/carta-frontend/5.1.0/api/services/classes/TileWebGLService.md#cmaptexture)

***

### gl

```ts
readonly gl: WebGL2RenderingContext;
```

Defined in: services/TileWebGLService.ts:48

#### Inherited from

[`TileWebGLService`](https://cartavis.org/carta-frontend/5.1.0/api/services/classes/TileWebGLService.md).[`gl`](https://cartavis.org/carta-frontend/5.1.0/api/services/classes/TileWebGLService.md#gl)

***

### shaderProgram

```ts
shaderProgram: WebGLProgram;
```

Defined in: services/TileWebGLService.ts:57

#### Inherited from

[`TileWebGLService`](https://cartavis.org/carta-frontend/5.1.0/api/services/classes/TileWebGLService.md).[`shaderProgram`](https://cartavis.org/carta-frontend/5.1.0/api/services/classes/TileWebGLService.md#shaderprogram)

***

### shaderUniforms

```ts
shaderUniforms: ShaderUniforms;
```

Defined in: services/TileWebGLService.ts:58

#### Inherited from

[`TileWebGLService`](https://cartavis.org/carta-frontend/5.1.0/api/services/classes/TileWebGLService.md).[`shaderUniforms`](https://cartavis.org/carta-frontend/5.1.0/api/services/classes/TileWebGLService.md#shaderuniforms)

***

### vertexPositionAttribute

```ts
vertexPositionAttribute: number;
```

Defined in: services/TileWebGLService.ts:54

#### Inherited from

[`TileWebGLService`](https://cartavis.org/carta-frontend/5.1.0/api/services/classes/TileWebGLService.md).[`vertexPositionAttribute`](https://cartavis.org/carta-frontend/5.1.0/api/services/classes/TileWebGLService.md#vertexpositionattribute)

***

### vertexPositionBuffer

```ts
vertexPositionBuffer: WebGLBuffer;
```

Defined in: services/TileWebGLService.ts:51

#### Inherited from

[`TileWebGLService`](https://cartavis.org/carta-frontend/5.1.0/api/services/classes/TileWebGLService.md).[`vertexPositionBuffer`](https://cartavis.org/carta-frontend/5.1.0/api/services/classes/TileWebGLService.md#vertexpositionbuffer)

***

### vertexUVAttribute

```ts
vertexUVAttribute: number;
```

Defined in: services/TileWebGLService.ts:55

#### Inherited from

[`TileWebGLService`](https://cartavis.org/carta-frontend/5.1.0/api/services/classes/TileWebGLService.md).[`vertexUVAttribute`](https://cartavis.org/carta-frontend/5.1.0/api/services/classes/TileWebGLService.md#vertexuvattribute)

***

### vertexUVBuffer

```ts
vertexUVBuffer: WebGLBuffer;
```

Defined in: services/TileWebGLService.ts:52

#### Inherited from

[`TileWebGLService`](https://cartavis.org/carta-frontend/5.1.0/api/services/classes/TileWebGLService.md).[`vertexUVBuffer`](https://cartavis.org/carta-frontend/5.1.0/api/services/classes/TileWebGLService.md#vertexuvbuffer)

## Accessors

### Instance

#### Get Signature

```ts
get static Instance(): PreviewWebGLService;
```

Defined in: services/TileWebGLService.ts:197

##### Returns

`PreviewWebGLService`

#### Overrides

[`TileWebGLService`](https://cartavis.org/carta-frontend/5.1.0/api/services/classes/TileWebGLService.md).[`Instance`](https://cartavis.org/carta-frontend/5.1.0/api/services/classes/TileWebGLService.md#instance)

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

#### Inherited from

[`TileWebGLService`](https://cartavis.org/carta-frontend/5.1.0/api/services/classes/TileWebGLService.md).[`setCanvasSize`](https://cartavis.org/carta-frontend/5.1.0/api/services/classes/TileWebGLService.md#setcanvassize)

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

#### Inherited from

[`TileWebGLService`](https://cartavis.org/carta-frontend/5.1.0/api/services/classes/TileWebGLService.md).[`setCustomGradientUniforms`](https://cartavis.org/carta-frontend/5.1.0/api/services/classes/TileWebGLService.md#setcustomgradientuniforms)
