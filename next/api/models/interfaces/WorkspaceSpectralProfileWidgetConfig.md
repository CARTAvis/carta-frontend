> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WorkspaceSpectralProfileWidgetConfig

Defined in: [src/models/Workspace.ts:835](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L835)

The image and region that a widget shows, by their IDs in the workspace. When the image is left out, the widget shows the active image.

## Extends

- [`WorkspaceWidgetBinding`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceWidgetBinding.md)
- [`WorkspacePlotRange`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspacePlotRange.md)

## Properties

### coordinates?

```ts
coordinates?: string[];
```

Defined in: [src/models/Workspace.ts:845](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L845)

The Stokes of the profiles shown, such as `"Iz"` or `"Qz"`. `"z"` means the current Stokes of the image.

***

### fitting?

```ts
fitting?: WorkspaceSpectralFitting;
```

Defined in: [src/models/Workspace.ts:859](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L859)

The fitting settings. Left out when the widget does not show an image that the workspace saves.

***

### imageId?

```ts
imageId?: number;
```

Defined in: [src/models/Workspace.ts:777](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L777)

The Workspace ID of the image that the widget shows. Left out when the widget shows the active image, or an image that the workspace does not save.

#### Inherited from

[`WorkspaceWidgetBinding`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceWidgetBinding.md).[`imageId`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceWidgetBinding.md#imageid)

***

### imageIds?

```ts
imageIds?: number[];
```

Defined in: [src/models/Workspace.ts:839](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L839)

The images whose profiles are shown together, by Workspace image ID.

***

### infoHeight?

```ts
infoHeight?: number;
```

Defined in: [src/models/Workspace.ts:857](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L857)

The height of the area below the plot that shows the values at the cursor, in pixels.

***

### intensityUnit?

```ts
intensityUnit?: string;
```

Defined in: [src/models/Workspace.ts:849](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L849)

The intensity unit of the profiles when the widget shows the profiles of several images together.

***

### maxX?

```ts
maxX?: number;
```

Defined in: [src/models/Workspace.ts:785](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L785)

#### Inherited from

[`WorkspacePlotRange`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspacePlotRange.md).[`maxX`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspacePlotRange.md#maxx)

***

### maxY?

```ts
maxY?: number;
```

Defined in: [src/models/Workspace.ts:787](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L787)

#### Inherited from

[`WorkspacePlotRange`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspacePlotRange.md).[`maxY`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspacePlotRange.md#maxy)

***

### minX?

```ts
minX?: number;
```

Defined in: [src/models/Workspace.ts:784](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L784)

#### Inherited from

[`WorkspacePlotRange`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspacePlotRange.md).[`minX`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspacePlotRange.md#minx)

***

### minY?

```ts
minY?: number;
```

Defined in: [src/models/Workspace.ts:786](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L786)

#### Inherited from

[`WorkspacePlotRange`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspacePlotRange.md).[`minY`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspacePlotRange.md#miny)

***

### moments?

```ts
moments?: WorkspaceSpectralMoments;
```

Defined in: [src/models/Workspace.ts:861](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L861)

The moment generator settings. Left out when the widget does not show an image that the workspace saves.

***

### profileCategory?

```ts
profileCategory?: MultiProfileCategory;
```

Defined in: [src/models/Workspace.ts:837](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L837)

The category that the profiles shown together differ in, such as image or region. [MultiProfileCategory.STOKES](https://cartavis.org/carta-frontend/next/api/enums/enumerations/MultiProfileCategory.md#stokes) is saved as `"Polarization"`. Left out when the widget shows one profile.

***

### profileColors?

```ts
profileColors?: object[];
```

Defined in: [src/models/Workspace.ts:847](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L847)

The color of each profile shown together. The key is a Workspace image ID, a saved region ID, a statistic or a Stokes, by the category.

#### color

```ts
color: string;
```

#### key

```ts
key: string | number;
```

***

### regionIds?

```ts
regionIds?: number[];
```

Defined in: [src/models/Workspace.ts:841](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L841)

The regions of the shown image whose profiles are shown, by the IDs that the regions were saved with.

***

### regions?

```ts
regions?: object[];
```

Defined in: [src/models/Workspace.ts:779](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L779)

The region that the widget shows, by the ID that the region was saved with.

#### imageId?

```ts
imageId?: number;
```

#### regionId

```ts
regionId: number;
```

#### Inherited from

[`WorkspaceWidgetBinding`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceWidgetBinding.md).[`regions`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceWidgetBinding.md#regions)

***

### restFrameRedshift?

```ts
restFrameRedshift?: number;
```

Defined in: [src/models/Workspace.ts:851](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L851)

The redshift of the source, and whether each axis is shown in the rest frame of the source.

***

### spectralLines?

```ts
spectralLines?: object[];
```

Defined in: [src/models/Workspace.ts:855](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L855)

The spectral lines that a spectral line query plotted on the widget, at the frequencies they were plotted at, in MHz. The query shifted them by its redshift.

#### qn

```ts
qn: string;
```

#### species

```ts
species: string;
```

#### value

```ts
value: number;
```

***

### statsTypes?

```ts
statsTypes?: StatsType[];
```

Defined in: [src/models/Workspace.ts:843](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L843)

The statistics whose profiles are shown.

***

### xAxisRestFrameEnabled?

```ts
xAxisRestFrameEnabled?: boolean;
```

Defined in: [src/models/Workspace.ts:852](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L852)

***

### yAxisRestFrameEnabled?

```ts
yAxisRestFrameEnabled?: boolean;
```

Defined in: [src/models/Workspace.ts:853](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L853)
