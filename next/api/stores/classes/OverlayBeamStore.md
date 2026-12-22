> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: OverlayBeamStore

Defined in: [src/stores/Frame/OverlayBeamStore/OverlayBeamStore.ts:6](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Frame/OverlayBeamStore/OverlayBeamStore.ts#L6)

## Constructors

### Constructor

```ts
new OverlayBeamStore(): OverlayBeamStore;
```

Defined in: [src/stores/Frame/OverlayBeamStore/OverlayBeamStore.ts:15](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Frame/OverlayBeamStore/OverlayBeamStore.ts#L15)

#### Returns

`OverlayBeamStore`

## Properties

### channelMapMode

```ts
channelMapMode: BeamOverlayMode = BeamOverlayMode.BottomLeft;
```

Defined in: [src/stores/Frame/OverlayBeamStore/OverlayBeamStore.ts:13](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Frame/OverlayBeamStore/OverlayBeamStore.ts#L13)

***

### color

```ts
color: string;
```

Defined in: [src/stores/Frame/OverlayBeamStore/OverlayBeamStore.ts:8](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Frame/OverlayBeamStore/OverlayBeamStore.ts#L8)

***

### isVisible

```ts
isVisible: boolean;
```

Defined in: [src/stores/Frame/OverlayBeamStore/OverlayBeamStore.ts:7](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Frame/OverlayBeamStore/OverlayBeamStore.ts#L7)

***

### shiftX

```ts
shiftX: number = 0;
```

Defined in: [src/stores/Frame/OverlayBeamStore/OverlayBeamStore.ts:11](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Frame/OverlayBeamStore/OverlayBeamStore.ts#L11)

***

### shiftY

```ts
shiftY: number = 0;
```

Defined in: [src/stores/Frame/OverlayBeamStore/OverlayBeamStore.ts:12](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Frame/OverlayBeamStore/OverlayBeamStore.ts#L12)

***

### type

```ts
type: BeamType;
```

Defined in: [src/stores/Frame/OverlayBeamStore/OverlayBeamStore.ts:9](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Frame/OverlayBeamStore/OverlayBeamStore.ts#L9)

***

### width

```ts
width: number;
```

Defined in: [src/stores/Frame/OverlayBeamStore/OverlayBeamStore.ts:10](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Frame/OverlayBeamStore/OverlayBeamStore.ts#L10)

## Methods

### setChannelMapMode()

```ts
setChannelMapMode(mode): void;
```

Defined in: [src/stores/Frame/OverlayBeamStore/OverlayBeamStore.ts:49](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Frame/OverlayBeamStore/OverlayBeamStore.ts#L49)

Sets the beam placement used in channel map mode.

#### Parameters

##### mode

[`BeamOverlayMode`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/BeamOverlayMode.md)

#### Returns

`void`

***

### setColor()

```ts
setColor(color): void;
```

Defined in: [src/stores/Frame/OverlayBeamStore/OverlayBeamStore.ts:28](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Frame/OverlayBeamStore/OverlayBeamStore.ts#L28)

#### Parameters

##### color

`string`

#### Returns

`void`

***

### setShiftX()

```ts
setShiftX(shift): void;
```

Defined in: [src/stores/Frame/OverlayBeamStore/OverlayBeamStore.ts:40](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Frame/OverlayBeamStore/OverlayBeamStore.ts#L40)

#### Parameters

##### shift

`number`

#### Returns

`void`

***

### setShiftY()

```ts
setShiftY(shift): void;
```

Defined in: [src/stores/Frame/OverlayBeamStore/OverlayBeamStore.ts:44](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Frame/OverlayBeamStore/OverlayBeamStore.ts#L44)

#### Parameters

##### shift

`number`

#### Returns

`void`

***

### setType()

```ts
setType(type): void;
```

Defined in: [src/stores/Frame/OverlayBeamStore/OverlayBeamStore.ts:32](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Frame/OverlayBeamStore/OverlayBeamStore.ts#L32)

#### Parameters

##### type

[`BeamType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/BeamType.md)

#### Returns

`void`

***

### setVisible()

```ts
setVisible(isVisible): void;
```

Defined in: [src/stores/Frame/OverlayBeamStore/OverlayBeamStore.ts:24](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Frame/OverlayBeamStore/OverlayBeamStore.ts#L24)

#### Parameters

##### isVisible

`boolean`

#### Returns

`void`

***

### setWidth()

```ts
setWidth(width): void;
```

Defined in: [src/stores/Frame/OverlayBeamStore/OverlayBeamStore.ts:36](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Frame/OverlayBeamStore/OverlayBeamStore.ts#L36)

#### Parameters

##### width

`number`

#### Returns

`void`
