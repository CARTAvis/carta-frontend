> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WorkspaceRegion

Defined in: [src/models/Workspace.ts:267](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L267)

## Properties

### annotationStyles?

```ts
annotationStyles?: any;
```

Defined in: [src/models/Workspace.ts:277](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L277)

***

### color?

```ts
color?: string;
```

Defined in: [src/models/Workspace.ts:273](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L273)

***

### coordinate?

```ts
coordinate?: CoordinateMode;
```

Defined in: [src/models/Workspace.ts:281](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L281)

Whether the Region dialog shows the region in image or world coordinates.

***

### dashes?

```ts
dashes?: number[];
```

Defined in: [src/models/Workspace.ts:275](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L275)

***

### id

```ts
id: number;
```

Defined in: [src/models/Workspace.ts:268](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L268)

***

### lineRegionSampleWidth?

```ts
lineRegionSampleWidth?: number;
```

Defined in: [src/models/Workspace.ts:279](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L279)

The width in pixels that a spatial profile along a line or polyline region samples.

***

### lineWidth?

```ts
lineWidth?: number;
```

Defined in: [src/models/Workspace.ts:274](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L274)

***

### locked?

```ts
locked?: boolean;
```

Defined in: [src/models/Workspace.ts:276](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L276)

***

### name?

```ts
name?: string;
```

Defined in: [src/models/Workspace.ts:272](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L272)

***

### opacity?

```ts
opacity?: RegionOpacity;
```

Defined in: [src/models/Workspace.ts:283](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L283)

The opacity of the region: `SemiTransparent` (0.5) or `Invisible` (0). Left out when the region is `Visible` (1).

***

### points

```ts
points: Point2D[];
```

Defined in: [src/models/Workspace.ts:269](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L269)

***

### rotation

```ts
rotation: number;
```

Defined in: [src/models/Workspace.ts:270](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L270)

***

### type

```ts
type: RegionType;
```

Defined in: [src/models/Workspace.ts:271](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L271)
