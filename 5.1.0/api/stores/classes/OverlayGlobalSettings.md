> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: OverlayGlobalSettings

Defined in: stores/OverlayStore/OverlayStore.ts:87

## Constructors

### Constructor

```ts
new OverlayGlobalSettings(): OverlayGlobalSettings;
```

Defined in: stores/OverlayStore/OverlayStore.ts:156

#### Returns

`OverlayGlobalSettings`

## Properties

### color

```ts
color: string;
```

Defined in: stores/OverlayStore/OverlayStore.ts:89

***

### defaultSystem

```ts
defaultSystem: SystemType;
```

Defined in: stores/OverlayStore/OverlayStore.ts:94

***

### labelType

```ts
labelType: LabelType;
```

Defined in: stores/OverlayStore/OverlayStore.ts:88

***

### system

```ts
system: SystemType;
```

Defined in: stores/OverlayStore/OverlayStore.ts:91

***

### tolerance

```ts
tolerance: number;
```

Defined in: stores/OverlayStore/OverlayStore.ts:90

***

### validWcs

```ts
validWcs: boolean;
```

Defined in: stores/OverlayStore/OverlayStore.ts:95

## Accessors

### explicitSystem

#### Get Signature

```ts
get explicitSystem(): SystemType;
```

Defined in: stores/OverlayStore/OverlayStore.ts:144

##### Returns

[`SystemType`](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/SystemType.md)

## Methods

### setColor()

```ts
setColor(color): void;
```

Defined in: stores/OverlayStore/OverlayStore.ts:167

#### Parameters

##### color

`string`

#### Returns

`void`

***

### setDefaultSystem()

```ts
setDefaultSystem(system): void;
```

Defined in: stores/OverlayStore/OverlayStore.ts:193

#### Parameters

##### system

[`SystemType`](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/SystemType.md)

#### Returns

`void`

***

### setLabelType()

```ts
setLabelType(labelType): void;
```

Defined in: stores/OverlayStore/OverlayStore.ts:176

#### Parameters

##### labelType

[`LabelType`](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/LabelType.md)

#### Returns

`void`

***

### setSystem()

```ts
setSystem(system): Promise<void>;
```

Defined in: stores/OverlayStore/OverlayStore.ts:180

#### Parameters

##### system

[`SystemType`](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/SystemType.md)

#### Returns

`Promise`\<`void`>

***

### setTolerance()

```ts
setTolerance(tolerance): void;
```

Defined in: stores/OverlayStore/OverlayStore.ts:172

#### Parameters

##### tolerance

`number`

#### Returns

`void`

***

### setValidWcs()

```ts
setValidWcs(validWcs): void;
```

Defined in: stores/OverlayStore/OverlayStore.ts:197

#### Parameters

##### validWcs

`boolean`

#### Returns

`void`

***

### styleString()

```ts
styleString(frame?): string;
```

Defined in: stores/OverlayStore/OverlayStore.ts:97

#### Parameters

##### frame?

[`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md)

#### Returns

`string`
