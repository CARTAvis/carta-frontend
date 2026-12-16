> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: RestFreqStore

Defined in: stores/Frame/RestFreqStore/RestFreqStore.ts:5

## Constructors

### Constructor

```ts
new RestFreqStore(headerRestFreq): RestFreqStore;
```

Defined in: stores/Frame/RestFreqStore/RestFreqStore.ts:28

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

Defined in: stores/Frame/RestFreqStore/RestFreqStore.ts:7

***

### headerRestFreq

```ts
readonly headerRestFreq: Freq;
```

Defined in: stores/Frame/RestFreqStore/RestFreqStore.ts:6

## Accessors

### defaultInfo

#### Get Signature

```ts
get defaultInfo(): string;
```

Defined in: stores/Frame/RestFreqStore/RestFreqStore.ts:24

##### Returns

`string`

***

### inValidInput

#### Get Signature

```ts
get inValidInput(): boolean;
```

Defined in: stores/Frame/RestFreqStore/RestFreqStore.ts:16

##### Returns

`boolean`

***

### resetDisable

#### Get Signature

```ts
get resetDisable(): boolean;
```

Defined in: stores/Frame/RestFreqStore/RestFreqStore.ts:20

##### Returns

`boolean`

***

### restFreqInHz

#### Get Signature

```ts
get restFreqInHz(): number;
```

Defined in: stores/Frame/RestFreqStore/RestFreqStore.ts:9

##### Returns

`number`

## Methods

### restoreDefaults()

```ts
restoreDefaults(): void;
```

Defined in: stores/Frame/RestFreqStore/RestFreqStore.ts:54

Reset the rest frequency to the value and unit of the header.

#### Returns

`void`

***

### setCustomUnit()

```ts
setCustomUnit(val): void;
```

Defined in: stores/Frame/RestFreqStore/RestFreqStore.ts:47

Set the unit of the rest frequency. Customize the rest frequency value using [setCustomVal](#setcustomval).

#### Parameters

##### val

[`FrequencyUnit`](https://cartavis.org/carta-frontend/5.1.0/api/models/enumerations/FrequencyUnit.md)

Unit of rest frequency in [FrequencyUnit](https://cartavis.org/carta-frontend/5.1.0/api/models/enumerations/FrequencyUnit.md).

#### Returns

`void`

***

### setCustomVal()

```ts
setCustomVal(val): void;
```

Defined in: stores/Frame/RestFreqStore/RestFreqStore.ts:39

Customize the rest frequency value. Set unit using [setCustomUnit](#setcustomunit).

#### Parameters

##### val

`number`

Value of rest frequency.

#### Returns

`void`
