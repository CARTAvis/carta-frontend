> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: TimeSeriesStore

Defined in: [src/stores/TimeSeriesStore/TimeSeriesStore.ts:22](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/TimeSeriesStore/TimeSeriesStore.ts#L22)

Manages the virtual time-series axis: an ordered mapping over explicitly selected
member images, sorted by observation time.

## Accessors

### currentElement

#### Get Signature

```ts
get currentElement(): TimeSeriesElement | undefined;
```

Defined in: [src/stores/TimeSeriesStore/TimeSeriesStore.ts:98](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/TimeSeriesStore/TimeSeriesStore.ts#L98)

The element matching the active image.

##### Returns

[`TimeSeriesElement`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/TimeSeriesElement.md) | `undefined`

***

### currentIndex

#### Get Signature

```ts
get currentIndex(): number;
```

Defined in: [src/stores/TimeSeriesStore/TimeSeriesStore.ts:89](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/TimeSeriesStore/TimeSeriesStore.ts#L89)

The index of the active loaded image, or -1 when the active item is not in the series.

##### Returns

`number`

***

### elements

#### Get Signature

```ts
get elements(): TimeSeriesElement[];
```

Defined in: [src/stores/TimeSeriesStore/TimeSeriesStore.ts:79](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/TimeSeriesStore/TimeSeriesStore.ts#L79)

The virtual time-series axis, sorted by ascending observation time.

##### Returns

[`TimeSeriesElement`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/TimeSeriesElement.md)\[]

***

### members

#### Get Signature

```ts
get members(): FrameStore[];
```

Defined in: [src/stores/TimeSeriesStore/TimeSeriesStore.ts:34](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/TimeSeriesStore/TimeSeriesStore.ts#L34)

Images explicitly selected as members of the time series.

##### Returns

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)\[]

***

### Instance

#### Get Signature

```ts
get static Instance(): TimeSeriesStore;
```

Defined in: [src/stores/TimeSeriesStore/TimeSeriesStore.ts:26](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/TimeSeriesStore/TimeSeriesStore.ts#L26)

##### Returns

`TimeSeriesStore`

## Methods

### canBeMember()

```ts
canBeMember(frame): boolean;
```

Defined in: [src/stores/TimeSeriesStore/TimeSeriesStore.ts:42](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/TimeSeriesStore/TimeSeriesStore.ts#L42)

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)

#### Returns

`boolean`

***

### clearMembers()

```ts
clearMembers(): void;
```

Defined in: [src/stores/TimeSeriesStore/TimeSeriesStore.ts:72](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/TimeSeriesStore/TimeSeriesStore.ts#L72)

#### Returns

`void`

***

### ensureActiveElement()

```ts
ensureActiveElement(): void;
```

Defined in: [src/stores/TimeSeriesStore/TimeSeriesStore.ts:116](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/TimeSeriesStore/TimeSeriesStore.ts#L116)

Selects the first time-series element when the active image is outside the series.

#### Returns

`void`

***

### first()

```ts
first(): void;
```

Defined in: [src/stores/TimeSeriesStore/TimeSeriesStore.ts:137](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/TimeSeriesStore/TimeSeriesStore.ts#L137)

#### Returns

`void`

***

### isMember()

```ts
isMember(frame): boolean;
```

Defined in: [src/stores/TimeSeriesStore/TimeSeriesStore.ts:38](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/TimeSeriesStore/TimeSeriesStore.ts#L38)

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)

#### Returns

`boolean`

***

### last()

```ts
last(): void;
```

Defined in: [src/stores/TimeSeriesStore/TimeSeriesStore.ts:141](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/TimeSeriesStore/TimeSeriesStore.ts#L141)

#### Returns

`void`

***

### next()

```ts
next(): void;
```

Defined in: [src/stores/TimeSeriesStore/TimeSeriesStore.ts:122](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/TimeSeriesStore/TimeSeriesStore.ts#L122)

#### Returns

`void`

***

### prev()

```ts
prev(): void;
```

Defined in: [src/stores/TimeSeriesStore/TimeSeriesStore.ts:129](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/TimeSeriesStore/TimeSeriesStore.ts#L129)

#### Returns

`void`

***

### setIndex()

```ts
setIndex(index): void;
```

Defined in: [src/stores/TimeSeriesStore/TimeSeriesStore.ts:103](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/TimeSeriesStore/TimeSeriesStore.ts#L103)

Switches the active image to the given element of the series.

#### Parameters

##### index

`number`

#### Returns

`void`

***

### setMember()

```ts
setMember(frame, isMember): boolean;
```

Defined in: [src/stores/TimeSeriesStore/TimeSeriesStore.ts:47](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/TimeSeriesStore/TimeSeriesStore.ts#L47)

Adds or removes an image from the time series. Invalid-time and preview images cannot be added.

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)

##### isMember

`boolean`

#### Returns

`boolean`

***

### setMembers()

```ts
setMembers(frames, isMember): number;
```

Defined in: [src/stores/TimeSeriesStore/TimeSeriesStore.ts:68](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/TimeSeriesStore/TimeSeriesStore.ts#L68)

Adds or removes multiple images in a single action and returns the number changed.

#### Parameters

##### frames

readonly [`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)\[]

##### isMember

`boolean`

#### Returns

`number`

***

### toggleMember()

```ts
toggleMember(frame): boolean;
```

Defined in: [src/stores/TimeSeriesStore/TimeSeriesStore.ts:63](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/TimeSeriesStore/TimeSeriesStore.ts#L63)

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)

#### Returns

`boolean`
