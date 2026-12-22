> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: RestFreqStore

Defined in: [src/stores/Frame/RestFreqStore/RestFreqStore.ts:6](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RestFreqStore/RestFreqStore.ts#L6)

## Constructors

### Constructor

```ts
new RestFreqStore(headerRestFreq): RestFreqStore;
```

Defined in: [src/stores/Frame/RestFreqStore/RestFreqStore.ts:30](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RestFreqStore/RestFreqStore.ts#L30)

#### Parameters

##### headerRestFreq

`number`

#### Returns

`RestFreqStore`

## Properties

### customRestFreq

```ts
customRestFreq: Freq;
```

Defined in: [src/stores/Frame/RestFreqStore/RestFreqStore.ts:8](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RestFreqStore/RestFreqStore.ts#L8)

***

### headerRestFreq

```ts
readonly headerRestFreq: Freq;
```

Defined in: [src/stores/Frame/RestFreqStore/RestFreqStore.ts:7](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RestFreqStore/RestFreqStore.ts#L7)

## Accessors

### defaultInfo

#### Get Signature

```ts
get defaultInfo(): string | undefined;
```

Defined in: [src/stores/Frame/RestFreqStore/RestFreqStore.ts:26](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RestFreqStore/RestFreqStore.ts#L26)

##### Returns

`string` | `undefined`

***

### isInvalidInput

#### Get Signature

```ts
get isInvalidInput(): boolean;
```

Defined in: [src/stores/Frame/RestFreqStore/RestFreqStore.ts:18](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RestFreqStore/RestFreqStore.ts#L18)

Whether the rest frequency is not a positive number.

##### Returns

`boolean`

***

### isResetDisabled

#### Get Signature

```ts
get isResetDisabled(): boolean;
```

Defined in: [src/stores/Frame/RestFreqStore/RestFreqStore.ts:22](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RestFreqStore/RestFreqStore.ts#L22)

##### Returns

`boolean`

***

### restFreqInHz

#### Get Signature

```ts
get restFreqInHz(): number | undefined;
```

Defined in: [src/stores/Frame/RestFreqStore/RestFreqStore.ts:10](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RestFreqStore/RestFreqStore.ts#L10)

##### Returns

`number` | `undefined`

## Methods

### restoreDefaults()

```ts
restoreDefaults(): void;
```

Defined in: [src/stores/Frame/RestFreqStore/RestFreqStore.ts:56](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RestFreqStore/RestFreqStore.ts#L56)

Reset the rest frequency to the value and unit of the header.

#### Returns

`void`

***

### setCustomUnit()

```ts
setCustomUnit(val): void;
```

Defined in: [src/stores/Frame/RestFreqStore/RestFreqStore.ts:49](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RestFreqStore/RestFreqStore.ts#L49)

Set the unit of the rest frequency. Customize the rest frequency value using [setCustomVal](#setcustomval).

#### Parameters

##### val

[`FrequencyUnit`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/FrequencyUnit.md)

Unit of rest frequency in [FrequencyUnit](https://cartavis.org/carta-frontend/next/api/enums/enumerations/FrequencyUnit.md).

#### Returns

`void`

***

### setCustomVal()

```ts
setCustomVal(val): void;
```

Defined in: [src/stores/Frame/RestFreqStore/RestFreqStore.ts:41](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/RestFreqStore/RestFreqStore.ts#L41)

Customize the rest frequency value. Set unit using [setCustomUnit](#setcustomunit).

#### Parameters

##### val

`number`

Value of rest frequency.

#### Returns

`void`
