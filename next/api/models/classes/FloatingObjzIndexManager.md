> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: FloatingObjzIndexManager

Defined in: [src/models/zindex/zindex.ts:3](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/models/zindex/zindex.ts#L3)

## Constructors

### Constructor

```ts
new FloatingObjzIndexManager(): FloatingObjzIndexManager;
```

Defined in: [src/models/zindex/zindex.ts:6](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/models/zindex/zindex.ts#L6)

#### Returns

`FloatingObjzIndexManager`

## Accessors

### floatingObjsNum

#### Get Signature

```ts
get floatingObjsNum(): number;
```

Defined in: [src/models/zindex/zindex.ts:10](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/models/zindex/zindex.ts#L10)

##### Returns

`number`

## Methods

### assignIndex()

```ts
assignIndex(id): void;
```

Defined in: [src/models/zindex/zindex.ts:14](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/models/zindex/zindex.ts#L14)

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

Defined in: [src/models/zindex/zindex.ts:19](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/models/zindex/zindex.ts#L19)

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

Defined in: [src/models/zindex/zindex.ts:41](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/models/zindex/zindex.ts#L41)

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

Defined in: [src/models/zindex/zindex.ts:23](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/models/zindex/zindex.ts#L23)

#### Parameters

##### id

`string`

#### Returns

`void`
