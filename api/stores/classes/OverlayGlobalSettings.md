> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: OverlayGlobalSettings

Defined in: stores/OverlayStore/OverlayStore.ts:19

## Constructors

### Constructor

```ts
new OverlayGlobalSettings(): OverlayGlobalSettings;
```

Defined in: stores/OverlayStore/OverlayStore.ts:83

#### Returns

`OverlayGlobalSettings`

## Properties

### color

```ts
color: string;
```

Defined in: stores/OverlayStore/OverlayStore.ts:21

***

### defaultEpoch

```ts
defaultEpoch: string;
```

Defined in: stores/OverlayStore/OverlayStore.ts:28

***

### defaultEquinox

```ts
defaultEquinox: string;
```

Defined in: stores/OverlayStore/OverlayStore.ts:27

***

### defaultSystem

```ts
defaultSystem: SystemType = SystemType.Auto;
```

Defined in: stores/OverlayStore/OverlayStore.ts:26

***

### isValidWcs

```ts
isValidWcs: boolean = false;
```

Defined in: stores/OverlayStore/OverlayStore.ts:29

***

### labelType

```ts
labelType: LabelType = LabelType.Exterior;
```

Defined in: stores/OverlayStore/OverlayStore.ts:20

***

### system

```ts
system: SystemType = SystemType.Auto;
```

Defined in: stores/OverlayStore/OverlayStore.ts:23

***

### tolerance

```ts
tolerance: number = 2;
```

Defined in: stores/OverlayStore/OverlayStore.ts:22

## Accessors

### explicitSystem

#### Get Signature

```ts
get explicitSystem(): SystemType | undefined;
```

Defined in: stores/OverlayStore/OverlayStore.ts:71

##### Returns

[`SystemType`](https://cartavis.org/carta-frontend/api/enums/enumerations/SystemType.md) | `undefined`

## Methods

### setColor()

```ts
setColor(color): void;
```

Defined in: stores/OverlayStore/OverlayStore.ts:88

#### Parameters

##### color

`string`

#### Returns

`void`

***

### setDefaultEpoch()

```ts
setDefaultEpoch(epoch): void;
```

Defined in: stores/OverlayStore/OverlayStore.ts:122

#### Parameters

##### epoch

`string`

#### Returns

`void`

***

### setDefaultEquinox()

```ts
setDefaultEquinox(equinox): void;
```

Defined in: stores/OverlayStore/OverlayStore.ts:118

#### Parameters

##### equinox

`string`

#### Returns

`void`

***

### setDefaultSystem()

```ts
setDefaultSystem(system): void;
```

Defined in: stores/OverlayStore/OverlayStore.ts:114

#### Parameters

##### system

[`SystemType`](https://cartavis.org/carta-frontend/api/enums/enumerations/SystemType.md)

#### Returns

`void`

***

### setLabelType()

```ts
setLabelType(labelType): void;
```

Defined in: stores/OverlayStore/OverlayStore.ts:97

#### Parameters

##### labelType

[`LabelType`](https://cartavis.org/carta-frontend/api/enums/enumerations/LabelType.md)

#### Returns

`void`

***

### setSystem()

```ts
setSystem(system): Promise<void>;
```

Defined in: stores/OverlayStore/OverlayStore.ts:101

#### Parameters

##### system

[`SystemType`](https://cartavis.org/carta-frontend/api/enums/enumerations/SystemType.md)

#### Returns

`Promise`\<`void`>

***

### setTolerance()

```ts
setTolerance(tolerance): void;
```

Defined in: stores/OverlayStore/OverlayStore.ts:93

#### Parameters

##### tolerance

`number`

#### Returns

`void`

***

### setValidWcs()

```ts
setValidWcs(isValidWcs): void;
```

Defined in: stores/OverlayStore/OverlayStore.ts:126

#### Parameters

##### isValidWcs

`boolean`

#### Returns

`void`

***

### styleString()

```ts
styleString(frame?): string;
```

Defined in: stores/OverlayStore/OverlayStore.ts:31

#### Parameters

##### frame?

[`FrameStore`](https://cartavis.org/carta-frontend/api/stores/classes/FrameStore.md)

#### Returns

`string`
