> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# services

## Classes

- [ApiService](https://cartavis.org/carta-frontend/next/api/services/classes/ApiService.md)
- [BackendService](https://cartavis.org/carta-frontend/next/api/services/classes/BackendService.md)
- [CatalogApiService](https://cartavis.org/carta-frontend/next/api/services/classes/CatalogApiService.md)
- [CatalogWebGLService](https://cartavis.org/carta-frontend/next/api/services/classes/CatalogWebGLService.md)
- [ContourWebGLService](https://cartavis.org/carta-frontend/next/api/services/classes/ContourWebGLService.md)
- [Deferred](https://cartavis.org/carta-frontend/next/api/services/classes/Deferred.md)
- [ExecutionEntry](https://cartavis.org/carta-frontend/next/api/services/classes/ExecutionEntry.md)
- [MirrorTimeoutError](https://cartavis.org/carta-frontend/next/api/services/classes/MirrorTimeoutError.md)
- [PreviewWebGLService](https://cartavis.org/carta-frontend/next/api/services/classes/PreviewWebGLService.md)
- [ScriptingService](https://cartavis.org/carta-frontend/next/api/services/classes/ScriptingService.md)
- [SplatalogueService](https://cartavis.org/carta-frontend/next/api/services/classes/SplatalogueService.md)
- [TelemetryService](https://cartavis.org/carta-frontend/next/api/services/classes/TelemetryService.md)
- [TileService](https://cartavis.org/carta-frontend/next/api/services/classes/TileService.md)
- [TileWebGLService](https://cartavis.org/carta-frontend/next/api/services/classes/TileWebGLService.md)
- [VectorOverlayWebGLService](https://cartavis.org/carta-frontend/next/api/services/classes/VectorOverlayWebGLService.md)

## Interfaces

- [CompressedTile](https://cartavis.org/carta-frontend/next/api/services/interfaces/CompressedTile.md)
- [RasterTile](https://cartavis.org/carta-frontend/next/api/services/interfaces/RasterTile.md)
- [RuntimeConfig](https://cartavis.org/carta-frontend/next/api/services/interfaces/RuntimeConfig.md)
- [SpectralLineResponse](https://cartavis.org/carta-frontend/next/api/services/interfaces/SpectralLineResponse.md)
- [StreamedMessage](https://cartavis.org/carta-frontend/next/api/services/interfaces/StreamedMessage.md)
- [TelemetryMessage](https://cartavis.org/carta-frontend/next/api/services/interfaces/TelemetryMessage.md)
- [TileStreamDetails](https://cartavis.org/carta-frontend/next/api/services/interfaces/TileStreamDetails.md)

## Variables

### APP_STORE_MACRO

```ts
const APP_STORE_MACRO: "@app" = "@app";
```

Defined in: [src/services/ScriptingService.ts:13](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/services/ScriptingService.ts#L13)

A macro with this variable and an empty target gives the AppStore itself. It has no "$", because
"$" in the parameters starts a macro in the string form. Only fetchParameter with a list or dict
return path may use it, so that a response never holds the whole AppStore.

***

### INVALID_ANIMATION_ID

```ts
const INVALID_ANIMATION_ID: -1 = -1;
```

Defined in: [src/services/BackendService.ts:20](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/services/BackendService.ts#L20)

***

### MAX_TEXTURES

```ts
const MAX_TEXTURES: 8 = 8;
```

Defined in: [src/services/TileService.ts:36](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/services/TileService.ts#L36)

***

### TEXTURE_SIZE

```ts
const TEXTURE_SIZE: 4096 = 4096;
```

Defined in: [src/services/TileService.ts:34](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/services/TileService.ts#L34)

***

### TILE_SIZE

```ts
const TILE_SIZE: 256 = 256;
```

Defined in: [src/services/TileService.ts:35](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/services/TileService.ts#L35)
