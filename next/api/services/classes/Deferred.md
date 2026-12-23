> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: Deferred\<T>

Defined in: [src/services/BackendService.ts:43](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/services/BackendService.ts#L43)

## Type Parameters

### T

`T`

## Constructors

### Constructor

```ts
new Deferred<T>(): Deferred<T>;
```

#### Returns

`Deferred`\<`T`>

## Accessors

### promise

#### Get Signature

```ts
get promise(): Promise<T>;
```

Defined in: [src/services/BackendService.ts:52](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/services/BackendService.ts#L52)

##### Returns

`Promise`\<`T`>

## Methods

### reject()

```ts
reject(reason): void;
```

Defined in: [src/services/BackendService.ts:60](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/services/BackendService.ts#L60)

#### Parameters

##### reason

`any`

#### Returns

`void`

***

### resolve()

```ts
resolve(value): void;
```

Defined in: [src/services/BackendService.ts:56](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/services/BackendService.ts#L56)

#### Parameters

##### value

`T`

#### Returns

`void`
