> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: Deferred\<T>

Defined in: services/BackendService.ts:26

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

Defined in: services/BackendService.ts:35

##### Returns

`Promise`\<`T`>

## Methods

### reject()

```ts
reject(reason): void;
```

Defined in: services/BackendService.ts:43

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

Defined in: services/BackendService.ts:39

#### Parameters

##### value

`T`

#### Returns

`void`
