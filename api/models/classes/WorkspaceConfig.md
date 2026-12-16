> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: WorkspaceConfig

Defined in: models/Workspace.ts:136

## Constructors

### Constructor

```ts
new WorkspaceConfig(): WorkspaceConfig;
```

#### Returns

`WorkspaceConfig`

## Methods

### createContourConfig()

```ts
static createContourConfig(contourConfig): 
  | WorkspaceContourConfig
  | undefined;
```

Defined in: models/Workspace.ts:157

#### Parameters

##### contourConfig

[`ContourConfigStore`](https://cartavis.org/carta-frontend/api/stores/classes/ContourConfigStore.md)

#### Returns

\| [`WorkspaceContourConfig`](https://cartavis.org/carta-frontend/api/models/interfaces/WorkspaceContourConfig.md)
\| `undefined`

***

### createRenderConfig()

```ts
static createRenderConfig(renderConfig): WorkspaceRenderConfig;
```

Defined in: models/Workspace.ts:137

#### Parameters

##### renderConfig

[`RenderConfigStore`](https://cartavis.org/carta-frontend/api/stores/classes/RenderConfigStore.md)

#### Returns

[`WorkspaceRenderConfig`](https://cartavis.org/carta-frontend/api/models/interfaces/WorkspaceRenderConfig.md)

***

### createVectorOverlayConfig()

```ts
static createVectorOverlayConfig(vectorOverlayConfig): 
  | WorkspaceVectorOverlayConfig
  | undefined;
```

Defined in: models/Workspace.ts:179

#### Parameters

##### vectorOverlayConfig

[`VectorOverlayConfigStore`](https://cartavis.org/carta-frontend/api/stores/classes/VectorOverlayConfigStore.md)

#### Returns

\| [`WorkspaceVectorOverlayConfig`](https://cartavis.org/carta-frontend/api/models/interfaces/WorkspaceVectorOverlayConfig.md)
\| `undefined`
