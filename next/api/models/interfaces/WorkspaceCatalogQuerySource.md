> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WorkspaceCatalogQuerySource

Defined in: [src/models/Workspace.ts:709](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L709)

The parameters an online query is re-run from. The center is in degrees, so that it does not
depend on the image the query was originally centered on.

## Properties

### center

```ts
center: Point2D;
```

Defined in: [src/models/Workspace.ts:711](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L711)

***

### keywords?

```ts
keywords?: string;
```

Defined in: [src/models/Workspace.ts:719](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L719)

VizieR only: the keywords the table search was narrowed by.

***

### maxObjects

```ts
maxObjects: number;
```

Defined in: [src/models/Workspace.ts:715](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L715)

***

### radius

```ts
radius: number;
```

Defined in: [src/models/Workspace.ts:713](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L713)

***

### radiusUnits

```ts
radiusUnits: RadiusUnits;
```

Defined in: [src/models/Workspace.ts:714](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L714)

***

### system

```ts
system: CatalogSystemType;
```

Defined in: [src/models/Workspace.ts:712](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L712)

***

### table?

```ts
table?: string;
```

Defined in: [src/models/Workspace.ts:717](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L717)

VizieR only: the table this catalog came from.

***

### type

```ts
type: "simbad" | "vizier";
```

Defined in: [src/models/Workspace.ts:710](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L710)
