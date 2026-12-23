> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: WCSMatching

Defined in: [src/models/Wcs/WCSMatchingType.ts:3](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/models/Wcs/WCSMatchingType.ts#L3)

## Constructors

### Constructor

```ts
new WCSMatching(): WCSMatching;
```

#### Returns

`WCSMatching`

## Properties

### MATCHING_NUMBER

```ts
readonly static MATCHING_NUMBER: number = WCSMatching.MATCHING_TYPES.length;
```

Defined in: [src/models/Wcs/WCSMatchingType.ts:5](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/models/Wcs/WCSMatchingType.ts#L5)

***

### MATCHING_TYPES

```ts
readonly static MATCHING_TYPES: WCSMatchingType[];
```

Defined in: [src/models/Wcs/WCSMatchingType.ts:4](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/models/Wcs/WCSMatchingType.ts#L4)

## Methods

### getNameFromType()

```ts
static getNameFromType(matchingType): string;
```

Defined in: [src/models/Wcs/WCSMatchingType.ts:11](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/models/Wcs/WCSMatchingType.ts#L11)

#### Parameters

##### matchingType

[`WCSMatchingType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/WCSMatchingType.md)

#### Returns

`string`

***

### isTypeValid()

```ts
static isTypeValid(value): boolean;
```

Defined in: [src/models/Wcs/WCSMatchingType.ts:7](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/models/Wcs/WCSMatchingType.ts#L7)

#### Parameters

##### value

`number`

#### Returns

`boolean`
