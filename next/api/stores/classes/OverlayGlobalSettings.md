> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: OverlayGlobalSettings

Defined in: [src/stores/OverlayStore/OverlayStore.ts:263](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L263)

## Constructors

### Constructor

```ts
new OverlayGlobalSettings(): OverlayGlobalSettings;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:330](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L330)

#### Returns

`OverlayGlobalSettings`

## Properties

### color

```ts
color: string;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:265](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L265)

***

### defaultEpoch

```ts
defaultEpoch: string;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:272](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L272)

***

### defaultEquinox

```ts
defaultEquinox: string;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:271](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L271)

***

### defaultSystem

```ts
defaultSystem: SystemType = SystemType.Auto;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:270](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L270)

***

### isValidWcs

```ts
isValidWcs: boolean = false;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:273](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L273)

***

### labelType

```ts
labelType: LabelType = LabelType.Exterior;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:264](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L264)

***

### system

```ts
system: SystemType = SystemType.Auto;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:267](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L267)

***

### tolerance

```ts
tolerance: number = 2;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:266](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L266)

## Accessors

### explicitSystem

#### Get Signature

```ts
get explicitSystem(): SystemType | undefined;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:318](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L318)

##### Returns

[`SystemType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/SystemType.md) | `undefined`

## Methods

### applyConfig()

```ts
applyConfig(config): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:358](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L358)

Applies everything but the coordinate system. [OverlaySettings.applyConfig](https://cartavis.org/carta-frontend/next/api/stores/classes/OverlaySettings.md#applyconfig) applies the system.
When the config leaves out the color, the color follows the user's preference.

#### Parameters

##### config

\| `Partial`\<`Record`\<keyof [`OverlayGlobalConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/OverlayGlobalConfig.md), `unknown`>>
\| `undefined`

#### Returns

`void`

***

### setColor()

```ts
setColor(color): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:335](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L335)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:393](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L393)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:389](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L389)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:385](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L385)

#### Parameters

##### system

[`SystemType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/SystemType.md)

#### Returns

`void`

***

### setLabelType()

```ts
setLabelType(labelType): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:368](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L368)

#### Parameters

##### labelType

[`LabelType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/LabelType.md)

#### Returns

`void`

***

### setSystem()

```ts
setSystem(system): Promise<void>;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:372](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L372)

#### Parameters

##### system

[`SystemType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/SystemType.md)

#### Returns

`Promise`\<`void`>

***

### setTolerance()

```ts
setTolerance(tolerance): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:364](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L364)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:397](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L397)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:275](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L275)

#### Parameters

##### frame?

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)

#### Returns

`string`

***

### toConfig()

```ts
toConfig(): OverlayGlobalConfig;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:340](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L340)

#### Returns

[`OverlayGlobalConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/OverlayGlobalConfig.md)
