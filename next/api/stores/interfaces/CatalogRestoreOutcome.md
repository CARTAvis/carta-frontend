> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: CatalogRestoreOutcome

Defined in: [src/stores/Catalog/CatalogStore.ts:28](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Catalog/CatalogStore.ts#L28)

Whether row restoration was accepted, and how it ended (including an online catalog).

## Extends

- [`RequestOutcome`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/RequestOutcome.md)

## Properties

### didStart

```ts
didStart: boolean;
```

Defined in: [src/stores/Catalog/CatalogStore.ts:29](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Catalog/CatalogStore.ts#L29)

***

### message?

```ts
message?: string;
```

Defined in: [src/utilities/requests/PendingRequestTracker.ts:5](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/utilities/requests/PendingRequestTracker.ts#L5)

Why it did not succeed. Absent when it did.

#### Inherited from

[`RequestOutcome`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/RequestOutcome.md).[`message`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/RequestOutcome.md#message)

***

### success

```ts
success: boolean;
```

Defined in: [src/utilities/requests/PendingRequestTracker.ts:3](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/utilities/requests/PendingRequestTracker.ts#L3)

#### Inherited from

[`RequestOutcome`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/RequestOutcome.md).[`success`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/RequestOutcome.md#success)
