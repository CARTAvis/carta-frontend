> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: CatalogControlMap

Defined in: [src/models/ControlMap/CatalogControlMap.ts:8](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/models/ControlMap/CatalogControlMap.ts#L8)

## Extends

- [`ControlMap`](https://cartavis.org/carta-frontend/next/api/models/classes/ControlMap.md)

## Constructors

### Constructor

```ts
new CatalogControlMap(
   src, 
   dst, 
   astTransform, 
   width, 
   height
): CatalogControlMap;
```

Defined in: [src/models/ControlMap/CatalogControlMap.ts:11](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/models/ControlMap/CatalogControlMap.ts#L11)

#### Parameters

##### src

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)

##### dst

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)

##### astTransform

`FrameSet`

##### width

`number`

##### height

`number`

#### Returns

`CatalogControlMap`

#### Overrides

[`ControlMap`](https://cartavis.org/carta-frontend/next/api/models/classes/ControlMap.md).[`constructor`](https://cartavis.org/carta-frontend/next/api/models/classes/ControlMap.md#constructor)

## Properties

### destination

```ts
readonly destination: FrameStore;
```

Defined in: [src/models/ControlMap/ControlMap.ts:9](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/models/ControlMap/ControlMap.ts#L9)

#### Inherited from

[`ControlMap`](https://cartavis.org/carta-frontend/next/api/models/classes/ControlMap.md).[`destination`](https://cartavis.org/carta-frontend/next/api/models/classes/ControlMap.md#destination)

***

### gl

```ts
gl: WebGL2RenderingContext;
```

Defined in: [src/models/ControlMap/ControlMap.ts:15](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/models/ControlMap/ControlMap.ts#L15)

#### Inherited from

[`ControlMap`](https://cartavis.org/carta-frontend/next/api/models/classes/ControlMap.md).[`gl`](https://cartavis.org/carta-frontend/next/api/models/classes/ControlMap.md#gl)

***

### height

```ts
readonly height: number;
```

Defined in: [src/models/ControlMap/ControlMap.ts:11](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/models/ControlMap/ControlMap.ts#L11)

#### Inherited from

[`ControlMap`](https://cartavis.org/carta-frontend/next/api/models/classes/ControlMap.md).[`height`](https://cartavis.org/carta-frontend/next/api/models/classes/ControlMap.md#height)

***

### maxPoint

```ts
maxPoint: Point2D;
```

Defined in: [src/models/ControlMap/ControlMap.ts:13](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/models/ControlMap/ControlMap.ts#L13)

#### Inherited from

[`ControlMap`](https://cartavis.org/carta-frontend/next/api/models/classes/ControlMap.md).[`maxPoint`](https://cartavis.org/carta-frontend/next/api/models/classes/ControlMap.md#maxpoint)

***

### minPoint

```ts
minPoint: Point2D;
```

Defined in: [src/models/ControlMap/ControlMap.ts:12](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/models/ControlMap/ControlMap.ts#L12)

#### Inherited from

[`ControlMap`](https://cartavis.org/carta-frontend/next/api/models/classes/ControlMap.md).[`minPoint`](https://cartavis.org/carta-frontend/next/api/models/classes/ControlMap.md#minpoint)

***

### source

```ts
readonly source: FrameStore;
```

Defined in: [src/models/ControlMap/ControlMap.ts:8](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/models/ControlMap/ControlMap.ts#L8)

#### Inherited from

[`ControlMap`](https://cartavis.org/carta-frontend/next/api/models/classes/ControlMap.md).[`source`](https://cartavis.org/carta-frontend/next/api/models/classes/ControlMap.md#source)

***

### texture

```ts
texture: WebGLTexture | null;
```

Defined in: [src/models/ControlMap/ControlMap.ts:14](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/models/ControlMap/ControlMap.ts#L14)

#### Inherited from

[`ControlMap`](https://cartavis.org/carta-frontend/next/api/models/classes/ControlMap.md).[`texture`](https://cartavis.org/carta-frontend/next/api/models/classes/ControlMap.md#texture)

***

### width

```ts
readonly width: number;
```

Defined in: [src/models/ControlMap/ControlMap.ts:10](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/models/ControlMap/ControlMap.ts#L10)

#### Inherited from

[`ControlMap`](https://cartavis.org/carta-frontend/next/api/models/classes/ControlMap.md).[`width`](https://cartavis.org/carta-frontend/next/api/models/classes/ControlMap.md#width)

## Methods

### createTexture()

```ts
createTexture(gl): void;
```

Defined in: [src/models/ControlMap/ControlMap.ts:59](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/models/ControlMap/ControlMap.ts#L59)

#### Parameters

##### gl

`WebGL2RenderingContext`

#### Returns

`void`

#### Inherited from

[`ControlMap`](https://cartavis.org/carta-frontend/next/api/models/classes/ControlMap.md).[`createTexture`](https://cartavis.org/carta-frontend/next/api/models/classes/ControlMap.md#createtexture)

***

### getTextureX()

```ts
getTextureX(gl): WebGLTexture | null;
```

Defined in: [src/models/ControlMap/CatalogControlMap.ts:33](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/models/ControlMap/CatalogControlMap.ts#L33)

#### Parameters

##### gl

`WebGL2RenderingContext`

#### Returns

`WebGLTexture` | `null`

#### Overrides

[`ControlMap`](https://cartavis.org/carta-frontend/next/api/models/classes/ControlMap.md).[`getTextureX`](https://cartavis.org/carta-frontend/next/api/models/classes/ControlMap.md#gettexturex)

***

### hasTextureForContext()

```ts
hasTextureForContext(gl): boolean | null;
```

Defined in: [src/models/ControlMap/ControlMap.ts:71](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/models/ControlMap/ControlMap.ts#L71)

#### Parameters

##### gl

`WebGL2RenderingContext`

#### Returns

`boolean` | `null`

#### Inherited from

[`ControlMap`](https://cartavis.org/carta-frontend/next/api/models/classes/ControlMap.md).[`hasTextureForContext`](https://cartavis.org/carta-frontend/next/api/models/classes/ControlMap.md#hastextureforcontext)

***

### setGrid()

```ts
setGrid(astTransform?): void;
```

Defined in: [src/models/ControlMap/ControlMap.ts:36](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/models/ControlMap/ControlMap.ts#L36)

#### Parameters

##### astTransform?

`any`

#### Returns

`void`

#### Inherited from

[`ControlMap`](https://cartavis.org/carta-frontend/next/api/models/classes/ControlMap.md).[`setGrid`](https://cartavis.org/carta-frontend/next/api/models/classes/ControlMap.md#setgrid)

***

### setMinMaxPoint()

```ts
setMinMaxPoint(
   minX, 
   minY, 
   maxX, 
   maxY
): void;
```

Defined in: [src/models/ControlMap/ControlMap.ts:29](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/models/ControlMap/ControlMap.ts#L29)

#### Parameters

##### minX

`any`

##### minY

`any`

##### maxX

`any`

##### maxY

`any`

#### Returns

`void`

#### Inherited from

[`ControlMap`](https://cartavis.org/carta-frontend/next/api/models/classes/ControlMap.md).[`setMinMaxPoint`](https://cartavis.org/carta-frontend/next/api/models/classes/ControlMap.md#setminmaxpoint)

***

### updateCatalogBoundary()

```ts
updateCatalogBoundary(): void;
```

Defined in: [src/models/ControlMap/CatalogControlMap.ts:18](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/models/ControlMap/CatalogControlMap.ts#L18)

#### Returns

`void`
