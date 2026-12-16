> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: FloatingObjzIndexManager

Defined in: models/zindex/zindex.ts:3

## Constructors

### Constructor

```ts
new FloatingObjzIndexManager(): FloatingObjzIndexManager;
```

Defined in: models/zindex/zindex.ts:6

#### Returns

`FloatingObjzIndexManager`

## Accessors

### floatingObjsNum

#### Get Signature

```ts
get floatingObjsNum(): number;
```

Defined in: models/zindex/zindex.ts:10

##### Returns

`number`

## Methods

### assignIndex()

```ts
assignIndex(id): void;
```

Defined in: models/zindex/zindex.ts:14

#### Parameters

##### id

`string`

#### Returns

`void`

***

### findIndex()

```ts
findIndex(id): number | undefined;
```

Defined in: models/zindex/zindex.ts:19

#### Parameters

##### id

`string`

#### Returns

`number` | `undefined`

***

### updateIndexOnRemove()

```ts
updateIndexOnRemove(id): void;
```

Defined in: models/zindex/zindex.ts:41

#### Parameters

##### id

`string`

#### Returns

`void`

***

### updateIndexOnSelect()

```ts
updateIndexOnSelect(id): void;
```

Defined in: models/zindex/zindex.ts:23

#### Parameters

##### id

`string`

#### Returns

`void`
