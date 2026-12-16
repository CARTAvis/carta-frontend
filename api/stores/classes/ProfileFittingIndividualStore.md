> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: ProfileFittingIndividualStore

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:461

## Constructors

### Constructor

```ts
new ProfileFittingIndividualStore(): ProfileFittingIndividualStore;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:481

#### Returns

`ProfileFittingIndividualStore`

## Properties

### amp

```ts
amp: number = 0;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:463

***

### center

```ts
center: number = 0;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:462

***

### fwhm

```ts
fwhm: number = 0;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:464

***

### isLockedAmp

```ts
isLockedAmp: boolean = false;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:466

***

### isLockedCenter

```ts
isLockedCenter: boolean = false;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:465

***

### isLockedFwhm

```ts
isLockedFwhm: boolean = false;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:467

***

### resultAmp

```ts
resultAmp: number;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:469

***

### resultAmpError

```ts
resultAmpError: number;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:472

***

### resultCenter

```ts
resultCenter: number;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:468

***

### resultCenterError

```ts
resultCenterError: number;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:471

***

### resultFwhm

```ts
resultFwhm: number;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:470

***

### resultFwhmError

```ts
resultFwhmError: number;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:473

***

### resultIntegral

```ts
resultIntegral: number;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:474

***

### resultIntegralError

```ts
resultIntegralError: number;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:475

## Accessors

### isReadyToFit

#### Get Signature

```ts
get isReadyToFit(): boolean;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:477

##### Returns

`boolean`

## Methods

### setAmp()

```ts
setAmp(val): void;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:489

#### Parameters

##### val

`number`

#### Returns

`void`

***

### setCenter()

```ts
setCenter(val): void;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:485

#### Parameters

##### val

`number`

#### Returns

`void`

***

### setFwhm()

```ts
setFwhm(val): void;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:493

#### Parameters

##### val

`number`

#### Returns

`void`

***

### setLockedAmp()

```ts
setLockedAmp(isLockedAmp): void;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:501

#### Parameters

##### isLockedAmp

`boolean`

#### Returns

`void`

***

### setLockedCenter()

```ts
setLockedCenter(isLockedCenter): void;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:497

#### Parameters

##### isLockedCenter

`boolean`

#### Returns

`void`

***

### setLockedFwhm()

```ts
setLockedFwhm(isLockedFwhm): void;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:505

#### Parameters

##### isLockedFwhm

`boolean`

#### Returns

`void`

***

### setResultAmp()

```ts
setResultAmp(val): void;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:513

#### Parameters

##### val

`number`

#### Returns

`void`

***

### setResultAmpError()

```ts
setResultAmpError(val): void;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:525

#### Parameters

##### val

`number`

#### Returns

`void`

***

### setResultCenter()

```ts
setResultCenter(val): void;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:509

#### Parameters

##### val

`number`

#### Returns

`void`

***

### setResultCenterError()

```ts
setResultCenterError(val): void;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:521

#### Parameters

##### val

`number`

#### Returns

`void`

***

### setResultFwhm()

```ts
setResultFwhm(val): void;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:517

#### Parameters

##### val

`number`

#### Returns

`void`

***

### setResultFwhmError()

```ts
setResultFwhmError(val): void;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:529

#### Parameters

##### val

`number`

#### Returns

`void`

***

### setResultIntegral()

```ts
setResultIntegral(val): void;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:533

#### Parameters

##### val

`number`

#### Returns

`void`

***

### setResultIntegralError()

```ts
setResultIntegralError(val): void;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:537

#### Parameters

##### val

`number`

#### Returns

`void`
