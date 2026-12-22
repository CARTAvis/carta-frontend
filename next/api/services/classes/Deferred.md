> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: Deferred\<T>

Defined in: [src/services/BackendService.ts:43](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L43)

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

Defined in: [src/services/BackendService.ts:52](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L52)

##### Returns

`Promise`\<`T`>

## Methods

### reject()

```ts
reject(reason): void;
```

Defined in: [src/services/BackendService.ts:60](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L60)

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

Defined in: [src/services/BackendService.ts:56](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L56)

#### Parameters

##### value

`T`

#### Returns

`void`
