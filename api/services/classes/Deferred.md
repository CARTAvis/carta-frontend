> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: Deferred\<T>

Defined in: services/BackendService.ts:21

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

Defined in: services/BackendService.ts:30

##### Returns

`Promise`\<`T`>

## Methods

### reject()

```ts
reject(reason): void;
```

Defined in: services/BackendService.ts:38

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

Defined in: services/BackendService.ts:34

#### Parameters

##### value

`T`

#### Returns

`void`
