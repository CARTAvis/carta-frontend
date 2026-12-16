> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: CatalogWebGLService

Defined in: services/CatalogWebGLService.ts:58

## Properties

### gl

```ts
readonly gl: WebGL2RenderingContext;
```

Defined in: services/CatalogWebGLService.ts:68

***

### shaderUniforms

```ts
shaderUniforms: ShaderUniforms;
```

Defined in: services/CatalogWebGLService.ts:69

## Accessors

### Instance

#### Get Signature

```ts
get static Instance(): CatalogWebGLService;
```

Defined in: services/CatalogWebGLService.ts:71

##### Returns

`CatalogWebGLService`

## Methods

### clearTexture()

```ts
clearTexture(fileId): void;
```

Defined in: services/CatalogWebGLService.ts:155

#### Parameters

##### fileId

`number`

#### Returns

`void`

***

### getDataTexture()

```ts
getDataTexture(fileId, textureType): WebGLTexture;
```

Defined in: services/CatalogWebGLService.ts:136

#### Parameters

##### fileId

`number`

##### textureType

[`CatalogTextureType`](https://cartavis.org/carta-frontend/5.1.0/api/services/enumerations/CatalogTextureType.md)

#### Returns

`WebGLTexture`

***

### setCanvasSize()

```ts
setCanvasSize(width, height): void;
```

Defined in: services/CatalogWebGLService.ts:78

#### Parameters

##### width

`number`

##### height

`number`

#### Returns

`void`

***

### updateDataTexture()

```ts
updateDataTexture(
   fileId, 
   dataPoints, 
   textureType
): void;
```

Defined in: services/CatalogWebGLService.ts:107

#### Parameters

##### fileId

`number`

##### dataPoints

`Float32Array`\<`ArrayBufferLike`> | `Uint8Array`\<`ArrayBufferLike`>

##### textureType

[`CatalogTextureType`](https://cartavis.org/carta-frontend/5.1.0/api/services/enumerations/CatalogTextureType.md)

#### Returns

`void`

***

### updatePositionArray()

```ts
updatePositionArray(
   fileId, 
   dataPoints, 
   offset
): void;
```

Defined in: services/CatalogWebGLService.ts:87

#### Parameters

##### fileId

`number`

##### dataPoints

`Float32Array`

##### offset

`number`

#### Returns

`void`

***

### updatePositionTexture()

```ts
updatePositionTexture(fileId): boolean;
```

Defined in: services/CatalogWebGLService.ts:98

#### Parameters

##### fileId

`number`

#### Returns

`boolean`
