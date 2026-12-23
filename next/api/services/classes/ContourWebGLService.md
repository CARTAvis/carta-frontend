> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: ContourWebGLService

Defined in: [src/services/ContourWebGLService.ts:31](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/services/ContourWebGLService.ts#L31)

## Properties

### gl

```ts
readonly gl: WebGL2RenderingContext | null;
```

Defined in: [src/services/ContourWebGLService.ts:35](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/services/ContourWebGLService.ts#L35)

***

### shaderUniforms

```ts
shaderUniforms: ShaderUniforms;
```

Defined in: [src/services/ContourWebGLService.ts:36](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/services/ContourWebGLService.ts#L36)

***

### vertexNormalAttribute

```ts
vertexNormalAttribute: number;
```

Defined in: [src/services/ContourWebGLService.ts:39](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/services/ContourWebGLService.ts#L39)

***

### vertexPositionAttribute

```ts
vertexPositionAttribute: number;
```

Defined in: [src/services/ContourWebGLService.ts:38](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/services/ContourWebGLService.ts#L38)

## Accessors

### Instance

#### Get Signature

```ts
get static Instance(): ContourWebGLService;
```

Defined in: [src/services/ContourWebGLService.ts:41](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/services/ContourWebGLService.ts#L41)

##### Returns

`ContourWebGLService`

## Methods

### setCanvasSize()

```ts
setCanvasSize(width, height): void;
```

Defined in: [src/services/ContourWebGLService.ts:48](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/services/ContourWebGLService.ts#L48)

#### Parameters

##### width

`number`

##### height

`number`

#### Returns

`void`
