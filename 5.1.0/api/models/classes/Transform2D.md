> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: Transform2D

Defined in: models/Transform2D/Transform2D.ts:6

## Constructors

### Constructor

```ts
new Transform2D(astTransform, refPixel): Transform2D;
```

Defined in: models/Transform2D/Transform2D.ts:12

#### Parameters

##### astTransform

`Mapping`

##### refPixel

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

#### Returns

`Transform2D`

## Properties

### origin

```ts
origin: Point2D;
```

Defined in: models/Transform2D/Transform2D.ts:10

***

### rotation

```ts
rotation: number;
```

Defined in: models/Transform2D/Transform2D.ts:8

***

### scale

```ts
scale: number;
```

Defined in: models/Transform2D/Transform2D.ts:9

***

### translation

```ts
translation: Point2D;
```

Defined in: models/Transform2D/Transform2D.ts:7

## Methods

### transformCoordinate()

```ts
transformCoordinate(point, forward?): Point2D;
```

Defined in: models/Transform2D/Transform2D.ts:27

#### Parameters

##### point

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

##### forward?

`boolean` = `true`

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)
