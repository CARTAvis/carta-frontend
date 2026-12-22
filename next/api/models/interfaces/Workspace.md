> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: Workspace

Defined in: [src/models/Workspace.ts:1269](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L1269)

## Properties

### animator?

```ts
animator?: WorkspaceAnimator;
```

Defined in: [src/models/Workspace.ts:1298](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L1298)

The settings of the animator.

***

### beamSettingsImageId?

```ts
beamSettingsImageId?: number;
```

Defined in: [src/models/Workspace.ts:1325](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L1325)

The image whose beam the Beam tab of the image view settings shows, by its workspace ID. Left
out when it is the image in front, which the tab follows.

***

### catalogMirrors?

```ts
catalogMirrors?: Partial<Record<CatalogDatabase, string>>;
```

Defined in: [src/models/Workspace.ts:1334](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L1334)

The mirror that the online catalog queries of the workspace use, by database. A restore uses
the mirror when it is available, and otherwise the mirror that the session uses.

***

### catalogs?

```ts
catalogs?: WorkspaceCatalog[];
```

Defined in: [src/models/Workspace.ts:1277](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L1277)

***

### catalogWidgets?

```ts
catalogWidgets?: object;
```

Defined in: [src/models/Workspace.ts:1371](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L1371)

What each catalog table and plot widget shows, keyed by the widget's stable ID.

#### Index Signature

```ts
[widgetId: string]: WorkspaceCatalogWidgetConfig
```

***

### colorBlendingImages?

```ts
colorBlendingImages?: WorkspaceColorBlending[];
```

Defined in: [src/models/Workspace.ts:1278](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L1278)

***

### contourDataSource?

```ts
contourDataSource?: object;
```

Defined in: [src/models/Workspace.ts:1305](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L1305)

The image that the Contour dialog shows. Left out while the dialog follows the active image,
which is the default.

#### imageId

```ts
imageId: number;
```

***

### cursor?

```ts
cursor?: object;
```

Defined in: [src/models/Workspace.ts:1311](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L1311)

Whether the cursor was frozen, and where it was, in the pixels of the image in front. A restore
puts the cursor there, so that the cursor profiles show that position. A cursor that was not
frozen then follows the mouse again when the mouse moves over the image.

#### frozen

```ts
frozen: boolean;
```

#### mirrored?

```ts
mirrored?: boolean;
```

Whether the cursor is shown on every panel of a multi-panel view. Left out when it is not.

#### position?

```ts
position?: Point2D;
```

***

### date?

```ts
date?: number;
```

Defined in: [src/models/Workspace.ts:1385](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L1385)

***

### description?

```ts
description?: string;
```

Defined in: [src/models/Workspace.ts:1275](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L1275)

***

### dialogs?

```ts
dialogs?: object;
```

Defined in: [src/models/Workspace.ts:1345](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L1345)

Where each open analysis dialog was and the tab that it showed, by the ID of the dialog. A
dialog that the user did not move and whose tab the user did not choose is left out.

#### Index Signature

```ts
[dialogId: string]: WorkspaceDialog
```

***

### dialogSettings?

```ts
dialogSettings?: object;
```

Defined in: [src/models/Workspace.ts:1350](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L1350)

The settings that the Contour and Vector Overlay dialogs showed but that were not applied. Left
out when the dialogs showed the settings of their image.

#### contour?

```ts
contour?: WorkspaceContourDialogSettings;
```

#### snippet?

```ts
snippet?: object;
```

The saved snippet that the Snippet dialog shows, by its name. The code is not saved. A
restore shows the snippet of that name that the opener has saved.

##### snippet.name

```ts
name: string;
```

#### vectorOverlay?

```ts
vectorOverlay?: WorkspaceVectorOverlayDialogSettings;
```

***

### editable?

```ts
editable?: boolean;
```

Defined in: [src/models/Workspace.ts:1272](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L1272)

***

### files?

```ts
files?: WorkspaceFile[];
```

Defined in: [src/models/Workspace.ts:1276](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L1276)

***

### frontendVersion

```ts
frontendVersion: number;
```

Defined in: [src/models/Workspace.ts:1274](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L1274)

***

### generatedImages?

```ts
generatedImages?: WorkspaceGeneratedImages[];
```

Defined in: [src/models/Workspace.ts:1283](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L1283)

The moment, PV, HiPS and image fitting images, by the requests that made them. Each request
comes after the requests that made the images it uses.

***

### hipsQuery?

```ts
hipsQuery?: WorkspaceHipsQuery;
```

Defined in: [src/models/Workspace.ts:1329](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L1329)

The fields of the HiPS query form of the Online Data Query dialog.

***

### id?

```ts
id?: string;
```

Defined in: [src/models/Workspace.ts:1270](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L1270)

***

### imageFitting?

```ts
imageFitting?: WorkspaceImageFitting;
```

Defined in: [src/models/Workspace.ts:1375](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L1375)

The settings of the Image Fitting dialog.

***

### imageView?

```ts
imageView?: WorkspaceImageViewSize;
```

Defined in: [src/models/Workspace.ts:1383](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L1383)

The size of the image view when the workspace was saved. A restore scales the zoom by how the
size changed, so that the same area of each image shows. Left out by a workspace saved before
it kept the size. A restore then uses the saved zoom as it is.

***

### layout?

```ts
layout?: WorkspaceLayout;
```

Defined in: [src/models/Workspace.ts:1377](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L1377)

***

### log?

```ts
log?: WorkspaceLog;
```

Defined in: [src/models/Workspace.ts:1300](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L1300)

What the Log widget shows. The log entries are not saved.

***

### momentAutoMatching?

```ts
momentAutoMatching?: boolean;
```

Defined in: [src/models/Workspace.ts:1320](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L1320)

Whether new moment images of the spatial reference are matched to it. Left out when they are.

***

### name?

```ts
name?: string;
```

Defined in: [src/models/Workspace.ts:1271](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L1271)

***

### onlineCatalogQuery?

```ts
onlineCatalogQuery?: WorkspaceOnlineCatalogQuery;
```

Defined in: [src/models/Workspace.ts:1327](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L1327)

The fields of the online catalog query dialog.

***

### openDialogs?

```ts
openDialogs?: string[];
```

Defined in: [src/models/Workspace.ts:1340](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L1340)

The analysis dialogs that were open, such as "contour-dialog", from the bottom one to the top
one. Left out by a workspace saved before it kept the dialogs. A restore then leaves the
dialogs as they are.

***

### openWidgetSettings?

```ts
openWidgetSettings?: WorkspaceWidgetSettingsPanel[];
```

Defined in: [src/models/Workspace.ts:1364](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L1364)

The settings panels of widgets that were open as floating panels, from the bottom one to the
top one. Left out by a workspace saved before it kept them. A restore then leaves the panels
as they are.

***

### plotWidgets?

```ts
plotWidgets?: object;
```

Defined in: [src/models/Workspace.ts:1373](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L1373)

What each profile, analysis and statistics widget shows, by the stable ID of the widget.

#### Index Signature

```ts
[widgetId: string]: WorkspacePlotWidgetConfig
```

***

### preferences?

```ts
preferences?: Partial<Record<PreferenceKeys, unknown>>;
```

Defined in: [src/models/Workspace.ts:1295](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L1295)

The values in effect of the preferences that change what the user makes next, such as the
style of a new region, by preference key. A restore applies them for the session only.

***

### references?

```ts
references?: object;
```

Defined in: [src/models/Workspace.ts:1284](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L1284)

#### raster?

```ts
raster?: number;
```

#### spatial?

```ts
spatial?: number;
```

#### spectral?

```ts
spectral?: number;
```

***

### selectedColorBlending?

```ts
selectedColorBlending?: number;
```

Defined in: [src/models/Workspace.ts:1369](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L1369)

The color-blended image in front, when it is one, by the `imageListIndex` its entry in
`colorBlendingImages` carries. `selectedFile` then names the image it is blended onto.

***

### selectedFile?

```ts
selectedFile?: number;
```

Defined in: [src/models/Workspace.ts:1296](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L1296)

***

### spectralMatchingType?

```ts
spectralMatchingType?: SpectralType;
```

Defined in: [src/models/Workspace.ts:1290](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L1290)

The spectral coordinate that spectrally matched images are matched by, such as "VRAD".

***

### thumbnail?

```ts
thumbnail?: string;
```

Defined in: [src/models/Workspace.ts:1384](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L1384)

***

### toolbar?

```ts
toolbar?: WorkspaceToolbar;
```

Defined in: [src/models/Workspace.ts:1318](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L1318)

The image toolbar.

***

### wcsOverlay?

```ts
wcsOverlay?: WorkspaceWcsOverlayText;
```

Defined in: [src/models/Workspace.ts:1376](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L1376)

***

### workspaceVersion

```ts
workspaceVersion: number;
```

Defined in: [src/models/Workspace.ts:1273](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L1273)
