> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: OverlayGlobalSettings

Defined in: [src/stores/OverlayStore/OverlayStore.ts:263](https://github.com/CARTAvis/carta-frontend/blob/5240b32e2ab2dd370ae40145fdc3940b0133b51d/src/stores/OverlayStore/OverlayStore.ts#L263)

## Constructors

### Constructor

```ts
new OverlayGlobalSettings(): OverlayGlobalSettings;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:329](https://github.com/CARTAvis/carta-frontend/blob/5240b32e2ab2dd370ae40145fdc3940b0133b51d/src/stores/OverlayStore/OverlayStore.ts#L329)

#### Returns

`OverlayGlobalSettings`

## Properties

### color

```ts
color: string;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:265](https://github.com/CARTAvis/carta-frontend/blob/5240b32e2ab2dd370ae40145fdc3940b0133b51d/src/stores/OverlayStore/OverlayStore.ts#L265)

***

### defaultEpoch

```ts
defaultEpoch: string;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:272](https://github.com/CARTAvis/carta-frontend/blob/5240b32e2ab2dd370ae40145fdc3940b0133b51d/src/stores/OverlayStore/OverlayStore.ts#L272)

***

### defaultEquinox

```ts
defaultEquinox: string;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:271](https://github.com/CARTAvis/carta-frontend/blob/5240b32e2ab2dd370ae40145fdc3940b0133b51d/src/stores/OverlayStore/OverlayStore.ts#L271)

***

### defaultSystem

```ts
defaultSystem: SystemType = SystemType.Auto;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:270](https://github.com/CARTAvis/carta-frontend/blob/5240b32e2ab2dd370ae40145fdc3940b0133b51d/src/stores/OverlayStore/OverlayStore.ts#L270)

***

### isValidWcs

```ts
isValidWcs: boolean = false;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:273](https://github.com/CARTAvis/carta-frontend/blob/5240b32e2ab2dd370ae40145fdc3940b0133b51d/src/stores/OverlayStore/OverlayStore.ts#L273)

***

### labelType

```ts
labelType: LabelType = LabelType.Exterior;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:264](https://github.com/CARTAvis/carta-frontend/blob/5240b32e2ab2dd370ae40145fdc3940b0133b51d/src/stores/OverlayStore/OverlayStore.ts#L264)

***

### system

```ts
system: SystemType = SystemType.Auto;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:267](https://github.com/CARTAvis/carta-frontend/blob/5240b32e2ab2dd370ae40145fdc3940b0133b51d/src/stores/OverlayStore/OverlayStore.ts#L267)

***

### tolerance

```ts
tolerance: number = 2;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:266](https://github.com/CARTAvis/carta-frontend/blob/5240b32e2ab2dd370ae40145fdc3940b0133b51d/src/stores/OverlayStore/OverlayStore.ts#L266)

## Accessors

### explicitSystem

#### Get Signature

```ts
get explicitSystem(): SystemType | undefined;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:317](https://github.com/CARTAvis/carta-frontend/blob/5240b32e2ab2dd370ae40145fdc3940b0133b51d/src/stores/OverlayStore/OverlayStore.ts#L317)

##### Returns

[`SystemType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/SystemType.md) | `undefined`

## Methods

### applyConfig()

```ts
applyConfig(config): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:357](https://github.com/CARTAvis/carta-frontend/blob/5240b32e2ab2dd370ae40145fdc3940b0133b51d/src/stores/OverlayStore/OverlayStore.ts#L357)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:334](https://github.com/CARTAvis/carta-frontend/blob/5240b32e2ab2dd370ae40145fdc3940b0133b51d/src/stores/OverlayStore/OverlayStore.ts#L334)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:392](https://github.com/CARTAvis/carta-frontend/blob/5240b32e2ab2dd370ae40145fdc3940b0133b51d/src/stores/OverlayStore/OverlayStore.ts#L392)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:388](https://github.com/CARTAvis/carta-frontend/blob/5240b32e2ab2dd370ae40145fdc3940b0133b51d/src/stores/OverlayStore/OverlayStore.ts#L388)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:384](https://github.com/CARTAvis/carta-frontend/blob/5240b32e2ab2dd370ae40145fdc3940b0133b51d/src/stores/OverlayStore/OverlayStore.ts#L384)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:367](https://github.com/CARTAvis/carta-frontend/blob/5240b32e2ab2dd370ae40145fdc3940b0133b51d/src/stores/OverlayStore/OverlayStore.ts#L367)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:371](https://github.com/CARTAvis/carta-frontend/blob/5240b32e2ab2dd370ae40145fdc3940b0133b51d/src/stores/OverlayStore/OverlayStore.ts#L371)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:363](https://github.com/CARTAvis/carta-frontend/blob/5240b32e2ab2dd370ae40145fdc3940b0133b51d/src/stores/OverlayStore/OverlayStore.ts#L363)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:396](https://github.com/CARTAvis/carta-frontend/blob/5240b32e2ab2dd370ae40145fdc3940b0133b51d/src/stores/OverlayStore/OverlayStore.ts#L396)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:275](https://github.com/CARTAvis/carta-frontend/blob/5240b32e2ab2dd370ae40145fdc3940b0133b51d/src/stores/OverlayStore/OverlayStore.ts#L275)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:339](https://github.com/CARTAvis/carta-frontend/blob/5240b32e2ab2dd370ae40145fdc3940b0133b51d/src/stores/OverlayStore/OverlayStore.ts#L339)

#### Returns

[`OverlayGlobalConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/OverlayGlobalConfig.md)
