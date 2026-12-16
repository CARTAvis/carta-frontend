> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: WCSMatching

Defined in: models/Wcs/WCSMatchingType.ts:3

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

Defined in: models/Wcs/WCSMatchingType.ts:5

***

### MATCHING_TYPES

```ts
readonly static MATCHING_TYPES: WCSMatchingType[];
```

Defined in: models/Wcs/WCSMatchingType.ts:4

## Methods

### getNameFromType()

```ts
static getNameFromType(matchingType): string;
```

Defined in: models/Wcs/WCSMatchingType.ts:11

#### Parameters

##### matchingType

[`WCSMatchingType`](https://cartavis.org/carta-frontend/api/enums/enumerations/WCSMatchingType.md)

#### Returns

`string`

***

### isTypeValid()

```ts
static isTypeValid(value): boolean;
```

Defined in: models/Wcs/WCSMatchingType.ts:7

#### Parameters

##### value

`number`

#### Returns

`boolean`
