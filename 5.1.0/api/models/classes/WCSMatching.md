> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: WCSMatching

Defined in: models/Wcs/WCSMatchingType.ts:11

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

Defined in: models/Wcs/WCSMatchingType.ts:13

***

### MATCHING_TYPES

```ts
readonly static MATCHING_TYPES: WCSMatchingType[];
```

Defined in: models/Wcs/WCSMatchingType.ts:12

## Methods

### getNameFromType()

```ts
static getNameFromType(matchingType): string;
```

Defined in: models/Wcs/WCSMatchingType.ts:19

#### Parameters

##### matchingType

[`WCSMatchingType`](https://cartavis.org/carta-frontend/5.1.0/api/models/enumerations/WCSMatchingType.md)

#### Returns

`string`

***

### isTypeValid()

```ts
static isTypeValid(value): boolean;
```

Defined in: models/Wcs/WCSMatchingType.ts:15

#### Parameters

##### value

`number`

#### Returns

`boolean`
