> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: StreamedMessage\<T>

Defined in: [src/services/BackendService.ts:37](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/services/BackendService.ts#L37)

A streamed message together with the ID of the request it answers.

A request answered by a run of messages needs each of them tied back to it, so that a response
left over from a request that has been superseded can be told apart from one that is still
wanted. The ID travels beside the message rather than on it, since the message is a decoded
protobuf that knows nothing about it.

## Type Parameters

### T

`T`

## Properties

### message

```ts
message: T;
```

Defined in: [src/services/BackendService.ts:39](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/services/BackendService.ts#L39)

***

### requestId

```ts
requestId: number;
```

Defined in: [src/services/BackendService.ts:38](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/services/BackendService.ts#L38)
