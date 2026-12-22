> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: SplatalogueService

Defined in: [src/services/SplatalogueService.ts:12](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/SplatalogueService.ts#L12)

## Accessors

### Instance

#### Get Signature

```ts
get static Instance(): SplatalogueService;
```

Defined in: [src/services/SplatalogueService.ts:62](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/SplatalogueService.ts#L62)

##### Returns

`SplatalogueService`

## Methods

### query()

```ts
query(
   freqMin, 
   freqMax, 
   intensityLimit?
): Promise<SpectralLineResponse>;
```

Defined in: [src/services/SplatalogueService.ts:73](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/SplatalogueService.ts#L73)

#### Parameters

##### freqMin

`number`

##### freqMax

`number`

##### intensityLimit?

`number`

#### Returns

`Promise`\<[`SpectralLineResponse`](https://cartavis.org/carta-frontend/next/api/services/interfaces/SpectralLineResponse.md)>
