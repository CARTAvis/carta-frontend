> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: RequestOutcome

Defined in: [src/utilities/requests/PendingRequestTracker.ts:2](https://github.com/CARTAvis/carta-frontend/blob/6abb45810bc3579aa057b2e9251b441e95939c48/src/utilities/requests/PendingRequestTracker.ts#L2)

How a tracked request ended.

## Extended by

- [`CatalogRestoreOutcome`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRestoreOutcome.md)

## Properties

### message?

```ts
message?: string;
```

Defined in: [src/utilities/requests/PendingRequestTracker.ts:5](https://github.com/CARTAvis/carta-frontend/blob/6abb45810bc3579aa057b2e9251b441e95939c48/src/utilities/requests/PendingRequestTracker.ts#L5)

Why it did not succeed. Absent when it did.

***

### success

```ts
success: boolean;
```

Defined in: [src/utilities/requests/PendingRequestTracker.ts:3](https://github.com/CARTAvis/carta-frontend/blob/6abb45810bc3579aa057b2e9251b441e95939c48/src/utilities/requests/PendingRequestTracker.ts#L3)
