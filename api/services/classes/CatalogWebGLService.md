> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: CatalogWebGLService

Defined in: services/CatalogWebGLService.ts:50

## Properties

### gl

```ts
readonly gl: WebGL2RenderingContext | null;
```

Defined in: services/CatalogWebGLService.ts:60

***

### shaderUniforms

```ts
shaderUniforms: ShaderUniforms;
```

Defined in: services/CatalogWebGLService.ts:61

## Accessors

### Instance

#### Get Signature

```ts
get static Instance(): CatalogWebGLService;
```

Defined in: services/CatalogWebGLService.ts:63

##### Returns

`CatalogWebGLService`

## Methods

### clearTexture()

```ts
clearTexture(fileId): void;
```

Defined in: services/CatalogWebGLService.ts:147

#### Parameters

##### fileId

`number`

#### Returns

`void`

***

### getDataTexture()

```ts
getDataTexture(fileId, textureType): WebGLTexture | null | undefined;
```

Defined in: services/CatalogWebGLService.ts:128

#### Parameters

##### fileId

`number`

##### textureType

[`CatalogTextureType`](https://cartavis.org/carta-frontend/api/enums/enumerations/CatalogTextureType.md)

#### Returns

`WebGLTexture` | `null` | `undefined`

***

### setCanvasSize()

```ts
setCanvasSize(width, height): void;
```

Defined in: services/CatalogWebGLService.ts:70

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

Defined in: services/CatalogWebGLService.ts:99

#### Parameters

##### fileId

`number`

##### dataPoints

`Float32Array`\<`ArrayBufferLike`> | `Uint8Array`\<`ArrayBufferLike`>

##### textureType

[`CatalogTextureType`](https://cartavis.org/carta-frontend/api/enums/enumerations/CatalogTextureType.md)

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

Defined in: services/CatalogWebGLService.ts:79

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

Defined in: services/CatalogWebGLService.ts:90

#### Parameters

##### fileId

`number`

#### Returns

`boolean`
