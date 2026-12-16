> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: SplatalogueService

Defined in: services/SplatalogueService.ts:12

## Accessors

### Instance

#### Get Signature

```ts
get static Instance(): SplatalogueService;
```

Defined in: services/SplatalogueService.ts:62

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

Defined in: services/SplatalogueService.ts:73

#### Parameters

##### freqMin

`number`

##### freqMax

`number`

##### intensityLimit?

`number`

#### Returns

`Promise`\<[`SpectralLineResponse`](https://cartavis.org/carta-frontend/5.1.0/api/services/interfaces/SpectralLineResponse.md)>
