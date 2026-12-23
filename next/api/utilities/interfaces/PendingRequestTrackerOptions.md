> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: PendingRequestTrackerOptions\<TKey>

Defined in: [src/utilities/requests/PendingRequestTracker.ts:8](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/utilities/requests/PendingRequestTracker.ts#L8)

## Type Parameters

### TKey

`TKey`

## Properties

### onFailure?

```ts
onFailure?: (key) => void;
```

Defined in: [src/utilities/requests/PendingRequestTracker.ts:16](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/utilities/requests/PendingRequestTracker.ts#L16)

Called when a request ends without succeeding, for whatever the caller has to put back.

#### Parameters

##### key

`TKey`

#### Returns

`void`

***

### supersededMessage

```ts
supersededMessage: string;
```

Defined in: [src/utilities/requests/PendingRequestTracker.ts:14](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/utilities/requests/PendingRequestTracker.ts#L14)

Reported when a second request for the same subject takes over from this one.

***

### timeoutMessage

```ts
timeoutMessage: string;
```

Defined in: [src/utilities/requests/PendingRequestTracker.ts:12](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/utilities/requests/PendingRequestTracker.ts#L12)

Reported when nothing arrives within that time.

***

### timeoutMs

```ts
timeoutMs: number;
```

Defined in: [src/utilities/requests/PendingRequestTracker.ts:10](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/utilities/requests/PendingRequestTracker.ts#L10)

How long to wait for the next response before giving up on a request.
