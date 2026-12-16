> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: CatalogAxisEligibilityResult

Defined in: [src/utilities/catalog/axisColumns.ts:24](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/utilities/catalog/axisColumns.ts#L24)

## Properties

### descriptor?

```ts
descriptor?: CoordinateDescriptor;
```

Defined in: [src/utilities/catalog/axisColumns.ts:27](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/utilities/catalog/axisColumns.ts#L27)

Present when the status is Eligible and the column needs parsing (string columns only).

***

### reason?

```ts
reason?: string;
```

Defined in: [src/utilities/catalog/axisColumns.ts:29](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/utilities/catalog/axisColumns.ts#L29)

Human-readable explanation for a non-eligible status, shown in the axis menu.

***

### status

```ts
status: CatalogAxisEligibility;
```

Defined in: [src/utilities/catalog/axisColumns.ts:25](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/utilities/catalog/axisColumns.ts#L25)
