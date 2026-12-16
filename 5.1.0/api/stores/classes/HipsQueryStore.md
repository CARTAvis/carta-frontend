> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: HipsQueryStore

Defined in: stores/HipsQueryStore/HipsQueryStore.ts:55

Management of HiPS data queries.

## Constructors

### Constructor

```ts
new HipsQueryStore(): HipsQueryStore;
```

Defined in: stores/HipsQueryStore/HipsQueryStore.ts:149

#### Returns

`HipsQueryStore`

## Properties

### center

```ts
center: Point2D;
```

Defined in: stores/HipsQueryStore/HipsQueryStore.ts:67

The center coordinates of the output image.

***

### coordsys

```ts
coordsys: HipsCoord = HipsCoord.Icrs;
```

Defined in: stores/HipsQueryStore/HipsQueryStore.ts:71

The coordinate system of the output image.

***

### fov

```ts
fov: number = NaN;
```

Defined in: stores/HipsQueryStore/HipsQueryStore.ts:69

The field of view of the output image.

***

### HipsConstraint

```ts
readonly HipsConstraint: object;
```

Defined in: stores/HipsQueryStore/HipsQueryStore.ts:133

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

Defined in: stores/HipsQueryStore/HipsQueryStore.ts:61

The HiPS survey to be used.

***

### isLoading

```ts
isLoading: boolean = false;
```

Defined in: stores/HipsQueryStore/HipsQueryStore.ts:77

Whether the query is in progress.

***

### object

```ts
object: string = "";
```

Defined in: stores/HipsQueryStore/HipsQueryStore.ts:65

The object name on which the output image will be centered.

***

### projection

```ts
projection: HipsProjection = HipsProjection.TAN;
```

Defined in: stores/HipsQueryStore/HipsQueryStore.ts:73

The projection type of the output image.

***

### rotationAngle

```ts
rotationAngle: number = 0;
```

Defined in: stores/HipsQueryStore/HipsQueryStore.ts:75

The rotation angle of the output image.

***

### size

```ts
size: Point2D;
```

Defined in: stores/HipsQueryStore/HipsQueryStore.ts:63

The width and height of the output image.

***

### surveyList

```ts
surveyList: HipsSurvey[] = [];
```

Defined in: stores/HipsQueryStore/HipsQueryStore.ts:59

A list of available HiPS surveys.

***

### ProjectionOptionMap

```ts
readonly static ProjectionOptionMap: Map<HipsProjection, string>;
```

Defined in: stores/HipsQueryStore/HipsQueryStore.ts:102

HiPS projection types and their descriptions.

## Accessors

### isDimensionValid

#### Get Signature

```ts
get isDimensionValid(): boolean;
```

Defined in: stores/HipsQueryStore/HipsQueryStore.ts:84

##### Returns

`boolean`

***

### isFovValid

#### Get Signature

```ts
get isFovValid(): boolean;
```

Defined in: stores/HipsQueryStore/HipsQueryStore.ts:88

##### Returns

`boolean`

***

### isRotAngleValid

#### Get Signature

```ts
get isRotAngleValid(): boolean;
```

Defined in: stores/HipsQueryStore/HipsQueryStore.ts:92

##### Returns

`boolean`

***

### isValid

#### Get Signature

```ts
get isValid(): boolean;
```

Defined in: stores/HipsQueryStore/HipsQueryStore.ts:80

Whether the current state is valid for a HiPS data query.

##### Returns

`boolean`

***

### pixelSize

#### Get Signature

```ts
get pixelSize(): number;
```

Defined in: stores/HipsQueryStore/HipsQueryStore.ts:96

##### Returns

`number`

***

### Instance

#### Get Signature

```ts
get static Instance(): HipsQueryStore;
```

Defined in: stores/HipsQueryStore/HipsQueryStore.ts:142

##### Returns

`HipsQueryStore`

## Methods

### clear()

```ts
clear(): void;
```

Defined in: stores/HipsQueryStore/HipsQueryStore.ts:243

Resets the input parameters.

#### Returns

`void`

***

### queryByCenter()

```ts
queryByCenter(): Promise<void>;
```

Defined in: stores/HipsQueryStore/HipsQueryStore.ts:280

Sends a HiPS data query by the center coordinates.

#### Returns

`Promise`\<`void`>

***

### queryByObject()

```ts
queryByObject(): Promise<void>;
```

Defined in: stores/HipsQueryStore/HipsQueryStore.ts:255

Sends a HiPS data query by the object name.

#### Returns

`Promise`\<`void`>

***

### setCenterX()

```ts
setCenterX(x): void;
```

Defined in: stores/HipsQueryStore/HipsQueryStore.ts:190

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

Defined in: stores/HipsQueryStore/HipsQueryStore.ts:198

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

Defined in: stores/HipsQueryStore/HipsQueryStore.ts:214

Sets the coordinate system of the output image.

#### Parameters

##### coordsys

[`HipsCoord`](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/HipsCoord.md)

The coordinate system to set.

#### Returns

`void`

***

### setFov()

```ts
setFov(fov): void;
```

Defined in: stores/HipsQueryStore/HipsQueryStore.ts:206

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

Defined in: stores/HipsQueryStore/HipsQueryStore.ts:174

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

Defined in: stores/HipsQueryStore/HipsQueryStore.ts:158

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

Defined in: stores/HipsQueryStore/HipsQueryStore.ts:238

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

Defined in: stores/HipsQueryStore/HipsQueryStore.ts:182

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

Defined in: stores/HipsQueryStore/HipsQueryStore.ts:222

Sets the projection type of the output image.

#### Parameters

##### projection

[`HipsProjection`](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/HipsProjection.md)

The projection type to set.

#### Returns

`void`

***

### setRotationAngle()

```ts
setRotationAngle(rotationAngle): void;
```

Defined in: stores/HipsQueryStore/HipsQueryStore.ts:230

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

Defined in: stores/HipsQueryStore/HipsQueryStore.ts:166

Sets the width of the output image.

#### Parameters

##### width

`number`

The width to set.

#### Returns

`void`
