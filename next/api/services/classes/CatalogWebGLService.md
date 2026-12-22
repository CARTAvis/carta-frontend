> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: CatalogWebGLService

Defined in: [src/services/CatalogWebGLService.ts:51](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/services/CatalogWebGLService.ts#L51)

## Properties

### gl

```ts
readonly gl: WebGL2RenderingContext | null;
```

Defined in: [src/services/CatalogWebGLService.ts:62](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/services/CatalogWebGLService.ts#L62)

***

### shaderUniforms

```ts
shaderUniforms: ShaderUniforms;
```

Defined in: [src/services/CatalogWebGLService.ts:63](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/services/CatalogWebGLService.ts#L63)

## Accessors

### emptySelectedSourceTexture

#### Get Signature

```ts
get emptySelectedSourceTexture(): WebGLTexture | null | undefined;
```

Defined in: [src/services/CatalogWebGLService.ts:139](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/services/CatalogWebGLService.ts#L139)

What the selected-source sampler reads for a catalog that has none of its own.

That sampler is the shader's one `usampler2D`; every other one is a `sampler2D`. A sampler
that is never assigned a texture unit stays on unit 0, which holds the color map, and a draw
with two samplers of different types on one unit is rejected outright -- taking the whole
overlay down, not just the selection. So it is always given a unit, and always something to
read there.

##### Returns

`WebGLTexture` | `null` | `undefined`

***

### Instance

#### Get Signature

```ts
get static Instance(): CatalogWebGLService;
```

Defined in: [src/services/CatalogWebGLService.ts:65](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/services/CatalogWebGLService.ts#L65)

##### Returns

`CatalogWebGLService`

## Methods

### clearDataTexture()

```ts
clearDataTexture(fileId, textureType): void;
```

Defined in: [src/services/CatalogWebGLService.ts:149](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/services/CatalogWebGLService.ts#L149)

#### Parameters

##### fileId

`number`

##### textureType

[`CatalogTextureType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/CatalogTextureType.md)

#### Returns

`void`

***

### clearTexture()

```ts
clearTexture(fileId): void;
```

Defined in: [src/services/CatalogWebGLService.ts:196](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/services/CatalogWebGLService.ts#L196)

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

Defined in: [src/services/CatalogWebGLService.ts:177](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/services/CatalogWebGLService.ts#L177)

#### Parameters

##### fileId

`number`

##### textureType

[`CatalogTextureType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/CatalogTextureType.md)

#### Returns

`WebGLTexture` | `null` | `undefined`

***

### setCanvasSize()

```ts
setCanvasSize(width, height): void;
```

Defined in: [src/services/CatalogWebGLService.ts:72](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/services/CatalogWebGLService.ts#L72)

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

Defined in: [src/services/CatalogWebGLService.ts:101](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/services/CatalogWebGLService.ts#L101)

#### Parameters

##### fileId

`number`

##### dataPoints

`Float32Array`\<`ArrayBufferLike`> | `Uint8Array`\<`ArrayBufferLike`>

##### textureType

[`CatalogTextureType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/CatalogTextureType.md)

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

Defined in: [src/services/CatalogWebGLService.ts:81](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/services/CatalogWebGLService.ts#L81)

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

Defined in: [src/services/CatalogWebGLService.ts:92](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/services/CatalogWebGLService.ts#L92)

#### Parameters

##### fileId

`number`

#### Returns

`boolean`
