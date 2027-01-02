> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: ProfileFittingIndividualStore

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:664](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L664)

## Constructors

### Constructor

```ts
new ProfileFittingIndividualStore(): ProfileFittingIndividualStore;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:684](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L684)

#### Returns

`ProfileFittingIndividualStore`

## Properties

### amp

```ts
amp: number = 0;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:666](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L666)

***

### center

```ts
center: number = 0;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:665](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L665)

***

### fwhm

```ts
fwhm: number = 0;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:667](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L667)

***

### isLockedAmp

```ts
isLockedAmp: boolean = false;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:669](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L669)

***

### isLockedCenter

```ts
isLockedCenter: boolean = false;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:668](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L668)

***

### isLockedFwhm

```ts
isLockedFwhm: boolean = false;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:670](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L670)

***

### resultAmp

```ts
resultAmp: number;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:672](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L672)

***

### resultAmpError

```ts
resultAmpError: number;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:675](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L675)

***

### resultCenter

```ts
resultCenter: number;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:671](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L671)

***

### resultCenterError

```ts
resultCenterError: number;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:674](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L674)

***

### resultFwhm

```ts
resultFwhm: number;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:673](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L673)

***

### resultFwhmError

```ts
resultFwhmError: number;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:676](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L676)

***

### resultIntegral

```ts
resultIntegral: number;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:677](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L677)

***

### resultIntegralError

```ts
resultIntegralError: number;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:678](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L678)

## Accessors

### isReadyToFit

#### Get Signature

```ts
get isReadyToFit(): boolean;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:680](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L680)

##### Returns

`boolean`

## Methods

### setAmp()

```ts
setAmp(val): void;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:692](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L692)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:688](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L688)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:696](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L696)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:704](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L704)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:700](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L700)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:708](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L708)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:716](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L716)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:728](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L728)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:712](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L712)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:724](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L724)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:720](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L720)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:732](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L732)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:736](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L736)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:740](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L740)

#### Parameters

##### val

`number`

#### Returns

`void`
