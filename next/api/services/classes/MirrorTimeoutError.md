> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: MirrorTimeoutError

Defined in: [src/services/CatalogApiService.ts:14](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/CatalogApiService.ts#L14)

A mirror that did not answer an online catalog query in time.

## Extends

- `Error`

## Constructors

### Constructor

```ts
new MirrorTimeoutError(
   message, 
   mirrorUrl, 
   didTimeOutEarlier
): MirrorTimeoutError;
```

Defined in: [src/services/CatalogApiService.ts:19](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/CatalogApiService.ts#L19)

#### Parameters

##### message

`string`

##### mirrorUrl

`string`

the mirror that did not answer.

##### didTimeOutEarlier

`boolean`

true when the query did not wait for the mirror. This happens when the mirror timed out on an earlier query.

#### Returns

`MirrorTimeoutError`

#### Overrides

`Error.constructor`

## Properties

### didTimeOutEarlier

```ts
readonly didTimeOutEarlier: boolean;
```

Defined in: [src/services/CatalogApiService.ts:22](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/CatalogApiService.ts#L22)

true when the query did not wait for the mirror. This happens when the mirror timed out on an earlier query.

***

### mirrorUrl

```ts
readonly mirrorUrl: string;
```

Defined in: [src/services/CatalogApiService.ts:21](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/CatalogApiService.ts#L21)

the mirror that did not answer.
