> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: HipsQueryStore

Defined in: [src/stores/HipsQueryStore/HipsQueryStore.ts:18](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/HipsQueryStore/HipsQueryStore.ts#L18)

Management of HiPS data queries.

## Constructors

### Constructor

```ts
new HipsQueryStore(): HipsQueryStore;
```

Defined in: [src/stores/HipsQueryStore/HipsQueryStore.ts:114](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/HipsQueryStore/HipsQueryStore.ts#L114)

#### Returns

`HipsQueryStore`

## Properties

### center

```ts
center: Point2D;
```

Defined in: [src/stores/HipsQueryStore/HipsQueryStore.ts:30](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/HipsQueryStore/HipsQueryStore.ts#L30)

The center coordinates of the output image.

***

### coordsys

```ts
coordsys: HipsCoord = HipsCoord.Icrs;
```

Defined in: [src/stores/HipsQueryStore/HipsQueryStore.ts:34](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/HipsQueryStore/HipsQueryStore.ts#L34)

The coordinate system of the output image.

***

### fov

```ts
fov: number = NaN;
```

Defined in: [src/stores/HipsQueryStore/HipsQueryStore.ts:32](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/HipsQueryStore/HipsQueryStore.ts#L32)

The field of view of the output image.

***

### hipsConstraint

```ts
readonly hipsConstraint: object;
```

Defined in: [src/stores/HipsQueryStore/HipsQueryStore.ts:98](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/HipsQueryStore/HipsQueryStore.ts#L98)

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

Defined in: [src/stores/HipsQueryStore/HipsQueryStore.ts:24](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/HipsQueryStore/HipsQueryStore.ts#L24)

The HiPS survey to be used.

***

### isLoading

```ts
isLoading: boolean = false;
```

Defined in: [src/stores/HipsQueryStore/HipsQueryStore.ts:42](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/HipsQueryStore/HipsQueryStore.ts#L42)

Whether the query is in progress.

***

### isQueryByObject

```ts
isQueryByObject: boolean = true;
```

Defined in: [src/stores/HipsQueryStore/HipsQueryStore.ts:40](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/HipsQueryStore/HipsQueryStore.ts#L40)

Whether the form queries by an object name. Otherwise it queries by the center.

***

### object

```ts
object: string = "";
```

Defined in: [src/stores/HipsQueryStore/HipsQueryStore.ts:28](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/HipsQueryStore/HipsQueryStore.ts#L28)

The object name on which the output image will be centered.

***

### projection

```ts
projection: HipsProjection = HipsProjection.TAN;
```

Defined in: [src/stores/HipsQueryStore/HipsQueryStore.ts:36](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/HipsQueryStore/HipsQueryStore.ts#L36)

The projection type of the output image.

***

### rotationAngle

```ts
rotationAngle: number = 0;
```

Defined in: [src/stores/HipsQueryStore/HipsQueryStore.ts:38](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/HipsQueryStore/HipsQueryStore.ts#L38)

The rotation angle of the output image.

***

### size

```ts
size: Point2D;
```

Defined in: [src/stores/HipsQueryStore/HipsQueryStore.ts:26](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/HipsQueryStore/HipsQueryStore.ts#L26)

The width and height of the output image.

***

### surveyList

```ts
surveyList: HipsSurvey[] = [];
```

Defined in: [src/stores/HipsQueryStore/HipsQueryStore.ts:22](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/HipsQueryStore/HipsQueryStore.ts#L22)

A list of available HiPS surveys.

***

### PROJECTION_OPTION_MAP

```ts
readonly static PROJECTION_OPTION_MAP: Map<HipsProjection, string>;
```

Defined in: [src/stores/HipsQueryStore/HipsQueryStore.ts:67](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/HipsQueryStore/HipsQueryStore.ts#L67)

HiPS projection types and their descriptions.

## Accessors

### isDimensionValid

#### Get Signature

```ts
get isDimensionValid(): boolean;
```

Defined in: [src/stores/HipsQueryStore/HipsQueryStore.ts:49](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/HipsQueryStore/HipsQueryStore.ts#L49)

##### Returns

`boolean`

***

### isFovValid

#### Get Signature

```ts
get isFovValid(): boolean;
```

Defined in: [src/stores/HipsQueryStore/HipsQueryStore.ts:53](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/HipsQueryStore/HipsQueryStore.ts#L53)

##### Returns

`boolean`

***

### isRotAngleValid

#### Get Signature

```ts
get isRotAngleValid(): boolean;
```

Defined in: [src/stores/HipsQueryStore/HipsQueryStore.ts:57](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/HipsQueryStore/HipsQueryStore.ts#L57)

##### Returns

`boolean`

***

### isValid

#### Get Signature

```ts
get isValid(): boolean;
```

Defined in: [src/stores/HipsQueryStore/HipsQueryStore.ts:45](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/HipsQueryStore/HipsQueryStore.ts#L45)

Whether the current state is valid for a HiPS data query.

##### Returns

`boolean`

***

### pixelSize

#### Get Signature

```ts
get pixelSize(): number;
```

Defined in: [src/stores/HipsQueryStore/HipsQueryStore.ts:61](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/HipsQueryStore/HipsQueryStore.ts#L61)

##### Returns

`number`

***

### Instance

#### Get Signature

```ts
get static Instance(): HipsQueryStore;
```

Defined in: [src/stores/HipsQueryStore/HipsQueryStore.ts:107](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/HipsQueryStore/HipsQueryStore.ts#L107)

##### Returns

`HipsQueryStore`

## Methods

### applyWorkspaceConfig()

```ts
applyWorkspaceConfig(config): void;
```

Defined in: [src/stores/HipsQueryStore/HipsQueryStore.ts:141](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/HipsQueryStore/HipsQueryStore.ts#L141)

Applies the fields that a workspace saved. A field that is not valid, or that is left out, is set to its default.

#### Parameters

##### config

[`WorkspaceHipsQuery`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceHipsQuery.md)

#### Returns

`void`

***

### clear()

```ts
clear(): void;
```

Defined in: [src/stores/HipsQueryStore/HipsQueryStore.ts:243](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/HipsQueryStore/HipsQueryStore.ts#L243)

Resets the input parameters.

#### Returns

`void`

***

### queryByCenter()

```ts
queryByCenter(): Promise<void>;
```

Defined in: [src/stores/HipsQueryStore/HipsQueryStore.ts:280](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/HipsQueryStore/HipsQueryStore.ts#L280)

Sends a HiPS data query by the center coordinates.

#### Returns

`Promise`\<`void`>

***

### queryByObject()

```ts
queryByObject(): Promise<void>;
```

Defined in: [src/stores/HipsQueryStore/HipsQueryStore.ts:255](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/HipsQueryStore/HipsQueryStore.ts#L255)

Sends a HiPS data query by the object name.

#### Returns

`Promise`\<`void`>

***

### setCenterX()

```ts
setCenterX(x): void;
```

Defined in: [src/stores/HipsQueryStore/HipsQueryStore.ts:190](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/HipsQueryStore/HipsQueryStore.ts#L190)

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

Defined in: [src/stores/HipsQueryStore/HipsQueryStore.ts:198](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/HipsQueryStore/HipsQueryStore.ts#L198)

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

Defined in: [src/stores/HipsQueryStore/HipsQueryStore.ts:214](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/HipsQueryStore/HipsQueryStore.ts#L214)

Sets the coordinate system of the output image.

#### Parameters

##### coordsys

[`HipsCoord`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/HipsCoord.md)

The coordinate system to set.

#### Returns

`void`

***

### setFov()

```ts
setFov(fov): void;
```

Defined in: [src/stores/HipsQueryStore/HipsQueryStore.ts:206](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/HipsQueryStore/HipsQueryStore.ts#L206)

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

Defined in: [src/stores/HipsQueryStore/HipsQueryStore.ts:174](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/HipsQueryStore/HipsQueryStore.ts#L174)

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

Defined in: [src/stores/HipsQueryStore/HipsQueryStore.ts:158](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/HipsQueryStore/HipsQueryStore.ts#L158)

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

Defined in: [src/stores/HipsQueryStore/HipsQueryStore.ts:238](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/HipsQueryStore/HipsQueryStore.ts#L238)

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

Defined in: [src/stores/HipsQueryStore/HipsQueryStore.ts:182](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/HipsQueryStore/HipsQueryStore.ts#L182)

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

Defined in: [src/stores/HipsQueryStore/HipsQueryStore.ts:222](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/HipsQueryStore/HipsQueryStore.ts#L222)

Sets the projection type of the output image.

#### Parameters

##### projection

[`HipsProjection`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/HipsProjection.md)

The projection type to set.

#### Returns

`void`

***

### setQueryByObject()

```ts
setQueryByObject(isQueryByObject): void;
```

Defined in: [src/stores/HipsQueryStore/HipsQueryStore.ts:119](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/HipsQueryStore/HipsQueryStore.ts#L119)

#### Parameters

##### isQueryByObject

`boolean`

#### Returns

`void`

***

### setRotationAngle()

```ts
setRotationAngle(rotationAngle): void;
```

Defined in: [src/stores/HipsQueryStore/HipsQueryStore.ts:230](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/HipsQueryStore/HipsQueryStore.ts#L230)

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

Defined in: [src/stores/HipsQueryStore/HipsQueryStore.ts:166](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/HipsQueryStore/HipsQueryStore.ts#L166)

Sets the width of the output image.

#### Parameters

##### width

`number`

The width to set.

#### Returns

`void`

***

### toWorkspaceConfig()

```ts
toWorkspaceConfig(): WorkspaceHipsQuery;
```

Defined in: [src/stores/HipsQueryStore/HipsQueryStore.ts:124](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/HipsQueryStore/HipsQueryStore.ts#L124)

Returns the fields of the form that a workspace saves. A number that is not set is left out.

#### Returns

[`WorkspaceHipsQuery`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceHipsQuery.md)
