> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: Transform2D

Defined in: [src/models/Transform2D/Transform2D.ts:6](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Transform2D/Transform2D.ts#L6)

## Constructors

### Constructor

```ts
new Transform2D(astTransform, refPixel): Transform2D;
```

Defined in: [src/models/Transform2D/Transform2D.ts:12](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Transform2D/Transform2D.ts#L12)

#### Parameters

##### astTransform

`Mapping`

##### refPixel

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

#### Returns

`Transform2D`

## Properties

### origin

```ts
origin: Point2D;
```

Defined in: [src/models/Transform2D/Transform2D.ts:10](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Transform2D/Transform2D.ts#L10)

***

### rotation

```ts
rotation: number;
```

Defined in: [src/models/Transform2D/Transform2D.ts:8](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Transform2D/Transform2D.ts#L8)

***

### scale

```ts
scale: number;
```

Defined in: [src/models/Transform2D/Transform2D.ts:9](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Transform2D/Transform2D.ts#L9)

***

### translation

```ts
translation: Point2D;
```

Defined in: [src/models/Transform2D/Transform2D.ts:7](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Transform2D/Transform2D.ts#L7)

## Methods

### transformCoordinate()

```ts
transformCoordinate(point, isForward?): Point2D;
```

Defined in: [src/models/Transform2D/Transform2D.ts:27](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Transform2D/Transform2D.ts#L27)

#### Parameters

##### point

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

##### isForward?

`boolean` = `true`

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)
