> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: ControlMap

Defined in: models/ControlMap/ControlMap.ts:7

## Extended by

- [`CatalogControlMap`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/CatalogControlMap.md)

## Constructors

### Constructor

```ts
new ControlMap(
   src, 
   dst, 
   astTransform, 
   width, 
   height, 
   updateBoudary?
): ControlMap;
```

Defined in: models/ControlMap/ControlMap.ts:18

#### Parameters

##### src

[`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md)

##### dst

[`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md)

##### astTransform

`Mapping`

##### width

`number`

##### height

`number`

##### updateBoudary?

`boolean` = `true`

#### Returns

`ControlMap`

## Properties

### destination

```ts
readonly destination: FrameStore;
```

Defined in: models/ControlMap/ControlMap.ts:9

***

### gl

```ts
gl: WebGL2RenderingContext;
```

Defined in: models/ControlMap/ControlMap.ts:15

***

### height

```ts
readonly height: number;
```

Defined in: models/ControlMap/ControlMap.ts:11

***

### maxPoint

```ts
maxPoint: Point2D;
```

Defined in: models/ControlMap/ControlMap.ts:13

***

### minPoint

```ts
minPoint: Point2D;
```

Defined in: models/ControlMap/ControlMap.ts:12

***

### source

```ts
readonly source: FrameStore;
```

Defined in: models/ControlMap/ControlMap.ts:8

***

### texture

```ts
texture: WebGLTexture;
```

Defined in: models/ControlMap/ControlMap.ts:14

***

### width

```ts
readonly width: number;
```

Defined in: models/ControlMap/ControlMap.ts:10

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

***

### getTextureX()

```ts
getTextureX(gl): WebGLTexture;
```

Defined in: models/ControlMap/ControlMap.ts:51

#### Parameters

##### gl

`WebGL2RenderingContext`

#### Returns

`WebGLTexture`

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
