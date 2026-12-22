> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WidgetWorkspaceConfigs

Defined in: [src/models/Widget/WidgetWorkspaceConfig.ts:21](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/models/Widget/WidgetWorkspaceConfig.ts#L21)

The Widget Config that a workspace saves for each kind of widget, by the type in the widget's
registration. To give another kind of widget a Widget Config, add an entry here. Its store
implements `WorkspaceConfigurableWidget`, and its registration has `createStore`. The save and
the restore then need no new branch.

## Properties

### catalog-overlay

```ts
"catalog-overlay": WorkspaceCatalogOverlayConfig;
```

Defined in: [src/models/Widget/WidgetWorkspaceConfig.ts:22](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/models/Widget/WidgetWorkspaceConfig.ts#L22)

***

### catalog-plot

```ts
"catalog-plot": WorkspaceCatalogPlotConfig;
```

Defined in: [src/models/Widget/WidgetWorkspaceConfig.ts:23](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/models/Widget/WidgetWorkspaceConfig.ts#L23)

***

### histogram

```ts
histogram: WorkspaceHistogramWidgetConfig;
```

Defined in: [src/models/Widget/WidgetWorkspaceConfig.ts:27](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/models/Widget/WidgetWorkspaceConfig.ts#L27)

***

### pv-generator

```ts
"pv-generator": WorkspacePvGeneratorWidgetConfig;
```

Defined in: [src/models/Widget/WidgetWorkspaceConfig.ts:28](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/models/Widget/WidgetWorkspaceConfig.ts#L28)

***

### render-config

```ts
"render-config": WorkspaceRenderConfigWidgetConfig;
```

Defined in: [src/models/Widget/WidgetWorkspaceConfig.ts:24](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/models/Widget/WidgetWorkspaceConfig.ts#L24)

***

### spatial-profiler

```ts
"spatial-profiler": WorkspaceSpatialProfileWidgetConfig;
```

Defined in: [src/models/Widget/WidgetWorkspaceConfig.ts:25](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/models/Widget/WidgetWorkspaceConfig.ts#L25)

***

### spectral-line-query

```ts
"spectral-line-query": WorkspaceSpectralLineQueryWidgetConfig;
```

Defined in: [src/models/Widget/WidgetWorkspaceConfig.ts:29](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/models/Widget/WidgetWorkspaceConfig.ts#L29)

***

### spectral-profiler

```ts
"spectral-profiler": WorkspaceSpectralProfileWidgetConfig;
```

Defined in: [src/models/Widget/WidgetWorkspaceConfig.ts:26](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/models/Widget/WidgetWorkspaceConfig.ts#L26)

***

### stats

```ts
stats: WorkspaceStatsWidgetConfig;
```

Defined in: [src/models/Widget/WidgetWorkspaceConfig.ts:30](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/models/Widget/WidgetWorkspaceConfig.ts#L30)

***

### stokes

```ts
stokes: WorkspaceStokesAnalysisWidgetConfig;
```

Defined in: [src/models/Widget/WidgetWorkspaceConfig.ts:31](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/models/Widget/WidgetWorkspaceConfig.ts#L31)
