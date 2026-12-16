> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WorkspaceCatalogPlotConfig

Defined in: [src/models/Workspace.ts:758](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L758)

What one catalog plot widget shows, and the columns that it plots.

## Properties

### catalogId?

```ts
catalogId?: number;
```

Defined in: [src/models/Workspace.ts:760](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L760)

Workspace ID of the catalog the widget shows.

***

### cursor?

```ts
cursor?: Point2D;
```

Defined in: [src/models/Workspace.ts:769](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L769)

The values the cursor last read off the plot: a scatter point, or a histogram bin's center and count.

***

### isFittingEnabled?

```ts
isFittingEnabled?: boolean;
```

Defined in: [src/models/Workspace.ts:767](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L767)

Whether a linear fit is drawn. The fit itself is recomputed from the rows the plot shows.

***

### isLogScaleY?

```ts
isLogScaleY?: boolean;
```

Defined in: [src/models/Workspace.ts:764](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L764)

***

### nBinX?

```ts
nBinX?: number;
```

Defined in: [src/models/Workspace.ts:765](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L765)

***

### otherPlots?

```ts
otherPlots?: Record<string, Omit<WorkspaceCatalogPlotConfig, "catalogId" | "otherPlots">>;
```

Defined in: [src/models/Workspace.ts:771](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L771)

The plot that the tab keeps for each other catalog it has shown, by the Workspace ID of that catalog.

***

### statisticColumnName?

```ts
statisticColumnName?: string;
```

Defined in: [src/models/Workspace.ts:763](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L763)

***

### xColumnName?

```ts
xColumnName?: string;
```

Defined in: [src/models/Workspace.ts:761](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L761)

***

### yColumnName?

```ts
yColumnName?: string;
```

Defined in: [src/models/Workspace.ts:762](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L762)
