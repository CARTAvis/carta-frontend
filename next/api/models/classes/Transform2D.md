> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: Transform2D

Defined in: [src/models/Transform2D/Transform2D.ts:6](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/models/Transform2D/Transform2D.ts#L6)

## Constructors

### Constructor

```ts
new Transform2D(astTransform, refPixel): Transform2D;
```

Defined in: [src/models/Transform2D/Transform2D.ts:14](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/models/Transform2D/Transform2D.ts#L14)

#### Parameters

##### astTransform

`Mapping`

##### refPixel

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

#### Returns

`Transform2D`

## Properties

### isValid

```ts
isValid: boolean;
```

Defined in: [src/models/Transform2D/Transform2D.ts:12](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/models/Transform2D/Transform2D.ts#L12)

Whether AST could convert the reference pixel and the points around it. If not, the other values have no meaning.

***

### origin

```ts
origin: Point2D;
```

Defined in: [src/models/Transform2D/Transform2D.ts:10](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/models/Transform2D/Transform2D.ts#L10)

***

### rotation

```ts
rotation: number;
```

Defined in: [src/models/Transform2D/Transform2D.ts:8](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/models/Transform2D/Transform2D.ts#L8)

***

### scale

```ts
scale: number;
```

Defined in: [src/models/Transform2D/Transform2D.ts:9](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/models/Transform2D/Transform2D.ts#L9)

***

### translation

```ts
translation: Point2D;
```

Defined in: [src/models/Transform2D/Transform2D.ts:7](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/models/Transform2D/Transform2D.ts#L7)

## Methods

### transformCoordinate()

```ts
transformCoordinate(point, isForward?): Point2D;
```

Defined in: [src/models/Transform2D/Transform2D.ts:31](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/models/Transform2D/Transform2D.ts#L31)

#### Parameters

##### point

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

##### isForward?

`boolean` = `true`

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)
