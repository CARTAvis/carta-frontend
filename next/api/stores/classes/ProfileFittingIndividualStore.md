> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: ProfileFittingIndividualStore

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:652](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L652)

## Constructors

### Constructor

```ts
new ProfileFittingIndividualStore(): ProfileFittingIndividualStore;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:672](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L672)

#### Returns

`ProfileFittingIndividualStore`

## Properties

### amp

```ts
amp: number = 0;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:654](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L654)

***

### center

```ts
center: number = 0;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:653](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L653)

***

### fwhm

```ts
fwhm: number = 0;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:655](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L655)

***

### isLockedAmp

```ts
isLockedAmp: boolean = false;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:657](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L657)

***

### isLockedCenter

```ts
isLockedCenter: boolean = false;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:656](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L656)

***

### isLockedFwhm

```ts
isLockedFwhm: boolean = false;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:658](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L658)

***

### resultAmp

```ts
resultAmp: number;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:660](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L660)

***

### resultAmpError

```ts
resultAmpError: number;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:663](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L663)

***

### resultCenter

```ts
resultCenter: number;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:659](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L659)

***

### resultCenterError

```ts
resultCenterError: number;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:662](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L662)

***

### resultFwhm

```ts
resultFwhm: number;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:661](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L661)

***

### resultFwhmError

```ts
resultFwhmError: number;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:664](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L664)

***

### resultIntegral

```ts
resultIntegral: number;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:665](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L665)

***

### resultIntegralError

```ts
resultIntegralError: number;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:666](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L666)

## Accessors

### isReadyToFit

#### Get Signature

```ts
get isReadyToFit(): boolean;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:668](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L668)

##### Returns

`boolean`

## Methods

### setAmp()

```ts
setAmp(val): void;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:680](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L680)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:676](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L676)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:684](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L684)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:692](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L692)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:688](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L688)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:696](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L696)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:704](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L704)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:716](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L716)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:700](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L700)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:712](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L712)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:708](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L708)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:720](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L720)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:724](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L724)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:728](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L728)

#### Parameters

##### val

`number`

#### Returns

`void`
