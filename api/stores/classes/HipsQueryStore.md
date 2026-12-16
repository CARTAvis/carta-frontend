> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: HipsQueryStore

Defined in: stores/HipsQueryStore/HipsQueryStore.ts:18

Management of HiPS data queries.

## Constructors

### Constructor

```ts
new HipsQueryStore(): HipsQueryStore;
```

Defined in: stores/HipsQueryStore/HipsQueryStore.ts:112

#### Returns

`HipsQueryStore`

## Properties

### center

```ts
center: Point2D;
```

Defined in: stores/HipsQueryStore/HipsQueryStore.ts:30

The center coordinates of the output image.

***

### coordsys

```ts
coordsys: HipsCoord = HipsCoord.Icrs;
```

Defined in: stores/HipsQueryStore/HipsQueryStore.ts:34

The coordinate system of the output image.

***

### fov

```ts
fov: number = NaN;
```

Defined in: stores/HipsQueryStore/HipsQueryStore.ts:32

The field of view of the output image.

***

### hipsConstraint

```ts
readonly hipsConstraint: object;
```

Defined in: stores/HipsQueryStore/HipsQueryStore.ts:96

#### MaxDimension

```ts
MaxDimension: number = 5e7;
```

#### MaxFov

```ts
MaxFov: number = 360;
```

#### MaxRotAngle

```ts
MaxRotAngle: number = 360;
```

#### MinDimension

```ts
MinDimension: number = 5;
```

#### MinFov

```ts
MinFov: number = 0;
```

#### MinRotAngle

```ts
MinRotAngle: number = 0;
```

***

### hipsSurvey

```ts
hipsSurvey: string = "";
```

Defined in: stores/HipsQueryStore/HipsQueryStore.ts:24

The HiPS survey to be used.

***

### isLoading

```ts
isLoading: boolean = false;
```

Defined in: stores/HipsQueryStore/HipsQueryStore.ts:40

Whether the query is in progress.

***

### object

```ts
object: string = "";
```

Defined in: stores/HipsQueryStore/HipsQueryStore.ts:28

The object name on which the output image will be centered.

***

### projection

```ts
projection: HipsProjection = HipsProjection.TAN;
```

Defined in: stores/HipsQueryStore/HipsQueryStore.ts:36

The projection type of the output image.

***

### rotationAngle

```ts
rotationAngle: number = 0;
```

Defined in: stores/HipsQueryStore/HipsQueryStore.ts:38

The rotation angle of the output image.

***

### size

```ts
size: Point2D;
```

Defined in: stores/HipsQueryStore/HipsQueryStore.ts:26

The width and height of the output image.

***

### surveyList

```ts
surveyList: HipsSurvey[] = [];
```

Defined in: stores/HipsQueryStore/HipsQueryStore.ts:22

A list of available HiPS surveys.

***

### PROJECTION_OPTION_MAP

```ts
readonly static PROJECTION_OPTION_MAP: Map<HipsProjection, string>;
```

Defined in: stores/HipsQueryStore/HipsQueryStore.ts:65

HiPS projection types and their descriptions.

## Accessors

### isDimensionValid

#### Get Signature

```ts
get isDimensionValid(): boolean;
```

Defined in: stores/HipsQueryStore/HipsQueryStore.ts:47

##### Returns

`boolean`

***

### isFovValid

#### Get Signature

```ts
get isFovValid(): boolean;
```

Defined in: stores/HipsQueryStore/HipsQueryStore.ts:51

##### Returns

`boolean`

***

### isRotAngleValid

#### Get Signature

```ts
get isRotAngleValid(): boolean;
```

Defined in: stores/HipsQueryStore/HipsQueryStore.ts:55

##### Returns

`boolean`

***

### isValid

#### Get Signature

```ts
get isValid(): boolean;
```

Defined in: stores/HipsQueryStore/HipsQueryStore.ts:43

Whether the current state is valid for a HiPS data query.

##### Returns

`boolean`

***

### pixelSize

#### Get Signature

```ts
get pixelSize(): number;
```

Defined in: stores/HipsQueryStore/HipsQueryStore.ts:59

##### Returns

`number`

***

### Instance

#### Get Signature

```ts
get static Instance(): HipsQueryStore;
```

Defined in: stores/HipsQueryStore/HipsQueryStore.ts:105

##### Returns

`HipsQueryStore`

## Methods

### clear()

```ts
clear(): void;
```

Defined in: stores/HipsQueryStore/HipsQueryStore.ts:206

Resets the input parameters.

#### Returns

`void`

***

### queryByCenter()

```ts
queryByCenter(): Promise<void>;
```

Defined in: stores/HipsQueryStore/HipsQueryStore.ts:243

Sends a HiPS data query by the center coordinates.

#### Returns

`Promise`\<`void`>

***

### queryByObject()

```ts
queryByObject(): Promise<void>;
```

Defined in: stores/HipsQueryStore/HipsQueryStore.ts:218

Sends a HiPS data query by the object name.

#### Returns

`Promise`\<`void`>

***

### setCenterX()

```ts
setCenterX(x): void;
```

Defined in: stores/HipsQueryStore/HipsQueryStore.ts:153

Sets the center x coordinate of the output image.

#### Parameters

##### x

`number`

The center x coordinate to set.

#### Returns

`void`

***

### setCenterY()

```ts
setCenterY(y): void;
```

Defined in: stores/HipsQueryStore/HipsQueryStore.ts:161

Sets the center y coordinate of the output image.

#### Parameters

##### y

`number`

The center y coordinate to set.

#### Returns

`void`

***

### setCoordsys()

```ts
setCoordsys(coordsys): void;
```

Defined in: stores/HipsQueryStore/HipsQueryStore.ts:177

Sets the coordinate system of the output image.

#### Parameters

##### coordsys

[`HipsCoord`](https://cartavis.org/carta-frontend/api/enums/enumerations/HipsCoord.md)

The coordinate system to set.

#### Returns

`void`

***

### setFov()

```ts
setFov(fov): void;
```

Defined in: stores/HipsQueryStore/HipsQueryStore.ts:169

Sets the field of view of the output image.

#### Parameters

##### fov

`number`

The field of view to set (degree).

#### Returns

`void`

***

### setHeight()

```ts
setHeight(height): void;
```

Defined in: stores/HipsQueryStore/HipsQueryStore.ts:137

Sets the height of the output image.

#### Parameters

##### height

`number`

The height to set.

#### Returns

`void`

***

### setHipsSurvey()

```ts
setHipsSurvey(hipsSurvey): void;
```

Defined in: stores/HipsQueryStore/HipsQueryStore.ts:121

Sets the HiPS survey to be used.

#### Parameters

##### hipsSurvey

`string`

The HiPS survey to set.

#### Returns

`void`

***

### setIsLoading()

```ts
setIsLoading(isLoading): void;
```

Defined in: stores/HipsQueryStore/HipsQueryStore.ts:201

Updates the query state.

#### Parameters

##### isLoading

`boolean`

Whether the query is in progress.

#### Returns

`void`

***

### setObject()

```ts
setObject(object): void;
```

Defined in: stores/HipsQueryStore/HipsQueryStore.ts:145

Sets the object name on which the output image will be centered.

#### Parameters

##### object

`string`

The object name to set.

#### Returns

`void`

***

### setProjection()

```ts
setProjection(projection): void;
```

Defined in: stores/HipsQueryStore/HipsQueryStore.ts:185

Sets the projection type of the output image.

#### Parameters

##### projection

[`HipsProjection`](https://cartavis.org/carta-frontend/api/enums/enumerations/HipsProjection.md)

The projection type to set.

#### Returns

`void`

***

### setRotationAngle()

```ts
setRotationAngle(rotationAngle): void;
```

Defined in: stores/HipsQueryStore/HipsQueryStore.ts:193

Sets the rotation angle of the output image.

#### Parameters

##### rotationAngle

`number`

The rotation angle to set (degree).

#### Returns

`void`

***

### setWidth()

```ts
setWidth(width): void;
```

Defined in: stores/HipsQueryStore/HipsQueryStore.ts:129

Sets the width of the output image.

#### Parameters

##### width

`number`

The width to set.

#### Returns

`void`
