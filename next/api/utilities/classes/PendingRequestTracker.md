> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: PendingRequestTracker\<TKey>

Defined in: [src/utilities/requests/PendingRequestTracker.ts:44](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/utilities/requests/PendingRequestTracker.ts#L44)

Keeps track of requests whose answer arrives as a stream rather than as a reply.

A streamed answer is not one message but a run of them, so there is no single point at which the
request is done: something has to notice the last one, notice when nothing arrives at all, and
notice when a later request for the same subject has taken over. That bookkeeping is the same
whatever is being asked for, so it lives here rather than in each store that asks.

Requests are keyed by their subject — the catalog, image or region being loaded — because only
one request per subject is in flight at a time, and a caller waiting for one is waiting for that
subject rather than for a particular message.

## Type Parameters

### TKey

`TKey`

what a request is about, as the caller identifies it.

## Constructors

### Constructor

```ts
new PendingRequestTracker<TKey>(options): PendingRequestTracker<TKey>;
```

Defined in: [src/utilities/requests/PendingRequestTracker.ts:55](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/utilities/requests/PendingRequestTracker.ts#L55)

#### Parameters

##### options

[`PendingRequestTrackerOptions`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/PendingRequestTrackerOptions.md)\<`TKey`>

#### Returns

`PendingRequestTracker`\<`TKey`>

## Methods

### accepts()

```ts
accepts(key, requestId?): boolean;
```

Defined in: [src/utilities/requests/PendingRequestTracker.ts:114](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/utilities/requests/PendingRequestTracker.ts#L114)

Whether a response should be acted on.

A response is acted on only if it answers the latest request for the subject. A response with
no request ID, or with ID 0, is always acted on.

#### Parameters

##### key

`TKey`

##### requestId?

`number`

#### Returns

`boolean`

***

### attach()

```ts
attach(key, requestId): void;
```

Defined in: [src/utilities/requests/PendingRequestTracker.ts:92](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/utilities/requests/PendingRequestTracker.ts#L92)

Say which backend request is answering for a subject.

The first one to be sent is the one being waited on; a second means something else has asked
about the same subject, which the wait cannot outlive.

#### Parameters

##### key

`TKey`

##### requestId

`number`

#### Returns

`void`

***

### complete()

```ts
complete(key, requestId?): void;
```

Defined in: [src/utilities/requests/PendingRequestTracker.ts:130](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/utilities/requests/PendingRequestTracker.ts#L130)

End the wait for a subject because the request answering it has run to completion.

Told which request finished, unlike [finish](#finish), so that a stream belonging to no request
of ours, or to one that has already been superseded, does not end the one still going.

#### Parameters

##### key

`TKey`

##### requestId?

`number`

#### Returns

`void`

***

### failAll()

```ts
failAll(message): void;
```

Defined in: [src/utilities/requests/PendingRequestTracker.ts:192](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/utilities/requests/PendingRequestTracker.ts#L192)

Give up on every request, for a session that is not going to answer them.

That is every subject still being answered, not only those someone is waiting for: most
requests are sent without a wait, and nothing else will put back what they are holding.

#### Parameters

##### message

`string`

#### Returns

`void`

***

### finish()

```ts
finish(
   key, 
   isSuccess, 
   message?
): void;
```

Defined in: [src/utilities/requests/PendingRequestTracker.ts:160](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/utilities/requests/PendingRequestTracker.ts#L160)

End the request answering a subject, with success or failure, and end the wait for it if
there is one.

On failure, call `onFailure` whether or not anyone was waiting. Most requests are sent without
a wait, and the store they were sent for stays marked as loading until something says the
request is over. Nothing else will, because the subject stops being answered here. The
responses that would have said so are no longer read.

#### Parameters

##### key

`TKey`

##### isSuccess

`boolean`

##### message?

`string`

#### Returns

`void`

***

### forget()

```ts
forget(key): void;
```

Defined in: [src/utilities/requests/PendingRequestTracker.ts:211](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/utilities/requests/PendingRequestTracker.ts#L211)

Forget the latest request for a subject. This does not end a wait for the subject. Call `finish` for that.

#### Parameters

##### key

`TKey`

#### Returns

`void`

***

### isPending()

```ts
isPending(key): boolean;
```

Defined in: [src/utilities/requests/PendingRequestTracker.ts:77](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/utilities/requests/PendingRequestTracker.ts#L77)

Whether an answer about one subject is still being waited for.

#### Parameters

##### key

`TKey`

#### Returns

`boolean`

***

### noteProgress()

```ts
noteProgress(key): void;
```

Defined in: [src/utilities/requests/PendingRequestTracker.ts:142](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/utilities/requests/PendingRequestTracker.ts#L142)

Note that an answer is still coming, so that the wait is not given up on.

#### Parameters

##### key

`TKey`

#### Returns

`void`

***

### reset()

```ts
reset(message): void;
```

Defined in: [src/utilities/requests/PendingRequestTracker.ts:205](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/utilities/requests/PendingRequestTracker.ts#L205)

End every wait and forget every request, for a connection that has gone away.

A request ID only means anything on the connection it was sent on: a closed connection has no
more responses to discard, and the next one starts counting its requests from the beginning,
so an ID kept from the old one would be taken for the answer to an unrelated later request.

#### Parameters

##### message

`string`

#### Returns

`void`

***

### start()

```ts
start(key): Promise<RequestOutcome>;
```

Defined in: [src/utilities/requests/PendingRequestTracker.ts:62](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/utilities/requests/PendingRequestTracker.ts#L62)

Start waiting for an answer about one subject, taking over from whatever was waiting before.

#### Parameters

##### key

`TKey`

#### Returns

`Promise`\<[`RequestOutcome`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/RequestOutcome.md)>

how it ends, once it does.

***

### wait()

```ts
wait(key): Promise<RequestOutcome>;
```

Defined in: [src/utilities/requests/PendingRequestTracker.ts:82](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/utilities/requests/PendingRequestTracker.ts#L82)

How the wait for one subject ends. Resolves as success at once when nothing is waiting, even if a request is still in flight.

#### Parameters

##### key

`TKey`

#### Returns

`Promise`\<[`RequestOutcome`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/RequestOutcome.md)>
