> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: RegionSetStore

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:39](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionSetStore.ts#L39)

## Constructors

### Constructor

```ts
new RegionSetStore(
   frame, 
   preference, 
   backendService
): RegionSetStore;
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:57](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionSetStore.ts#L57)

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)

##### preference

[`PreferenceStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/PreferenceStore.md)

##### backendService

[`BackendService`](https://cartavis.org/carta-frontend/next/api/services/classes/BackendService.md)

#### Returns

`RegionSetStore`

## Properties

### focusedRegion

```ts
focusedRegion: RegionStore | null;
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:41](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionSetStore.ts#L41)

***

### isHoverImage

```ts
isHoverImage: Boolean = false;
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:46](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionSetStore.ts#L46)

***

### isLocked

```ts
isLocked: boolean = false;
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:45](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionSetStore.ts#L45)

***

### mode

```ts
mode: RegionMode = RegionMode.MOVING;
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:43](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionSetStore.ts#L43)

***

### newRegionType

```ts
newRegionType: RegionType;
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:44](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionSetStore.ts#L44)

***

### regions

```ts
regions: RegionStore[] = [];
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:40](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionSetStore.ts#L40)

***

### selectedRegionIds

```ts
selectedRegionIds: Set<number>;
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:42](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionSetStore.ts#L42)

## Accessors

### areAllEditableRegionsLocked

#### Get Signature

```ts
get areAllEditableRegionsLocked(): boolean;
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:107](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionSetStore.ts#L107)

##### Returns

`boolean`

***

### areAllSelectedRegionsLocked

#### Get Signature

```ts
get areAllSelectedRegionsLocked(): boolean;
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:94](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionSetStore.ts#L94)

##### Returns

`boolean`

***

### editableRegionsList

#### Get Signature

```ts
get editableRegionsList(): RegionStore[];
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:86](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionSetStore.ts#L86)

##### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md)\[]

***

### editableRegionsOpacity

#### Get Signature

```ts
get editableRegionsOpacity(): RegionOpacity;
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:103](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionSetStore.ts#L103)

##### Returns

[`RegionOpacity`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/RegionOpacity.md)

***

### isNewRegionAnnotation

#### Get Signature

```ts
get isNewRegionAnnotation(): boolean;
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:493](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionSetStore.ts#L493)

##### Returns

`boolean`

***

### regionList

#### Get Signature

```ts
get regionList(): object[];
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:466](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionSetStore.ts#L466)

Returns an array of region IDs and types in the region set.

##### Returns

`object`\[]

***

### regionMap

#### Get Signature

```ts
get regionMap(): Map<number, RegionStore>;
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:475](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionSetStore.ts#L475)

Returns a map associating region IDs with their corresponding RegionStore instances.

##### Returns

`Map`\<`number`, [`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md)>

***

### regionsAndAnnotationsForRender

#### Get Signature

```ts
get regionsAndAnnotationsForRender(): RegionStore[];
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:489](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionSetStore.ts#L489)

##### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md)\[]

***

### selectedRegionCount

#### Get Signature

```ts
get selectedRegionCount(): number;
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:78](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionSetStore.ts#L78)

##### Returns

`number`

***

### selectedRegionsList

#### Get Signature

```ts
get selectedRegionsList(): RegionStore[];
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:82](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionSetStore.ts#L82)

##### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md)\[]

***

### selectedRegionsOpacity

#### Get Signature

```ts
get selectedRegionsOpacity(): RegionOpacity;
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:99](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionSetStore.ts#L99)

##### Returns

[`RegionOpacity`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/RegionOpacity.md)

***

### visibleEditableRegionsList

#### Get Signature

```ts
get visibleEditableRegionsList(): RegionStore[];
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:90](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionSetStore.ts#L90)

##### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md)\[]

## Methods

### addAnnCompassRegion()

```ts
addAnnCompassRegion(
   point, 
   length, 
   isTemporary?
): RegionStore;
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:552](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionSetStore.ts#L552)

#### Parameters

##### point

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

##### length

`number`

##### isTemporary?

`boolean` = `false`

#### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md)

***

### addAnnEllipticalRegion()

```ts
addAnnEllipticalRegion(
   center, 
   semiMajor, 
   semiMinor, 
   isTemporary?
): RegionStore;
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:528](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionSetStore.ts#L528)

#### Parameters

##### center

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

##### semiMajor

`number`

##### semiMinor

`number`

##### isTemporary?

`boolean` = `false`

#### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md)

***

### addAnnLineRegion()

```ts
addAnnLineRegion(points, isTemporary?): RegionStore;
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:536](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionSetStore.ts#L536)

#### Parameters

##### points

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[]

##### isTemporary?

`boolean` = `false`

#### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md)

***

### addAnnPointRegion()

```ts
addAnnPointRegion(
   center, 
   shape?, 
   isCursorRegion?
): RegionStore;
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:520](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionSetStore.ts#L520)

#### Parameters

##### center

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

##### shape?

`any`

##### isCursorRegion?

`boolean` = `false`

#### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md)

***

### addAnnPolygonalRegion()

```ts
addAnnPolygonalRegion(points, isTemporary?): RegionStore;
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:532](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionSetStore.ts#L532)

#### Parameters

##### points

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[]

##### isTemporary?

`boolean` = `false`

#### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md)

***

### addAnnPolylineRegion()

```ts
addAnnPolylineRegion(points, isTemporary?): RegionStore;
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:540](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionSetStore.ts#L540)

#### Parameters

##### points

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[]

##### isTemporary?

`boolean` = `false`

#### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md)

***

### addAnnRectangularRegion()

```ts
addAnnRectangularRegion(
   center, 
   width, 
   height, 
   isTemporary?
): RegionStore;
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:524](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionSetStore.ts#L524)

#### Parameters

##### center

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

##### width

`number`

##### height

`number`

##### isTemporary?

`boolean` = `false`

#### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md)

***

### addAnnRulerRegion()

```ts
addAnnRulerRegion(points, isTemporary?): RegionStore;
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:556](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionSetStore.ts#L556)

#### Parameters

##### points

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[]

##### isTemporary?

`boolean` = `false`

#### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md)

***

### addAnnTextRegion()

```ts
addAnnTextRegion(
   center, 
   width, 
   height, 
   isTemporary?
): RegionStore;
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:548](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionSetStore.ts#L548)

#### Parameters

##### center

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

##### width

`number`

##### height

`number`

##### isTemporary?

`boolean` = `false`

#### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md)

***

### addAnnVectorRegion()

```ts
addAnnVectorRegion(points, isTemporary?): RegionStore;
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:544](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionSetStore.ts#L544)

#### Parameters

##### points

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[]

##### isTemporary?

`boolean` = `false`

#### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md)

***

### addEllipticalRegion()

```ts
addEllipticalRegion(
   center, 
   semiMajor, 
   semiMinor, 
   isTemporary?
): RegionStore;
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:505](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionSetStore.ts#L505)

#### Parameters

##### center

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

##### semiMajor

`number`

##### semiMinor

`number`

##### isTemporary?

`boolean` = `false`

#### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md)

***

### addExistingRegion()

```ts
addExistingRegion(
   points, 
   rotation, 
   regionType, 
   regionId, 
   name, 
   color, 
   lineWidth, 
   dashes, 
   isTemporary?, 
   annotationStyles?
): RegionStore;
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:560](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionSetStore.ts#L560)

#### Parameters

##### points

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[]

##### rotation

`number`

##### regionType

`RegionType`

##### regionId

`number`

##### name

`string`

##### color

`string` | `undefined`

##### lineWidth

`number` | `undefined`

##### dashes

`number`\[] | `undefined`

##### isTemporary?

`boolean` = `true`

##### annotationStyles?

`any`

#### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md)

***

### addExistingRegionAsync()

```ts
addExistingRegionAsync(
   points, 
   rotation, 
   regionType, 
   name, 
   color, 
   lineWidth, 
   dashes, 
   annotationStyles?, 
   requestedId?
): Promise<RegionStore | undefined>;
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:620](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionSetStore.ts#L620)

Adds a region like [addExistingRegion](#addexistingregion), and resolves when the backend answers. See
[addExistingRegionsAsync](#addexistingregionsasync).

#### Parameters

##### points

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[]

##### rotation

`number`

##### regionType

`RegionType`

##### name

`string`

##### color

`string`

##### lineWidth

`number`

##### dashes

`number`\[]

##### annotationStyles?

`any`

##### requestedId?

`number` = `-1`

a positive ID to ask the backend for, or -1 (the default) for a new ID.

#### Returns

`Promise`\<[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md) | `undefined`>

***

### addExistingRegionsAsync()

```ts
addExistingRegionsAsync(regions): Promise<(RegionStore | undefined)[]>;
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:651](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionSetStore.ts#L651)

Adds regions like [addExistingRegion](#addexistingregion), and resolves when the backend has answered for
all of them. The regions are added at once and get their IDs at once, so that the views draw
them once instead of once for each region.

Each region has a temporary ID until the backend gives it one. Then it cannot share an ID with
another region, even while the backend has not answered yet. The temporary ID is below every
ID in [RegionId](https://cartavis.org/carta-frontend/next/api/enums/enumerations/RegionId.md). An ID such as -1 would be taken for the whole image. A region that the
backend does not give an ID is removed again.

A positive `requestedId` asks the backend for that ID. When no region has it, the backend uses
it for the new region. Otherwise the backend updates that region instead, so the caller must
make sure that the ID is free. Leave it out, or give -1, for a new ID.

#### Parameters

##### regions

[`ExistingRegionSettings`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/ExistingRegionSettings.md)\[]

#### Returns

`Promise`\<([`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md) | `undefined`)\[]>

the regions in the given order, with undefined for each region the backend refused.

***

### addLineRegion()

```ts
addLineRegion(points, isTemporary?): RegionStore;
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:513](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionSetStore.ts#L513)

#### Parameters

##### points

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[]

##### isTemporary?

`boolean` = `false`

#### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md)

***

### addPointRegion()

```ts
addPointRegion(center, isCursorRegion?): RegionStore;
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:497](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionSetStore.ts#L497)

#### Parameters

##### center

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

##### isCursorRegion?

`boolean` = `false`

#### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md)

***

### addPolygonalRegion()

```ts
addPolygonalRegion(points, isTemporary?): RegionStore;
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:509](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionSetStore.ts#L509)

#### Parameters

##### points

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[]

##### isTemporary?

`boolean` = `false`

#### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md)

***

### addPolylineRegion()

```ts
addPolylineRegion(points, isTemporary?): RegionStore;
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:517](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionSetStore.ts#L517)

#### Parameters

##### points

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[]

##### isTemporary?

`boolean` = `false`

#### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md)

***

### addRectangularRegion()

```ts
addRectangularRegion(
   center, 
   width, 
   height, 
   isTemporary?
): RegionStore;
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:501](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionSetStore.ts#L501)

#### Parameters

##### center

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

##### width

`number`

##### height

`number`

##### isTemporary?

`boolean` = `false`

#### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md)

***

### addRegionAsync()

```ts
addRegionAsync(
   regionType, 
   points, 
   rotation?, 
   regionName?
): Promise<RegionStore>;
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:695](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionSetStore.ts#L695)

Adds a new region and returns the corresponding RegionStore object.

#### Parameters

##### regionType

`RegionType`

Type of the region.

##### points

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[]

Points defining the shape of the region. For rectangles, ellipses, text annotations, and compass annotations, provide \[center, size]; for other types, provide an array of positions.

##### rotation?

`number` = `0`

Rotation angle of the region in degrees. Only applicable for rectangles, ellipses, and text annotations.

##### regionName?

`string` = `""`

Optional name for the region. If it is not provided or is an empty string, a default name will be applied.

#### Returns

`Promise`\<[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md)>

A promise that resolves to the RegionStore object representing the added region.

#### Throws

An error when a point is not finite, such as the null point that a scripting client sends for a world
coordinate outside the image projection. No region is added then.

***

### applyRegionBoxSelection()

```ts
applyRegionBoxSelection(regionIds): void;
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:218](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionSetStore.ts#L218)

#### Parameters

##### regionIds

`number`\[]

#### Returns

`void`

***

### beginRegionDrag()

```ts
beginRegionDrag(origin): void;
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:409](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionSetStore.ts#L409)

#### Parameters

##### origin

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md)

#### Returns

`void`

***

### clearSelection()

```ts
clearSelection(): void;
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:126](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionSetStore.ts#L126)

#### Returns

`void`

***

### deleteRegion()

```ts
deleteRegion(region): void;
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:834](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionSetStore.ts#L834)

#### Parameters

##### region

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md)

#### Returns

`void`

***

### endRegionDrag()

```ts
endRegionDrag(origin): void;
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:422](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionSetStore.ts#L422)

#### Parameters

##### origin

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md)

#### Returns

`void`

***

### getTempRegionId()

```ts
getTempRegionId(): number;
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:454](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionSetStore.ts#L454)

#### Returns

`number`

***

### isRegionInMultiSelection()

```ts
isRegionInMultiSelection(region): boolean;
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:122](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionSetStore.ts#L122)

#### Parameters

##### region

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md) | `null` | `undefined`

#### Returns

`boolean`

***

### migrateRegionsFromExistingSet()

```ts
migrateRegionsFromExistingSet(
   sourceRegionSet, 
   spatialTransformAST, 
   isForward?
): RegionStore[];
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:881](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionSetStore.ts#L881)

Copies the regions of a matched image to this set.

#### Parameters

##### sourceRegionSet

`RegionSetStore`

##### spatialTransformAST

`Mapping`

##### isForward?

`boolean` = `false`

#### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md)\[]

the regions that are not copied, because this image cannot show all of their points.

***

### replaceRegionId()

```ts
replaceRegionId(previousRegionId, regionId): void;
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:172](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionSetStore.ts#L172)

#### Parameters

##### previousRegionId

`number`

##### regionId

`number`

#### Returns

`void`

***

### selectAdjacentRegionFromList()

```ts
selectAdjacentRegionFromList(
   regions, 
   direction, 
   options?
): void;
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:293](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionSetStore.ts#L293)

#### Parameters

##### regions

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md)\[]

##### direction

`-1` | `1`

##### options?

`Pick`\<`AdjacentRegionOptions`, `"wrap"` | `"range"` | `"includeCursor"`> = `{}`

#### Returns

`void`

***

### selectAllRegions()

```ts
selectAllRegions(): void;
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:246](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionSetStore.ts#L246)

#### Returns

`void`

***

### selectNextRegion()

```ts
selectNextRegion(): void;
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:802](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionSetStore.ts#L802)

#### Returns

`void`

***

### selectPreviousRegion()

```ts
selectPreviousRegion(): void;
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:806](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionSetStore.ts#L806)

#### Returns

`void`

***

### selectRegionFromList()

```ts
selectRegionFromList(
   region, 
   regions, 
   options?
): void;
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:262](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionSetStore.ts#L262)

#### Parameters

##### region

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md)

##### regions

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md)\[]

##### options?

###### range?

`boolean`

###### toggle?

`boolean`

#### Returns

`void`

***

### selectSingleRegion()

```ts
selectSingleRegion(region): void;
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:158](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionSetStore.ts#L158)

#### Parameters

##### region

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md)

#### Returns

`void`

***

### setEditableRegionsOpacity()

```ts
setEditableRegionsOpacity(opacity): void;
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:826](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionSetStore.ts#L826)

#### Parameters

##### opacity

[`RegionOpacity`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/RegionOpacity.md)

#### Returns

`void`

***

### setFocusedRegion()

```ts
setFocusedRegion(region): void;
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:770](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionSetStore.ts#L770)

#### Parameters

##### region

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md)

#### Returns

`void`

***

### setIsHover()

```ts
setIsHover(isHover): void;
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:449](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionSetStore.ts#L449)

#### Parameters

##### isHover

`boolean`

#### Returns

`void`

***

### setLocked()

```ts
setLocked(shouldLock?): void;
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:1000](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionSetStore.ts#L1000)

#### Parameters

##### shouldLock?

`boolean`

#### Returns

`void`

***

### setMode()

```ts
setMode(mode): void;
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:868](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionSetStore.ts#L868)

#### Parameters

##### mode

`any`

#### Returns

`void`

***

### setNewRegionType()

```ts
setNewRegionType(type): void;
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:864](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionSetStore.ts#L864)

#### Parameters

##### type

`RegionType`

#### Returns

`void`

***

### setSelectionByIds()

```ts
setSelectionByIds(ids, focusRegionId?): void;
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:132](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionSetStore.ts#L132)

#### Parameters

##### ids

`number`\[]

##### focusRegionId?

`number`

#### Returns

`void`

***

### toggleEditableRegionsLocked()

```ts
toggleEditableRegionsLocked(): void;
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:821](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionSetStore.ts#L821)

#### Returns

`void`

***

### toggleEditableRegionsVisibility()

```ts
toggleEditableRegionsVisibility(): void;
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:830](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionSetStore.ts#L830)

#### Returns

`void`

***

### toggleMode()

```ts
toggleMode(): void;
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:872](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionSetStore.ts#L872)

#### Returns

`void`

***

### toggleRegionSelection()

```ts
toggleRegionSelection(region): void;
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:200](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionSetStore.ts#L200)

#### Parameters

##### region

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md)

#### Returns

`void`

***

### toggleSelectedRegionsLocked()

```ts
toggleSelectedRegionsLocked(): void;
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:815](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionSetStore.ts#L815)

#### Returns

`void`

***

### toggleSelectedRegionsVisibility()

```ts
toggleSelectedRegionsVisibility(): void;
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:810](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionSetStore.ts#L810)

#### Returns

`void`

***

### translateRegionDrag()

```ts
translateRegionDrag(origin, delta): void;
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:430](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionSetStore.ts#L430)

#### Parameters

##### origin

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md)

##### delta

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

#### Returns

`void`

***

### updateCursorRegionPosition()

```ts
updateCursorRegionPosition(pos): void;
```

Defined in: [src/stores/Frame/Region/RegionSetStore.ts:437](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionSetStore.ts#L437)

#### Parameters

##### pos

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

#### Returns

`void`
