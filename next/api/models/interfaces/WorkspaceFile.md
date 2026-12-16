> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WorkspaceFile

Defined in: [src/models/Workspace.ts:343](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L343)

## Properties

### aipsBeamSupport?

```ts
aipsBeamSupport?: boolean;
```

Defined in: [src/models/Workspace.ts:388](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L388)

Whether the backend opened the image with AIPS beam support. Left out for an image that is not opened from a file, and by an older workspace.

***

### animationChannelRange?

```ts
animationChannelRange?: [number, number];
```

Defined in: [src/models/Workspace.ts:352](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L352)

The channels that the animator plays, as channel indices. Left out when it plays every channel.

***

### axisZoomLevel?

```ts
axisZoomLevel?: Point2D;
```

Defined in: [src/models/Workspace.ts:360](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L360)

***

### beam?

```ts
beam?: object;
```

Defined in: [src/models/Workspace.ts:374](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L374)

The beam overlay settings of an image that has a beam.

#### color

```ts
color: string;
```

#### shiftX

```ts
shiftX: number;
```

#### shiftY

```ts
shiftY: number;
```

#### type

```ts
type: BeamType;
```

#### visible

```ts
visible: boolean;
```

#### width

```ts
width: number;
```

***

### center?

```ts
center?: Point2D;
```

Defined in: [src/models/Workspace.ts:358](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L358)

***

### channel?

```ts
channel?: number;
```

Defined in: [src/models/Workspace.ts:362](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L362)

***

### colorbarLabelCustomText?

```ts
colorbarLabelCustomText?: string;
```

Defined in: [src/models/Workspace.ts:394](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L394)

The custom label of the colorbar of the image. Left out when it is the default label.

***

### contourConfig?

```ts
contourConfig?: WorkspaceContourConfig;
```

Defined in: [src/models/Workspace.ts:397](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L397)

***

### directory?

```ts
directory?: string;
```

Defined in: [src/models/Workspace.ts:347](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L347)

***

### filename?

```ts
filename?: string;
```

Defined in: [src/models/Workspace.ts:348](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L348)

***

### fitResult?

```ts
fitResult?: WorkspaceImageFitResult;
```

Defined in: [src/models/Workspace.ts:390](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L390)

The result of the last image fitting of the image. Left out when the image has no result.

***

### hdu?

```ts
hdu?: string;
```

Defined in: [src/models/Workspace.ts:349](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L349)

***

### id

```ts
id: number;
```

Defined in: [src/models/Workspace.ts:344](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L344)

***

### imageListIndex?

```ts
imageListIndex?: number;
```

Defined in: [src/models/Workspace.ts:386](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L386)

The place of the image in the image list. The places count the images that the workspace does
not save, so only their order matters. Left out by a workspace saved before it kept the place.

***

### intensityUnit?

```ts
intensityUnit?: string;
```

Defined in: [src/models/Workspace.ts:370](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L370)

The intensity unit of the spectral profiles of the image.

***

### offsetCoordinates?

```ts
offsetCoordinates?: object;
```

Defined in: [src/models/Workspace.ts:379](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L379)

The offset coordinates, once the image has an offset center. Saves the center in image pixels, whether the center is the origin
or the pole, and whether they are shown. A workspace that leaves out `shown` shows them.

#### center

```ts
center: Point2D;
```

#### shown?

```ts
shown?: boolean;
```

#### skyRefIs

```ts
skyRefIs: SkyRefIs;
```

***

### references?

```ts
references?: object;
```

Defined in: [src/models/Workspace.ts:353](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L353)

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

### regionsSet?

```ts
regionsSet?: object;
```

Defined in: [src/models/Workspace.ts:407](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L407)

The regions of an image that is not matched to another image, and the region that the image toolbar creates for it.

#### newRegionType?

```ts
newRegionType?: any;
```

The type of a new region, and whether the mouse creates regions.

#### regionMode?

```ts
regionMode?: RegionMode;
```

#### regions?

```ts
regions?: WorkspaceRegion[];
```

#### selectedRegion?

```ts
selectedRegion?: number;
```

#### selectedRegions?

```ts
selectedRegions?: number[];
```

The regions that were selected together, by their saved IDs. Left out when one region or none was selected.

***

### renderConfig?

```ts
renderConfig?: WorkspaceRenderConfig;
```

Defined in: [src/models/Workspace.ts:396](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L396)

***

### restFrame?

```ts
restFrame?: object;
```

Defined in: [src/models/Workspace.ts:381](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L381)

The rest frame of the spectral axis, for an image that supports a rest frame.

#### enabled

```ts
enabled: boolean;
```

#### redshift

```ts
redshift: number;
```

#### shiftMode

```ts
shiftMode: RestFrameShiftMode;
```

#### velocityConvention

```ts
velocityConvention: VelocityConvention;
```

***

### restFrequency?

```ts
restFrequency?: object;
```

Defined in: [src/models/Workspace.ts:372](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L372)

The rest frequency that converts the spectral axis. Left out when it is the rest frequency in the header.

#### unit

```ts
unit: string;
```

#### value

```ts
value: number;
```

***

### source?

```ts
source?: WorkspaceImageSource;
```

Defined in: [src/models/Workspace.ts:345](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L345)

***

### spectralCoordinate?

```ts
spectralCoordinate?: string;
```

Defined in: [src/models/Workspace.ts:365](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L365)

The spectral coordinate of the spectral axis, and the secondary spectral coordinate, with the names that the spectral settings use.

***

### spectralCoordinateSecondary?

```ts
spectralCoordinateSecondary?: string;
```

Defined in: [src/models/Workspace.ts:366](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L366)

***

### spectralSystem?

```ts
spectralSystem?: SpectralSystem;
```

Defined in: [src/models/Workspace.ts:368](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L368)

The spectral system. [SpectralSystem.BARY](https://cartavis.org/carta-frontend/next/api/enums/enumerations/SpectralSystem.md#bary) is saved as `"BARYCENT"`, and [SpectralSystem.TOPO](https://cartavis.org/carta-frontend/next/api/enums/enumerations/SpectralSystem.md#topo) as `"TOPOCENT"`.

***

### stokes?

```ts
stokes?: number;
```

Defined in: [src/models/Workspace.ts:363](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L363)

***

### timeSeriesMember?

```ts
timeSeriesMember?: boolean;
```

Defined in: [src/models/Workspace.ts:350](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L350)

***

### titleCustomText?

```ts
titleCustomText?: string;
```

Defined in: [src/models/Workspace.ts:392](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L392)

The custom title of the image in the WCS overlay. Left out when it is the default title, the file name.

***

### unappliedContourConfig?

```ts
unappliedContourConfig?: WorkspaceContourConfig;
```

Defined in: [src/models/Workspace.ts:403](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L403)

The contour settings of an image whose contours are off, such as a color that the user chose
before applying contours. It is not in `contourConfig`, because a workspace with `contourConfig` shows the contours.

***

### unappliedVectorOverlayConfig?

```ts
unappliedVectorOverlayConfig?: WorkspaceVectorOverlayConfig;
```

Defined in: [src/models/Workspace.ts:405](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L405)

The vector overlay settings of an image whose vector overlay is off, as for `unappliedContourConfig`.

***

### vectorOverlayConfig?

```ts
vectorOverlayConfig?: WorkspaceVectorOverlayConfig;
```

Defined in: [src/models/Workspace.ts:398](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L398)

***

### zoomAxis?

```ts
zoomAxis?: "x" | "y" | "both";
```

Defined in: [src/models/Workspace.ts:361](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L361)

***

### zoomLevel?

```ts
zoomLevel?: number;
```

Defined in: [src/models/Workspace.ts:359](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L359)
