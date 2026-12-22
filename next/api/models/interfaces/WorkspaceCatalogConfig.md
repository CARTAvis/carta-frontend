> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WorkspaceCatalogConfig

Defined in: [src/models/Workspace.ts:243](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L243)

How one catalog is drawn. Holds only what the user authored: the state a widget keeps for its
own presentation, and the values recomputed from the catalog data, are deliberately absent.
Which rows the catalog holds is not part of this; that is [WorkspaceCatalogTableConfig](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceCatalogTableConfig.md).

## Properties

### canvasSizeUnit?

```ts
canvasSizeUnit?: CatalogSizeUnits;
```

Defined in: [src/models/Workspace.ts:253](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L253)

***

### color?

```ts
color?: string;
```

Defined in: [src/models/Workspace.ts:246](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L246)

***

### colorAxis?

```ts
colorAxis?: WorkspaceCatalogColorAxisConfig;
```

Defined in: [src/models/Workspace.ts:263](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L263)

***

### displayMode?

```ts
displayMode?: CatalogDisplayMode;
```

Defined in: [src/models/Workspace.ts:252](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L252)

***

### highlightColor?

```ts
highlightColor?: string;
```

Defined in: [src/models/Workspace.ts:247](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L247)

***

### imageOverlay?

```ts
imageOverlay?: WorkspaceCatalogImageOverlay;
```

Defined in: [src/models/Workspace.ts:260](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L260)

***

### orientationAxis?

```ts
orientationAxis?: WorkspaceCatalogOrientationAxisConfig;
```

Defined in: [src/models/Workspace.ts:264](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L264)

***

### plotType?

```ts
plotType?: CatalogPlotType;
```

Defined in: [src/models/Workspace.ts:257](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L257)

***

### shape?

```ts
shape?: CatalogOverlayShape;
```

Defined in: [src/models/Workspace.ts:248](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L248)

***

### size?

```ts
size?: number;
```

Defined in: [src/models/Workspace.ts:250](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L250)

Source size in the current size unit, as entered by the user.

***

### sizeAxis?

```ts
sizeAxis?: WorkspaceCatalogSizeAxisConfig;
```

Defined in: [src/models/Workspace.ts:261](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L261)

***

### sizeAxisTab?

```ts
sizeAxisTab?: "minor";
```

Defined in: [src/models/Workspace.ts:245](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L245)

The size tab of the catalog settings, when it is the minor axis of an ellipse. Left out for the major axis.

***

### sizeMinorAxis?

```ts
sizeMinorAxis?: WorkspaceCatalogSizeAxisConfig;
```

Defined in: [src/models/Workspace.ts:262](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L262)

***

### sourceRadiusType?

```ts
sourceRadiusType?: CatalogSourceRadiusMode;
```

Defined in: [src/models/Workspace.ts:256](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L256)

Whether an authored angular size is the source's radius or its full diameter.

***

### thickness?

```ts
thickness?: number;
```

Defined in: [src/models/Workspace.ts:251](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L251)

***

### worldSizeUnit?

```ts
worldSizeUnit?: AngularSizeUnit;
```

Defined in: [src/models/Workspace.ts:254](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L254)

***

### xAxis?

```ts
xAxis?: string;
```

Defined in: [src/models/Workspace.ts:258](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L258)

***

### yAxis?

```ts
yAxis?: string;
```

Defined in: [src/models/Workspace.ts:259](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L259)
