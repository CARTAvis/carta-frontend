> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: CatalogScatterSpatialIndex

Defined in: [src/utilities/catalog/catalogScatter.ts:61](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/utilities/catalog/catalogScatter.ts#L61)

## Constructors

### Constructor

```ts
new CatalogScatterSpatialIndex(): CatalogScatterSpatialIndex;
```

#### Returns

`CatalogScatterSpatialIndex`

## Methods

### clear()

```ts
clear(): void;
```

Defined in: [src/utilities/catalog/catalogScatter.ts:64](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/utilities/catalog/catalogScatter.ts#L64)

#### Returns

`void`

***

### getCandidatesInBounds()

```ts
getCandidatesInBounds(
   xData, 
   yData, 
   border, 
   chartWidth, 
   chartHeight, 
   bounds
): Set<number> | undefined;
```

Defined in: [src/utilities/catalog/catalogScatter.ts:128](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/utilities/catalog/catalogScatter.ts#L128)

#### Parameters

##### xData

`ArrayLike`\<`number`>

##### yData

`ArrayLike`\<`number`>

##### border

[`CatalogScatterBorder`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/CatalogScatterBorder.md)

##### chartWidth

`number`

##### chartHeight

`number`

##### bounds

[`CatalogScatterBorder`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/CatalogScatterBorder.md)

#### Returns

`Set`\<`number`> | `undefined`

***

### getNearestPointIndex()

```ts
getNearestPointIndex(
   xData, 
   yData, 
   border, 
   chartWidth, 
   chartHeight, 
   x, 
   y
): number;
```

Defined in: [src/utilities/catalog/catalogScatter.ts:68](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/utilities/catalog/catalogScatter.ts#L68)

#### Parameters

##### xData

`ArrayLike`\<`number`>

##### yData

`ArrayLike`\<`number`>

##### border

[`CatalogScatterBorder`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/CatalogScatterBorder.md)

##### chartWidth

`number`

##### chartHeight

`number`

##### x

`number`

##### y

`number`

#### Returns

`number`
