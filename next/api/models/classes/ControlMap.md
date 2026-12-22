> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: ControlMap

Defined in: [src/models/ControlMap/ControlMap.ts:7](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/models/ControlMap/ControlMap.ts#L7)

## Extended by

- [`CatalogControlMap`](https://cartavis.org/carta-frontend/next/api/models/classes/CatalogControlMap.md)

## Constructors

### Constructor

```ts
new ControlMap(
   src, 
   dst, 
   astTransform, 
   width, 
   height, 
   shouldUpdateBoundary?
): ControlMap;
```

Defined in: [src/models/ControlMap/ControlMap.ts:18](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/models/ControlMap/ControlMap.ts#L18)

#### Parameters

##### src

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)

##### dst

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)

##### astTransform

`Mapping`

##### width

`number`

##### height

`number`

##### shouldUpdateBoundary?

`boolean` = `true`

#### Returns

`ControlMap`

## Properties

### destination

```ts
readonly destination: FrameStore;
```

Defined in: [src/models/ControlMap/ControlMap.ts:9](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/models/ControlMap/ControlMap.ts#L9)

***

### gl

```ts
gl: WebGL2RenderingContext;
```

Defined in: [src/models/ControlMap/ControlMap.ts:15](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/models/ControlMap/ControlMap.ts#L15)

***

### height

```ts
readonly height: number;
```

Defined in: [src/models/ControlMap/ControlMap.ts:11](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/models/ControlMap/ControlMap.ts#L11)

***

### maxPoint

```ts
maxPoint: Point2D;
```

Defined in: [src/models/ControlMap/ControlMap.ts:13](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/models/ControlMap/ControlMap.ts#L13)

***

### minPoint

```ts
minPoint: Point2D;
```

Defined in: [src/models/ControlMap/ControlMap.ts:12](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/models/ControlMap/ControlMap.ts#L12)

***

### source

```ts
readonly source: FrameStore;
```

Defined in: [src/models/ControlMap/ControlMap.ts:8](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/models/ControlMap/ControlMap.ts#L8)

***

### texture

```ts
texture: WebGLTexture | null;
```

Defined in: [src/models/ControlMap/ControlMap.ts:14](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/models/ControlMap/ControlMap.ts#L14)

***

### width

```ts
readonly width: number;
```

Defined in: [src/models/ControlMap/ControlMap.ts:10](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/models/ControlMap/ControlMap.ts#L10)

## Methods

### createTexture()

```ts
createTexture(gl): void;
```

Defined in: [src/models/ControlMap/ControlMap.ts:59](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/models/ControlMap/ControlMap.ts#L59)

#### Parameters

##### gl

`WebGL2RenderingContext`

#### Returns

`void`

***

### getTextureX()

```ts
getTextureX(gl): WebGLTexture | null;
```

Defined in: [src/models/ControlMap/ControlMap.ts:51](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/models/ControlMap/ControlMap.ts#L51)

#### Parameters

##### gl

`WebGL2RenderingContext`

#### Returns

`WebGLTexture` | `null`

***

### hasTextureForContext()

```ts
hasTextureForContext(gl): boolean | null;
```

Defined in: [src/models/ControlMap/ControlMap.ts:71](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/models/ControlMap/ControlMap.ts#L71)

#### Parameters

##### gl

`WebGL2RenderingContext`

#### Returns

`boolean` | `null`

***

### setGrid()

```ts
setGrid(astTransform?): void;
```

Defined in: [src/models/ControlMap/ControlMap.ts:36](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/models/ControlMap/ControlMap.ts#L36)

#### Parameters

##### astTransform?

`any`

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

Defined in: [src/models/ControlMap/ControlMap.ts:29](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/models/ControlMap/ControlMap.ts#L29)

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
