> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: CatalogControlMap

Defined in: models/ControlMap/CatalogControlMap.ts:8

## Extends

- [`ControlMap`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/ControlMap.md)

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

Defined in: models/ControlMap/CatalogControlMap.ts:11

#### Parameters

##### src

[`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md)

##### dst

[`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md)

##### astTransform

`FrameSet`

##### width

`number`

##### height

`number`

#### Returns

`CatalogControlMap`

#### Overrides

[`ControlMap`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/ControlMap.md).[`constructor`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/ControlMap.md#constructor)

## Properties

### destination

```ts
readonly destination: FrameStore;
```

Defined in: models/ControlMap/ControlMap.ts:9

#### Inherited from

[`ControlMap`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/ControlMap.md).[`destination`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/ControlMap.md#destination)

***

### gl

```ts
gl: WebGL2RenderingContext;
```

Defined in: models/ControlMap/ControlMap.ts:15

#### Inherited from

[`ControlMap`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/ControlMap.md).[`gl`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/ControlMap.md#gl)

***

### height

```ts
readonly height: number;
```

Defined in: models/ControlMap/ControlMap.ts:11

#### Inherited from

[`ControlMap`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/ControlMap.md).[`height`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/ControlMap.md#height)

***

### maxPoint

```ts
maxPoint: Point2D;
```

Defined in: models/ControlMap/ControlMap.ts:13

#### Inherited from

[`ControlMap`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/ControlMap.md).[`maxPoint`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/ControlMap.md#maxpoint)

***

### minPoint

```ts
minPoint: Point2D;
```

Defined in: models/ControlMap/ControlMap.ts:12

#### Inherited from

[`ControlMap`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/ControlMap.md).[`minPoint`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/ControlMap.md#minpoint)

***

### source

```ts
readonly source: FrameStore;
```

Defined in: models/ControlMap/ControlMap.ts:8

#### Inherited from

[`ControlMap`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/ControlMap.md).[`source`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/ControlMap.md#source)

***

### texture

```ts
texture: WebGLTexture;
```

Defined in: models/ControlMap/ControlMap.ts:14

#### Inherited from

[`ControlMap`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/ControlMap.md).[`texture`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/ControlMap.md#texture)

***

### width

```ts
readonly width: number;
```

Defined in: models/ControlMap/ControlMap.ts:10

#### Inherited from

[`ControlMap`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/ControlMap.md).[`width`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/ControlMap.md#width)

## Methods

### createTexture()

```ts
createTexture(gl): void;
```

Defined in: models/ControlMap/ControlMap.ts:59

#### Parameters

##### gl

`WebGL2RenderingContext`

#### Returns

`void`

#### Inherited from

[`ControlMap`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/ControlMap.md).[`createTexture`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/ControlMap.md#createtexture)

***

### getTextureX()

```ts
getTextureX(gl): WebGLTexture;
```

Defined in: models/ControlMap/CatalogControlMap.ts:33

#### Parameters

##### gl

`WebGL2RenderingContext`

#### Returns

`WebGLTexture`

#### Overrides

[`ControlMap`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/ControlMap.md).[`getTextureX`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/ControlMap.md#gettexturex)

***

### hasTextureForContext()

```ts
hasTextureForContext(gl): boolean;
```

Defined in: models/ControlMap/ControlMap.ts:71

#### Parameters

##### gl

`WebGL2RenderingContext`

#### Returns

`boolean`

#### Inherited from

[`ControlMap`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/ControlMap.md).[`hasTextureForContext`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/ControlMap.md#hastextureforcontext)

***

### setGrid()

```ts
setGrid(astTransform?): void;
```

Defined in: models/ControlMap/ControlMap.ts:36

#### Parameters

##### astTransform?

`Mapping`

#### Returns

`void`

#### Inherited from

[`ControlMap`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/ControlMap.md).[`setGrid`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/ControlMap.md#setgrid)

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

Defined in: models/ControlMap/ControlMap.ts:29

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

[`ControlMap`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/ControlMap.md).[`setMinMaxPoint`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/ControlMap.md#setminmaxpoint)

***

### updateCatalogBoundary()

```ts
updateCatalogBoundary(): void;
```

Defined in: models/ControlMap/CatalogControlMap.ts:18

#### Returns

`void`
