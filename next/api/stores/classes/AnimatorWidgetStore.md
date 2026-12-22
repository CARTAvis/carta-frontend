> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: AnimatorWidgetStore

Defined in: [src/stores/Widgets/AnimatorWidgetStore/AnimatorWidgetStore.ts:47](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/AnimatorWidgetStore/AnimatorWidgetStore.ts#L47)

A store whose state can be saved as a config and applied again.

`TInput` is the type that [ConfigurableStore.applyConfig](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md#applyconfig) accepts. It is the config itself
when the config is validated before it reaches the store. It is [Persisted](https://cartavis.org/carta-frontend/next/api/models/index.md#persisted) when the store
validates the config.

## Implements

- [`AnimatorWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/AnimatorWidgetConfig.md)
- [`ConfigurableStore`](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md)\<[`AnimatorWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/AnimatorWidgetConfig.md), [`Persisted`](https://cartavis.org/carta-frontend/next/api/models/index.md#persisted)\<[`AnimatorWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/AnimatorWidgetConfig.md)>>
- [`WorkspaceLayoutConfigurable`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceLayoutConfigurable.md)\<[`AnimatorWorkspaceLayoutConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/AnimatorWorkspaceLayoutConfig.md)>

## Constructors

### Constructor

```ts
new AnimatorWidgetStore(): AnimatorWidgetStore;
```

Defined in: [src/stores/Widgets/AnimatorWidgetStore/AnimatorWidgetStore.ts:161](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/AnimatorWidgetStore/AnimatorWidgetStore.ts#L161)

#### Returns

`AnimatorWidgetStore`

## Properties

### ianaTimeZone

```ts
ianaTimeZone: string | null = DEFAULT_ANIMATOR_WIDGET_CONFIG.ianaTimeZone;
```

Defined in: [src/stores/Widgets/AnimatorWidgetStore/AnimatorWidgetStore.ts:52](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/AnimatorWidgetStore/AnimatorWidgetStore.ts#L52)

#### Implementation of

[`AnimatorWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/AnimatorWidgetConfig.md).[`ianaTimeZone`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/AnimatorWidgetConfig.md#ianatimezone)

***

### isoTimePrecision

```ts
isoTimePrecision: IsoTimePrecision = DEFAULT_ANIMATOR_WIDGET_CONFIG.isoTimePrecision;
```

Defined in: [src/stores/Widgets/AnimatorWidgetStore/AnimatorWidgetStore.ts:54](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/AnimatorWidgetStore/AnimatorWidgetStore.ts#L54)

#### Implementation of

[`AnimatorWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/AnimatorWidgetConfig.md).[`isoTimePrecision`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/AnimatorWidgetConfig.md#isotimeprecision)

***

### numericTimePrecision

```ts
numericTimePrecision: number | null = DEFAULT_ANIMATOR_WIDGET_CONFIG.numericTimePrecision;
```

Defined in: [src/stores/Widgets/AnimatorWidgetStore/AnimatorWidgetStore.ts:55](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/AnimatorWidgetStore/AnimatorWidgetStore.ts#L55)

#### Implementation of

[`AnimatorWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/AnimatorWidgetConfig.md).[`numericTimePrecision`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/AnimatorWidgetConfig.md#numerictimeprecision)

***

### relativeReferenceMjdUtc

```ts
relativeReferenceMjdUtc: number | null = DEFAULT_ANIMATOR_WIDGET_CONFIG.relativeReferenceMjdUtc;
```

Defined in: [src/stores/Widgets/AnimatorWidgetStore/AnimatorWidgetStore.ts:57](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/AnimatorWidgetStore/AnimatorWidgetStore.ts#L57)

#### Implementation of

[`AnimatorWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/AnimatorWidgetConfig.md).[`relativeReferenceMjdUtc`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/AnimatorWidgetConfig.md#relativereferencemjdutc)

***

### relativeTimeReference

```ts
relativeTimeReference: RelativeTimeReference = DEFAULT_ANIMATOR_WIDGET_CONFIG.relativeTimeReference;
```

Defined in: [src/stores/Widgets/AnimatorWidgetStore/AnimatorWidgetStore.ts:56](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/AnimatorWidgetStore/AnimatorWidgetStore.ts#L56)

#### Implementation of

[`AnimatorWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/AnimatorWidgetConfig.md).[`relativeTimeReference`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/AnimatorWidgetConfig.md#relativetimereference)

***

### relativeTimeUnit

```ts
relativeTimeUnit: RelativeTimeUnit = DEFAULT_ANIMATOR_WIDGET_CONFIG.relativeTimeUnit;
```

Defined in: [src/stores/Widgets/AnimatorWidgetStore/AnimatorWidgetStore.ts:58](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/AnimatorWidgetStore/AnimatorWidgetStore.ts#L58)

#### Implementation of

[`AnimatorWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/AnimatorWidgetConfig.md).[`relativeTimeUnit`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/AnimatorWidgetConfig.md#relativetimeunit)

***

### timeLabelFormat

```ts
timeLabelFormat: TimeLabelFormat = DEFAULT_ANIMATOR_WIDGET_CONFIG.timeLabelFormat;
```

Defined in: [src/stores/Widgets/AnimatorWidgetStore/AnimatorWidgetStore.ts:50](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/AnimatorWidgetStore/AnimatorWidgetStore.ts#L50)

#### Implementation of

[`AnimatorWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/AnimatorWidgetConfig.md).[`timeLabelFormat`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/AnimatorWidgetConfig.md#timelabelformat)

***

### timeScale

```ts
timeScale: TimeScale = DEFAULT_ANIMATOR_WIDGET_CONFIG.timeScale;
```

Defined in: [src/stores/Widgets/AnimatorWidgetStore/AnimatorWidgetStore.ts:53](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/AnimatorWidgetStore/AnimatorWidgetStore.ts#L53)

#### Implementation of

[`AnimatorWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/AnimatorWidgetConfig.md).[`timeScale`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/AnimatorWidgetConfig.md#timescale)

***

### timeZoneMode

```ts
timeZoneMode: TimeZoneMode = DEFAULT_ANIMATOR_WIDGET_CONFIG.timeZoneMode;
```

Defined in: [src/stores/Widgets/AnimatorWidgetStore/AnimatorWidgetStore.ts:51](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/AnimatorWidgetStore/AnimatorWidgetStore.ts#L51)

#### Implementation of

[`AnimatorWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/AnimatorWidgetConfig.md).[`timeZoneMode`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/AnimatorWidgetConfig.md#timezonemode)

***

### widgetId

```ts
widgetId: string = "";
```

Defined in: [src/stores/Widgets/AnimatorWidgetStore/AnimatorWidgetStore.ts:49](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/AnimatorWidgetStore/AnimatorWidgetStore.ts#L49)

The own ID of the widget. A workspace finds the widget of a settings panel by this ID.

## Methods

### applyConfig()

```ts
applyConfig(config): void;
```

Defined in: [src/stores/Widgets/AnimatorWidgetStore/AnimatorWidgetStore.ts:102](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/AnimatorWidgetStore/AnimatorWidgetStore.ts#L102)

#### Parameters

##### config

[`Persisted`](https://cartavis.org/carta-frontend/next/api/models/index.md#persisted)\<[`AnimatorWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/AnimatorWidgetConfig.md)>

#### Returns

`void`

#### Implementation of

[`ConfigurableStore`](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md).[`applyConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md#applyconfig)

***

### applyWorkspaceLayoutConfig()

```ts
applyWorkspaceLayoutConfig(config): void;
```

Defined in: [src/stores/Widgets/AnimatorWidgetStore/AnimatorWidgetStore.ts:154](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/AnimatorWidgetStore/AnimatorWidgetStore.ts#L154)

#### Parameters

##### config

[`Persisted`](https://cartavis.org/carta-frontend/next/api/models/index.md#persisted)\<[`AnimatorWorkspaceLayoutConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/AnimatorWorkspaceLayoutConfig.md)>

#### Returns

`void`

#### Implementation of

[`WorkspaceLayoutConfigurable`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceLayoutConfigurable.md).[`applyWorkspaceLayoutConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceLayoutConfigurable.md#applyworkspacelayoutconfig)

***

### setIanaTimeZone()

```ts
setIanaTimeZone(timeZone): void;
```

Defined in: [src/stores/Widgets/AnimatorWidgetStore/AnimatorWidgetStore.ts:68](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/AnimatorWidgetStore/AnimatorWidgetStore.ts#L68)

#### Parameters

##### timeZone

`string`

#### Returns

`void`

***

### setIanaTimeZoneIfUnset()

```ts
setIanaTimeZoneIfUnset(timeZone): void;
```

Defined in: [src/stores/Widgets/AnimatorWidgetStore/AnimatorWidgetStore.ts:72](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/AnimatorWidgetStore/AnimatorWidgetStore.ts#L72)

#### Parameters

##### timeZone

`string`

#### Returns

`void`

***

### setIsoTimePrecision()

```ts
setIsoTimePrecision(precision): void;
```

Defined in: [src/stores/Widgets/AnimatorWidgetStore/AnimatorWidgetStore.ts:82](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/AnimatorWidgetStore/AnimatorWidgetStore.ts#L82)

#### Parameters

##### precision

[`IsoTimePrecision`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/IsoTimePrecision.md)

#### Returns

`void`

***

### setNumericTimePrecision()

```ts
setNumericTimePrecision(precision): void;
```

Defined in: [src/stores/Widgets/AnimatorWidgetStore/AnimatorWidgetStore.ts:86](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/AnimatorWidgetStore/AnimatorWidgetStore.ts#L86)

#### Parameters

##### precision

`number` | `null`

#### Returns

`void`

***

### setRelativeReferenceMjdUtc()

```ts
setRelativeReferenceMjdUtc(mjdUtc): void;
```

Defined in: [src/stores/Widgets/AnimatorWidgetStore/AnimatorWidgetStore.ts:94](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/AnimatorWidgetStore/AnimatorWidgetStore.ts#L94)

#### Parameters

##### mjdUtc

`number` | `null`

#### Returns

`void`

***

### setRelativeTimeReference()

```ts
setRelativeTimeReference(reference): void;
```

Defined in: [src/stores/Widgets/AnimatorWidgetStore/AnimatorWidgetStore.ts:90](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/AnimatorWidgetStore/AnimatorWidgetStore.ts#L90)

#### Parameters

##### reference

[`RelativeTimeReference`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/RelativeTimeReference.md)

#### Returns

`void`

***

### setRelativeTimeUnit()

```ts
setRelativeTimeUnit(unit): void;
```

Defined in: [src/stores/Widgets/AnimatorWidgetStore/AnimatorWidgetStore.ts:98](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/AnimatorWidgetStore/AnimatorWidgetStore.ts#L98)

#### Parameters

##### unit

[`RelativeTimeUnit`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/RelativeTimeUnit.md)

#### Returns

`void`

***

### setTimeLabelFormat()

```ts
setTimeLabelFormat(format): void;
```

Defined in: [src/stores/Widgets/AnimatorWidgetStore/AnimatorWidgetStore.ts:60](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/AnimatorWidgetStore/AnimatorWidgetStore.ts#L60)

#### Parameters

##### format

[`TimeLabelFormat`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/TimeLabelFormat.md)

#### Returns

`void`

***

### setTimeScale()

```ts
setTimeScale(scale): void;
```

Defined in: [src/stores/Widgets/AnimatorWidgetStore/AnimatorWidgetStore.ts:78](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/AnimatorWidgetStore/AnimatorWidgetStore.ts#L78)

#### Parameters

##### scale

[`TimeScale`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/TimeScale.md)

#### Returns

`void`

***

### setTimeZoneMode()

```ts
setTimeZoneMode(mode): void;
```

Defined in: [src/stores/Widgets/AnimatorWidgetStore/AnimatorWidgetStore.ts:64](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/AnimatorWidgetStore/AnimatorWidgetStore.ts#L64)

#### Parameters

##### mode

[`TimeZoneMode`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/TimeZoneMode.md)

#### Returns

`void`

***

### toConfig()

```ts
toConfig(): AnimatorWidgetConfig;
```

Defined in: [src/stores/Widgets/AnimatorWidgetStore/AnimatorWidgetStore.ts:140](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/AnimatorWidgetStore/AnimatorWidgetStore.ts#L140)

#### Returns

[`AnimatorWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/AnimatorWidgetConfig.md)

#### Implementation of

[`ConfigurableStore`](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md).[`toConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md#toconfig)

***

### toWorkspaceLayoutConfig()

```ts
toWorkspaceLayoutConfig(): AnimatorWorkspaceLayoutConfig;
```

Defined in: [src/stores/Widgets/AnimatorWidgetStore/AnimatorWidgetStore.ts:152](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/AnimatorWidgetStore/AnimatorWidgetStore.ts#L152)

#### Returns

[`AnimatorWorkspaceLayoutConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/AnimatorWorkspaceLayoutConfig.md)

#### Implementation of

[`WorkspaceLayoutConfigurable`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceLayoutConfigurable.md).[`toWorkspaceLayoutConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceLayoutConfigurable.md#toworkspacelayoutconfig)
