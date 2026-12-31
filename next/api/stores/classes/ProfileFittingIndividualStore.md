> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: ProfileFittingIndividualStore

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:662](https://github.com/CARTAvis/carta-frontend/blob/e17f6c77431d105491e290dbb4965b92888cac56/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L662)

## Constructors

### Constructor

```ts
new ProfileFittingIndividualStore(): ProfileFittingIndividualStore;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:682](https://github.com/CARTAvis/carta-frontend/blob/e17f6c77431d105491e290dbb4965b92888cac56/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L682)

#### Returns

`ProfileFittingIndividualStore`

## Properties

### amp

```ts
amp: number = 0;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:664](https://github.com/CARTAvis/carta-frontend/blob/e17f6c77431d105491e290dbb4965b92888cac56/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L664)

***

### center

```ts
center: number = 0;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:663](https://github.com/CARTAvis/carta-frontend/blob/e17f6c77431d105491e290dbb4965b92888cac56/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L663)

***

### fwhm

```ts
fwhm: number = 0;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:665](https://github.com/CARTAvis/carta-frontend/blob/e17f6c77431d105491e290dbb4965b92888cac56/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L665)

***

### isLockedAmp

```ts
isLockedAmp: boolean = false;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:667](https://github.com/CARTAvis/carta-frontend/blob/e17f6c77431d105491e290dbb4965b92888cac56/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L667)

***

### isLockedCenter

```ts
isLockedCenter: boolean = false;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:666](https://github.com/CARTAvis/carta-frontend/blob/e17f6c77431d105491e290dbb4965b92888cac56/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L666)

***

### isLockedFwhm

```ts
isLockedFwhm: boolean = false;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:668](https://github.com/CARTAvis/carta-frontend/blob/e17f6c77431d105491e290dbb4965b92888cac56/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L668)

***

### resultAmp

```ts
resultAmp: number;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:670](https://github.com/CARTAvis/carta-frontend/blob/e17f6c77431d105491e290dbb4965b92888cac56/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L670)

***

### resultAmpError

```ts
resultAmpError: number;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:673](https://github.com/CARTAvis/carta-frontend/blob/e17f6c77431d105491e290dbb4965b92888cac56/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L673)

***

### resultCenter

```ts
resultCenter: number;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:669](https://github.com/CARTAvis/carta-frontend/blob/e17f6c77431d105491e290dbb4965b92888cac56/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L669)

***

### resultCenterError

```ts
resultCenterError: number;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:672](https://github.com/CARTAvis/carta-frontend/blob/e17f6c77431d105491e290dbb4965b92888cac56/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L672)

***

### resultFwhm

```ts
resultFwhm: number;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:671](https://github.com/CARTAvis/carta-frontend/blob/e17f6c77431d105491e290dbb4965b92888cac56/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L671)

***

### resultFwhmError

```ts
resultFwhmError: number;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:674](https://github.com/CARTAvis/carta-frontend/blob/e17f6c77431d105491e290dbb4965b92888cac56/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L674)

***

### resultIntegral

```ts
resultIntegral: number;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:675](https://github.com/CARTAvis/carta-frontend/blob/e17f6c77431d105491e290dbb4965b92888cac56/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L675)

***

### resultIntegralError

```ts
resultIntegralError: number;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:676](https://github.com/CARTAvis/carta-frontend/blob/e17f6c77431d105491e290dbb4965b92888cac56/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L676)

## Accessors

### isReadyToFit

#### Get Signature

```ts
get isReadyToFit(): boolean;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:678](https://github.com/CARTAvis/carta-frontend/blob/e17f6c77431d105491e290dbb4965b92888cac56/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L678)

##### Returns

`boolean`

## Methods

### setAmp()

```ts
setAmp(val): void;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:690](https://github.com/CARTAvis/carta-frontend/blob/e17f6c77431d105491e290dbb4965b92888cac56/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L690)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:686](https://github.com/CARTAvis/carta-frontend/blob/e17f6c77431d105491e290dbb4965b92888cac56/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L686)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:694](https://github.com/CARTAvis/carta-frontend/blob/e17f6c77431d105491e290dbb4965b92888cac56/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L694)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:702](https://github.com/CARTAvis/carta-frontend/blob/e17f6c77431d105491e290dbb4965b92888cac56/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L702)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:698](https://github.com/CARTAvis/carta-frontend/blob/e17f6c77431d105491e290dbb4965b92888cac56/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L698)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:706](https://github.com/CARTAvis/carta-frontend/blob/e17f6c77431d105491e290dbb4965b92888cac56/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L706)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:714](https://github.com/CARTAvis/carta-frontend/blob/e17f6c77431d105491e290dbb4965b92888cac56/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L714)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:726](https://github.com/CARTAvis/carta-frontend/blob/e17f6c77431d105491e290dbb4965b92888cac56/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L726)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:710](https://github.com/CARTAvis/carta-frontend/blob/e17f6c77431d105491e290dbb4965b92888cac56/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L710)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:722](https://github.com/CARTAvis/carta-frontend/blob/e17f6c77431d105491e290dbb4965b92888cac56/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L722)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:718](https://github.com/CARTAvis/carta-frontend/blob/e17f6c77431d105491e290dbb4965b92888cac56/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L718)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:730](https://github.com/CARTAvis/carta-frontend/blob/e17f6c77431d105491e290dbb4965b92888cac56/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L730)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:734](https://github.com/CARTAvis/carta-frontend/blob/e17f6c77431d105491e290dbb4965b92888cac56/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L734)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:738](https://github.com/CARTAvis/carta-frontend/blob/e17f6c77431d105491e290dbb4965b92888cac56/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L738)

#### Parameters

##### val

`number`

#### Returns

`void`
