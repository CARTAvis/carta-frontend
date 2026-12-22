> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WorkspaceGeneratedFile

Defined in: [src/models/Workspace.ts:527](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L527)

An image that a request made. It is saved like a file image, but without a source, because a restore makes it again instead of opening it.

## Extends

- `Omit`\<[`WorkspaceFile`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceFile.md), `"source"` | `"directory"` | `"filename"` | `"hdu"`>

## Properties

### aipsBeamSupport?

```ts
aipsBeamSupport?: boolean;
```

Defined in: [src/models/Workspace.ts:388](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L388)

Whether the backend opened the image with AIPS beam support. Left out for an image that is not opened from a file, and by an older workspace.

#### Inherited from

[`WorkspaceFile`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceFile.md).[`aipsBeamSupport`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceFile.md#aipsbeamsupport)

***

### animationChannelRange?

```ts
animationChannelRange?: [number, number];
```

Defined in: [src/models/Workspace.ts:352](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L352)

The channels that the animator plays, as channel indices. Left out when it plays every channel.

#### Inherited from

[`WorkspaceFile`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceFile.md).[`animationChannelRange`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceFile.md#animationchannelrange)

***

### axisZoomLevel?

```ts
axisZoomLevel?: Point2D;
```

Defined in: [src/models/Workspace.ts:360](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L360)

#### Inherited from

[`WorkspaceFile`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceFile.md).[`axisZoomLevel`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceFile.md#axiszoomlevel)

***

### beam?

```ts
beam?: object;
```

Defined in: [src/models/Workspace.ts:374](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L374)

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

#### Inherited from

[`WorkspaceFile`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceFile.md).[`beam`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceFile.md#beam)

***

### center?

```ts
center?: Point2D;
```

Defined in: [src/models/Workspace.ts:358](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L358)

#### Inherited from

[`WorkspaceFile`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceFile.md).[`center`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceFile.md#center)

***

### channel?

```ts
channel?: number;
```

Defined in: [src/models/Workspace.ts:362](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L362)

#### Inherited from

[`WorkspaceFile`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceFile.md).[`channel`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceFile.md#channel)

***

### colorbarLabelCustomText?

```ts
colorbarLabelCustomText?: string;
```

Defined in: [src/models/Workspace.ts:394](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L394)

The custom label of the colorbar of the image. Left out when it is the default label.

#### Inherited from

[`WorkspaceFile`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceFile.md).[`colorbarLabelCustomText`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceFile.md#colorbarlabelcustomtext)

***

### contourConfig?

```ts
contourConfig?: WorkspaceContourConfig;
```

Defined in: [src/models/Workspace.ts:397](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L397)

#### Inherited from

[`WorkspaceFile`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceFile.md).[`contourConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceFile.md#contourconfig)

***

### fitResult?

```ts
fitResult?: WorkspaceImageFitResult;
```

Defined in: [src/models/Workspace.ts:390](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L390)

The result of the last image fitting of the image. Left out when the image has no result.

#### Inherited from

[`WorkspaceFile`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceFile.md).[`fitResult`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceFile.md#fitresult)

***

### fittingImage?

```ts
fittingImage?: "model" | "residual";
```

Defined in: [src/models/Workspace.ts:533](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L533)

For an image that an image fitting made, whether it is the model or the residual.

***

### id

```ts
id: number;
```

Defined in: [src/models/Workspace.ts:344](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L344)

#### Inherited from

[`WorkspaceFile`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceFile.md).[`id`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceFile.md#id)

***

### imageListIndex?

```ts
imageListIndex?: number;
```

Defined in: [src/models/Workspace.ts:386](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L386)

The place of the image in the image list. The places count the images that the workspace does
not save, so only their order matters. Left out by a workspace saved before it kept the place.

#### Inherited from

[`WorkspaceFile`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceFile.md).[`imageListIndex`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceFile.md#imagelistindex)

***

### intensityUnit?

```ts
intensityUnit?: string;
```

Defined in: [src/models/Workspace.ts:370](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L370)

The intensity unit of the spectral profiles of the image.

#### Inherited from

[`WorkspaceFile`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceFile.md).[`intensityUnit`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceFile.md#intensityunit)

***

### moment?

```ts
moment?: any;
```

Defined in: [src/models/Workspace.ts:531](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L531)

For a moment image, the moment of the request that the image shows.

***

### name?

```ts
name?: string;
```

Defined in: [src/models/Workspace.ts:529](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L529)

The name the image had when it was saved, for naming it to the user.

***

### offsetCoordinates?

```ts
offsetCoordinates?: object;
```

Defined in: [src/models/Workspace.ts:379](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L379)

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

#### Inherited from

[`WorkspaceFile`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceFile.md).[`offsetCoordinates`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceFile.md#offsetcoordinates)

***

### references?

```ts
references?: object;
```

Defined in: [src/models/Workspace.ts:353](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L353)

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

#### Inherited from

[`WorkspaceFile`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceFile.md).[`references`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceFile.md#references)

***

### regionsSet?

```ts
regionsSet?: object;
```

Defined in: [src/models/Workspace.ts:407](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L407)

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

#### Inherited from

[`WorkspaceFile`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceFile.md).[`regionsSet`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceFile.md#regionsset)

***

### renderConfig?

```ts
renderConfig?: WorkspaceRenderConfig;
```

Defined in: [src/models/Workspace.ts:396](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L396)

#### Inherited from

[`WorkspaceFile`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceFile.md).[`renderConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceFile.md#renderconfig)

***

### restFrame?

```ts
restFrame?: object;
```

Defined in: [src/models/Workspace.ts:381](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L381)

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

#### Inherited from

[`WorkspaceFile`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceFile.md).[`restFrame`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceFile.md#restframe)

***

### restFrequency?

```ts
restFrequency?: object;
```

Defined in: [src/models/Workspace.ts:372](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L372)

The rest frequency that converts the spectral axis. Left out when it is the rest frequency in the header.

#### unit

```ts
unit: string;
```

#### value

```ts
value: number;
```

#### Inherited from

[`WorkspaceFile`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceFile.md).[`restFrequency`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceFile.md#restfrequency)

***

### spectralCoordinate?

```ts
spectralCoordinate?: string;
```

Defined in: [src/models/Workspace.ts:365](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L365)

The spectral coordinate of the spectral axis, and the secondary spectral coordinate, with the names that the spectral settings use.

#### Inherited from

[`WorkspaceFile`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceFile.md).[`spectralCoordinate`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceFile.md#spectralcoordinate)

***

### spectralCoordinateSecondary?

```ts
spectralCoordinateSecondary?: string;
```

Defined in: [src/models/Workspace.ts:366](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L366)

#### Inherited from

[`WorkspaceFile`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceFile.md).[`spectralCoordinateSecondary`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceFile.md#spectralcoordinatesecondary)

***

### spectralSystem?

```ts
spectralSystem?: SpectralSystem;
```

Defined in: [src/models/Workspace.ts:368](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L368)

The spectral system. [SpectralSystem.BARY](https://cartavis.org/carta-frontend/next/api/enums/enumerations/SpectralSystem.md#bary) is saved as `"BARYCENT"`, and [SpectralSystem.TOPO](https://cartavis.org/carta-frontend/next/api/enums/enumerations/SpectralSystem.md#topo) as `"TOPOCENT"`.

#### Inherited from

[`WorkspaceFile`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceFile.md).[`spectralSystem`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceFile.md#spectralsystem)

***

### stokes?

```ts
stokes?: number;
```

Defined in: [src/models/Workspace.ts:363](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L363)

#### Inherited from

[`WorkspaceFile`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceFile.md).[`stokes`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceFile.md#stokes)

***

### timeSeriesMember?

```ts
timeSeriesMember?: boolean;
```

Defined in: [src/models/Workspace.ts:350](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L350)

#### Inherited from

[`WorkspaceFile`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceFile.md).[`timeSeriesMember`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceFile.md#timeseriesmember)

***

### titleCustomText?

```ts
titleCustomText?: string;
```

Defined in: [src/models/Workspace.ts:392](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L392)

The custom title of the image in the WCS overlay. Left out when it is the default title, the file name.

#### Inherited from

[`WorkspaceFile`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceFile.md).[`titleCustomText`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceFile.md#titlecustomtext)

***

### unappliedContourConfig?

```ts
unappliedContourConfig?: WorkspaceContourConfig;
```

Defined in: [src/models/Workspace.ts:403](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L403)

The contour settings of an image whose contours are off, such as a color that the user chose
before applying contours. It is not in `contourConfig`, because a workspace with `contourConfig` shows the contours.

#### Inherited from

[`WorkspaceFile`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceFile.md).[`unappliedContourConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceFile.md#unappliedcontourconfig)

***

### unappliedVectorOverlayConfig?

```ts
unappliedVectorOverlayConfig?: WorkspaceVectorOverlayConfig;
```

Defined in: [src/models/Workspace.ts:405](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L405)

The vector overlay settings of an image whose vector overlay is off, as for `unappliedContourConfig`.

#### Inherited from

[`WorkspaceFile`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceFile.md).[`unappliedVectorOverlayConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceFile.md#unappliedvectoroverlayconfig)

***

### vectorOverlayConfig?

```ts
vectorOverlayConfig?: WorkspaceVectorOverlayConfig;
```

Defined in: [src/models/Workspace.ts:398](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L398)

#### Inherited from

[`WorkspaceFile`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceFile.md).[`vectorOverlayConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceFile.md#vectoroverlayconfig)

***

### zoomAxis?

```ts
zoomAxis?: "x" | "y" | "both";
```

Defined in: [src/models/Workspace.ts:361](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L361)

#### Inherited from

[`WorkspaceFile`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceFile.md).[`zoomAxis`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceFile.md#zoomaxis)

***

### zoomLevel?

```ts
zoomLevel?: number;
```

Defined in: [src/models/Workspace.ts:359](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L359)

#### Inherited from

[`WorkspaceFile`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceFile.md).[`zoomLevel`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceFile.md#zoomlevel)
