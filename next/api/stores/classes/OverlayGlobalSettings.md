> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: OverlayGlobalSettings

Defined in: [src/stores/OverlayStore/OverlayStore.ts:263](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/OverlayStore/OverlayStore.ts#L263)

## Constructors

### Constructor

```ts
new OverlayGlobalSettings(): OverlayGlobalSettings;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:327](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/OverlayStore/OverlayStore.ts#L327)

#### Returns

`OverlayGlobalSettings`

## Properties

### color

```ts
color: string;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:265](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/OverlayStore/OverlayStore.ts#L265)

***

### defaultEpoch

```ts
defaultEpoch: string;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:272](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/OverlayStore/OverlayStore.ts#L272)

***

### defaultEquinox

```ts
defaultEquinox: string;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:271](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/OverlayStore/OverlayStore.ts#L271)

***

### defaultSystem

```ts
defaultSystem: SystemType = SystemType.Auto;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:270](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/OverlayStore/OverlayStore.ts#L270)

***

### isValidWcs

```ts
isValidWcs: boolean = false;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:273](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/OverlayStore/OverlayStore.ts#L273)

***

### labelType

```ts
labelType: LabelType = LabelType.Exterior;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:264](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/OverlayStore/OverlayStore.ts#L264)

***

### system

```ts
system: SystemType = SystemType.Auto;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:267](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/OverlayStore/OverlayStore.ts#L267)

***

### tolerance

```ts
tolerance: number = 2;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:266](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/OverlayStore/OverlayStore.ts#L266)

## Accessors

### explicitSystem

#### Get Signature

```ts
get explicitSystem(): SystemType | undefined;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:315](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/OverlayStore/OverlayStore.ts#L315)

##### Returns

[`SystemType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/SystemType.md) | `undefined`

## Methods

### applyConfig()

```ts
applyConfig(config): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:355](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/OverlayStore/OverlayStore.ts#L355)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:332](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/OverlayStore/OverlayStore.ts#L332)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:390](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/OverlayStore/OverlayStore.ts#L390)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:386](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/OverlayStore/OverlayStore.ts#L386)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:382](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/OverlayStore/OverlayStore.ts#L382)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:365](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/OverlayStore/OverlayStore.ts#L365)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:369](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/OverlayStore/OverlayStore.ts#L369)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:361](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/OverlayStore/OverlayStore.ts#L361)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:394](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/OverlayStore/OverlayStore.ts#L394)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:275](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/OverlayStore/OverlayStore.ts#L275)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:337](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/OverlayStore/OverlayStore.ts#L337)

#### Returns

[`OverlayGlobalConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/OverlayGlobalConfig.md)
