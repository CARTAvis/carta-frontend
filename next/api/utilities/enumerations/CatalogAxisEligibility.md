> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Enumeration: CatalogAxisEligibility

Defined in: [src/utilities/catalog/axisColumns.ts:18](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/utilities/catalog/axisColumns.ts#L18)

Whether a column can be turned into a numeric coordinate for a given axis.

Deliberately name-blind: a column called "dec_deg" is a perfectly valid thing to drop into the
RA slot when a catalog is mislabelled, so names only influence [rankCatalogAxisColumns](https://cartavis.org/carta-frontend/next/api/utilities/index.md#rankcatalogaxiscolumns).

`Unknown` covers string columns that declare no units and have nothing local to read yet: only
displayed columns are sent by the backend, and the rows that have arrived may all be blank. It
is not a verdict, so it must not be confused with `Ineligible` — values that were read and are
not coordinates.

## Enumeration Members

### Eligible

```ts
Eligible: "eligible";
```

Defined in: [src/utilities/catalog/axisColumns.ts:19](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/utilities/catalog/axisColumns.ts#L19)

***

### Ineligible

```ts
Ineligible: "ineligible";
```

Defined in: [src/utilities/catalog/axisColumns.ts:21](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/utilities/catalog/axisColumns.ts#L21)

***

### Unknown

```ts
Unknown: "unknown";
```

Defined in: [src/utilities/catalog/axisColumns.ts:20](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/utilities/catalog/axisColumns.ts#L20)
