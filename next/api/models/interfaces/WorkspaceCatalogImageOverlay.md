> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WorkspaceCatalogImageOverlay

Defined in: [src/models/Workspace.ts:192](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/models/Workspace.ts#L192)

The overlay a catalog actually has drawn over its image, which the widget's current plot controls
can be changed away from without taking it down.

## Properties

### maxRows?

```ts
maxRows?: number;
```

Defined in: [src/models/Workspace.ts:197](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/models/Workspace.ts#L197)

The row limit the overlay was drawn under. Fewer rows may have reached the image, since one whose position columns cannot be read is dropped.

***

### system

```ts
system: CatalogSystemType;
```

Defined in: [src/models/Workspace.ts:195](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/models/Workspace.ts#L195)

***

### xAxis

```ts
xAxis: string;
```

Defined in: [src/models/Workspace.ts:193](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/models/Workspace.ts#L193)

***

### yAxis

```ts
yAxis: string;
```

Defined in: [src/models/Workspace.ts:194](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/models/Workspace.ts#L194)
