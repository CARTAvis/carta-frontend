> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: Freq

Defined in: [src/models/Freq/Freq.ts:3](https://github.com/CARTAvis/carta-frontend/blob/5f8f8adbab9086ced3977bc4f2021c7e5ad2f3f3/src/models/Freq/Freq.ts#L3)

## Constructors

### Constructor

```ts
new Freq(): Freq;
```

#### Returns

`Freq`

## Properties

### unit

```ts
unit: FrequencyUnit;
```

Defined in: [src/models/Freq/Freq.ts:5](https://github.com/CARTAvis/carta-frontend/blob/5f8f8adbab9086ced3977bc4f2021c7e5ad2f3f3/src/models/Freq/Freq.ts#L5)

***

### value

```ts
value: number;
```

Defined in: [src/models/Freq/Freq.ts:4](https://github.com/CARTAvis/carta-frontend/blob/5f8f8adbab9086ced3977bc4f2021c7e5ad2f3f3/src/models/Freq/Freq.ts#L4)

## Methods

### convertUnitFromHz()

```ts
static convertUnitFromHz(freq): Freq;
```

Defined in: [src/models/Freq/Freq.ts:7](https://github.com/CARTAvis/carta-frontend/blob/5f8f8adbab9086ced3977bc4f2021c7e5ad2f3f3/src/models/Freq/Freq.ts#L7)

#### Parameters

##### freq

`number`

#### Returns

`Freq`

***

### convertUnitToHz()

```ts
static convertUnitToHz(freq): number;
```

Defined in: [src/models/Freq/Freq.ts:23](https://github.com/CARTAvis/carta-frontend/blob/5f8f8adbab9086ced3977bc4f2021c7e5ad2f3f3/src/models/Freq/Freq.ts#L23)

#### Parameters

##### freq

`Freq`

#### Returns

`number`
