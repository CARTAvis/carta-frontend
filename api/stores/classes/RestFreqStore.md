> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: RestFreqStore

Defined in: stores/Frame/RestFreqStore/RestFreqStore.ts:6

## Constructors

### Constructor

```ts
new RestFreqStore(headerRestFreq): RestFreqStore;
```

Defined in: stores/Frame/RestFreqStore/RestFreqStore.ts:29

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

Defined in: stores/Frame/RestFreqStore/RestFreqStore.ts:8

***

### headerRestFreq

```ts
readonly headerRestFreq: Freq;
```

Defined in: stores/Frame/RestFreqStore/RestFreqStore.ts:7

## Accessors

### defaultInfo

#### Get Signature

```ts
get defaultInfo(): string | undefined;
```

Defined in: stores/Frame/RestFreqStore/RestFreqStore.ts:25

##### Returns

`string` | `undefined`

***

### isInvalidInput

#### Get Signature

```ts
get isInvalidInput(): boolean;
```

Defined in: stores/Frame/RestFreqStore/RestFreqStore.ts:17

##### Returns

`boolean`

***

### isResetDisabled

#### Get Signature

```ts
get isResetDisabled(): boolean;
```

Defined in: stores/Frame/RestFreqStore/RestFreqStore.ts:21

##### Returns

`boolean`

***

### restFreqInHz

#### Get Signature

```ts
get restFreqInHz(): number | undefined;
```

Defined in: stores/Frame/RestFreqStore/RestFreqStore.ts:10

##### Returns

`number` | `undefined`

## Methods

### restoreDefaults()

```ts
restoreDefaults(): void;
```

Defined in: stores/Frame/RestFreqStore/RestFreqStore.ts:55

Reset the rest frequency to the value and unit of the header.

#### Returns

`void`

***

### setCustomUnit()

```ts
setCustomUnit(val): void;
```

Defined in: stores/Frame/RestFreqStore/RestFreqStore.ts:48

Set the unit of the rest frequency. Customize the rest frequency value using [setCustomVal](#setcustomval).

#### Parameters

##### val

[`FrequencyUnit`](https://cartavis.org/carta-frontend/api/enums/enumerations/FrequencyUnit.md)

Unit of rest frequency in [FrequencyUnit](https://cartavis.org/carta-frontend/api/enums/enumerations/FrequencyUnit.md).

#### Returns

`void`

***

### setCustomVal()

```ts
setCustomVal(val): void;
```

Defined in: stores/Frame/RestFreqStore/RestFreqStore.ts:40

Customize the rest frequency value. Set unit using [setCustomUnit](#setcustomunit).

#### Parameters

##### val

`number`

Value of rest frequency.

#### Returns

`void`
