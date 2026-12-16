> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: FrameStore

Defined in: stores/Frame/FrameStore.ts:94

## Constructors

### Constructor

```ts
new FrameStore(frameInfo, pvGeneratorWidget?): FrameStore;
```

Defined in: stores/Frame/FrameStore.ts:1245

#### Parameters

##### frameInfo

[`FrameInfo`](https://cartavis.org/carta-frontend/api/stores/interfaces/FrameInfo.md)

##### pvGeneratorWidget?

[`PvGeneratorWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/PvGeneratorWidgetStore.md)

#### Returns

`FrameStore`

## Properties

### animationChannelRange

```ts
animationChannelRange: NumberRange;
```

Defined in: stores/Frame/FrameStore.ts:175

***

### center

```ts
center: Point2D;
```

Defined in: stores/Frame/FrameStore.ts:162

View center in pixel coordinates

***

### channel

```ts
channel: number = 0;
```

Defined in: stores/Frame/FrameStore.ts:172

***

### channelMapInnerOverlayStore

```ts
readonly channelMapInnerOverlayStore: ChannelMapInnerOverlayStore;
```

Defined in: stores/Frame/FrameStore.ts:130

***

### channelMapOuterOverlayStore

```ts
readonly channelMapOuterOverlayStore: ChannelMapOuterOverlayStore;
```

Defined in: stores/Frame/FrameStore.ts:129

***

### channelSecondaryValues

```ts
channelSecondaryValues: number[] = [];
```

Defined in: stores/Frame/FrameStore.ts:158

***

### channelValues

```ts
channelValues: number[] = [];
```

Defined in: stores/Frame/FrameStore.ts:157

***

### colorbarLabelCustomText

```ts
colorbarLabelCustomText: string = "arbitrary units";
```

Defined in: stores/Frame/FrameStore.ts:182

***

### colorbarStore

```ts
readonly colorbarStore: ColorbarStore;
```

Defined in: stores/Frame/FrameStore.ts:131

***

### contourConfig

```ts
readonly contourConfig: ContourConfigStore;
```

Defined in: stores/Frame/FrameStore.ts:143

***

### contourStores

```ts
contourStores: Map<number, ContourStore>;
```

Defined in: stores/Frame/FrameStore.ts:178

***

### currentCompressionQuality

```ts
currentCompressionQuality: number = 100;
```

Defined in: stores/Frame/FrameStore.ts:177

***

### currentFrameView

```ts
currentFrameView: FrameView | null = null;
```

Defined in: stores/Frame/FrameStore.ts:176

***

### cursorInfo

```ts
cursorInfo: CursorInfo;
```

Defined in: stores/Frame/FrameStore.ts:167

***

### cursorValue

```ts
cursorValue: object;
```

Defined in: stores/Frame/FrameStore.ts:168

#### channel

```ts
channel: number;
```

#### position

```ts
position: Point2D;
```

#### value

```ts
value: number;
```

***

### defaultWcsEpoch

```ts
readonly defaultWcsEpoch: string;
```

Defined in: stores/Frame/FrameStore.ts:126

***

### defaultWcsEquinox

```ts
readonly defaultWcsEquinox: string;
```

Defined in: stores/Frame/FrameStore.ts:125

***

### defaultWcsSystem

```ts
readonly defaultWcsSystem: SystemType;
```

Defined in: stores/Frame/FrameStore.ts:124

***

### fittingLog

```ts
fittingLog: string = "";
```

Defined in: stores/Frame/FrameStore.ts:196

***

### fittingModelImage

```ts
fittingModelImage: FrameStore | null = null;
```

Defined in: stores/Frame/FrameStore.ts:197

***

### fittingResidualImage

```ts
fittingResidualImage: FrameStore | null = null;
```

Defined in: stores/Frame/FrameStore.ts:198

***

### fittingResult

```ts
fittingResult: string = "";
```

Defined in: stores/Frame/FrameStore.ts:194

***

### fittingResultRegionParams

```ts
fittingResultRegionParams: object[] = [];
```

Defined in: stores/Frame/FrameStore.ts:195

#### points

```ts
points: Point2D[];
```

#### rotation

```ts
rotation: number;
```

***

### frameInfo

```ts
frameInfo: FrameInfo;
```

Defined in: stores/Frame/FrameStore.ts:127

***

### generatedPVRegionId

```ts
generatedPVRegionId: number = 0;
```

Defined in: stores/Frame/FrameStore.ts:193

***

### intensityUnit

```ts
intensityUnit: string | undefined = undefined;
```

Defined in: stores/Frame/FrameStore.ts:209

***

### isCursorMoving

```ts
isCursorMoving: boolean = false;
```

Defined in: stores/Frame/FrameStore.ts:169

***

### isMoving

```ts
isMoving: boolean = false;
```

Defined in: stores/Frame/FrameStore.ts:179

***

### isOffsetCoord

```ts
isOffsetCoord: boolean = false;
```

Defined in: stores/Frame/FrameStore.ts:211

***

### isRequestingMoments

```ts
isRequestingMoments: boolean = false;
```

Defined in: stores/Frame/FrameStore.ts:200

***

### isRequestingPV

```ts
isRequestingPV: boolean = false;
```

Defined in: stores/Frame/FrameStore.ts:202

***

### isRequestPVCancelling

```ts
isRequestPVCancelling: boolean = false;
```

Defined in: stores/Frame/FrameStore.ts:204

***

### isValidWcs

```ts
readonly isValidWcs: boolean = false;
```

Defined in: stores/Frame/FrameStore.ts:123

***

### isZooming

```ts
isZooming: boolean = false;
```

Defined in: stores/Frame/FrameStore.ts:180

***

### momentImages

```ts
momentImages: FrameStore[] = [];
```

Defined in: stores/Frame/FrameStore.ts:191

***

### offsetCenter

```ts
offsetCenter: Point2D;
```

Defined in: stores/Frame/FrameStore.ts:166

View center for the relative coordinate in pixel coordinates

***

### overlayBeamSettings

```ts
overlayBeamSettings: OverlayBeamStore;
```

Defined in: stores/Frame/FrameStore.ts:184

***

### overlayStore

```ts
readonly overlayStore: OverlayStore;
```

Defined in: stores/Frame/FrameStore.ts:128

***

### pixelUnitSizeArcsec

```ts
readonly pixelUnitSizeArcsec: Point2D | null;
```

Defined in: stores/Frame/FrameStore.ts:106

***

### pointShapeCache

```ts
pointShapeCache: PointAnnotationShape;
```

Defined in: stores/Frame/FrameStore.ts:147

***

### previewPVRasterData

```ts
previewPVRasterData: Float32Array;
```

Defined in: stores/Frame/FrameStore.ts:208

***

### pvImages

```ts
pvImages: FrameStore[] = [];
```

Defined in: stores/Frame/FrameStore.ts:192

***

### rasterScalingReference

```ts
rasterScalingReference: FrameStore | null = null;
```

Defined in: stores/Frame/FrameStore.ts:187

***

### renderConfig

```ts
readonly renderConfig: RenderConfigStore;
```

Defined in: stores/Frame/FrameStore.ts:142

***

### requestingMomentsProgress

```ts
requestingMomentsProgress: number = 0;
```

Defined in: stores/Frame/FrameStore.ts:201

***

### requestingPVProgress

```ts
requestingPVProgress: number = 0;
```

Defined in: stores/Frame/FrameStore.ts:203

***

### requiredChannel

```ts
requiredChannel: number = 0;
```

Defined in: stores/Frame/FrameStore.ts:174

***

### requiredFrameViewForRegionRender

```ts
requiredFrameViewForRegionRender: FrameView;
```

Defined in: stores/Frame/FrameStore.ts:117

***

### requiredStokes

```ts
requiredStokes: number = 0;
```

Defined in: stores/Frame/FrameStore.ts:173

***

### restFreqStore

```ts
restFreqStore: RestFreqStore;
```

Defined in: stores/Frame/FrameStore.ts:140

***

### secondaryRasterScalingImages

```ts
secondaryRasterScalingImages: FrameStore[] = [];
```

Defined in: stores/Frame/FrameStore.ts:190

***

### secondarySpatialImages

```ts
secondarySpatialImages: FrameStore[] = [];
```

Defined in: stores/Frame/FrameStore.ts:188

***

### secondarySpectralImages

```ts
secondarySpectralImages: FrameStore[] = [];
```

Defined in: stores/Frame/FrameStore.ts:189

***

### skyRefIs

```ts
skyRefIs: SkyRefIs = SkyRefIs.Origin;
```

Defined in: stores/Frame/FrameStore.ts:212

***

### spatialReference

```ts
spatialReference: FrameStore | null = null;
```

Defined in: stores/Frame/FrameStore.ts:185

***

### spatialTransformAST

```ts
spatialTransformAST: any = null;
```

Defined in: stores/Frame/FrameStore.ts:135

***

### spectralCoordsSupported

```ts
spectralCoordsSupported: 
  | Map<string | undefined, {
  type: SpectralType | null;
  unit: SpectralUnit | null;
}>
  | null = null;
```

Defined in: stores/Frame/FrameStore.ts:133

***

### spectralReference

```ts
spectralReference: FrameStore | null = null;
```

Defined in: stores/Frame/FrameStore.ts:186

***

### spectralSystem

```ts
spectralSystem: SpectralSystem | null = null;
```

Defined in: stores/Frame/FrameStore.ts:156

***

### spectralSystemsSupported

```ts
spectralSystemsSupported: SpectralSystem[] | null = null;
```

Defined in: stores/Frame/FrameStore.ts:134

***

### spectralType

```ts
spectralType: SpectralType | null = null;
```

Defined in: stores/Frame/FrameStore.ts:152

***

### spectralTypeSecondary

```ts
spectralTypeSecondary: SpectralType | null = null;
```

Defined in: stores/Frame/FrameStore.ts:154

***

### spectralUnit

```ts
spectralUnit: SpectralUnit | null = null;
```

Defined in: stores/Frame/FrameStore.ts:153

***

### spectralUnitSecondary

```ts
spectralUnitSecondary: SpectralUnit | null = null;
```

Defined in: stores/Frame/FrameStore.ts:155

***

### stokes

```ts
stokes: number = 0;
```

Defined in: stores/Frame/FrameStore.ts:171

***

### stokesFiles

```ts
stokesFiles: StokesFile[] = [];
```

Defined in: stores/Frame/FrameStore.ts:206

***

### titleCustomText

```ts
titleCustomText: string = "";
```

Defined in: stores/Frame/FrameStore.ts:183

***

### updatePreviewDataGenerator

```ts
updatePreviewDataGenerator: Generator;
```

Defined in: stores/Frame/FrameStore.ts:3444

***

### vectorOverlayConfig

```ts
readonly vectorOverlayConfig: VectorOverlayConfigStore;
```

Defined in: stores/Frame/FrameStore.ts:144

***

### vectorOverlayStore

```ts
readonly vectorOverlayStore: VectorOverlayStore;
```

Defined in: stores/Frame/FrameStore.ts:145

***

### wcsInfo

```ts
wcsInfo: FrameSet;
```

Defined in: stores/Frame/FrameStore.ts:119

***

### wcsInfo3D

```ts
readonly wcsInfo3D: FrameSet;
```

Defined in: stores/Frame/FrameStore.ts:122

***

### wcsInfoForTransformation

```ts
readonly wcsInfoForTransformation: FrameSet;
```

Defined in: stores/Frame/FrameStore.ts:120

***

### wcsInfoOffset

```ts
wcsInfoOffset: FrameSet;
```

Defined in: stores/Frame/FrameStore.ts:121

***

### zoomLevel

```ts
zoomLevel: number = 1;
```

Defined in: stores/Frame/FrameStore.ts:170

## Accessors

### aspectRatio

#### Get Signature

```ts
get aspectRatio(): number;
```

Defined in: stores/Frame/FrameStore.ts:250

##### Returns

`number`

***

### beamAllChannels

#### Get Signature

```ts
get beamAllChannels(): IBeam[];
```

Defined in: stores/Frame/FrameStore.ts:500

##### Returns

`IBeam`\[]

***

### beamProperties

#### Get Signature

```ts
get beamProperties(): 
  | {
  angle: number;
  majorAxis: number;
  minorAxis: number;
  overlayBeamSettings: OverlayBeamStore;
  x: number;
  y: number;
}
  | null;
```

Defined in: stores/Frame/FrameStore.ts:474

##### Returns

\| \{
`angle`: `number`;
`majorAxis`: `number`;
`minorAxis`: `number`;
`overlayBeamSettings`: [`OverlayBeamStore`](https://cartavis.org/carta-frontend/api/stores/classes/OverlayBeamStore.md);
`x`: `number`;
`y`: `number`;
}
\| `null`

***

### centerMovement

#### Get Signature

```ts
get centerMovement(): Point2D;
```

Defined in: stores/Frame/FrameStore.ts:226

##### Returns

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

***

### centerWCS

#### Get Signature

```ts
get centerWCS(): WCSPoint2D | null;
```

Defined in: stores/Frame/FrameStore.ts:1208

##### Returns

[`WCSPoint2D`](https://cartavis.org/carta-frontend/api/models/classes/WCSPoint2D.md) | `null`

***

### channelInfo

#### Get Signature

```ts
get channelInfo(): ChannelInfo | undefined;
```

Defined in: stores/Frame/FrameStore.ts:530

##### Returns

[`ChannelInfo`](https://cartavis.org/carta-frontend/api/models/interfaces/ChannelInfo.md) | `undefined`

***

### channelType

#### Get Signature

```ts
get channelType(): string;
```

Defined in: stores/Frame/FrameStore.ts:771

##### Returns

`string`

***

### channelValueBounds

#### Get Signature

```ts
get channelValueBounds(): any;
```

Defined in: stores/Frame/FrameStore.ts:1007

##### Returns

`any`

***

### contourProgress

#### Get Signature

```ts
get contourProgress(): number;
```

Defined in: stores/Frame/FrameStore.ts:1082

##### Returns

`number`

***

### coordinateOptions

#### Get Signature

```ts
get coordinateOptions(): object[];
```

Defined in: stores/Frame/FrameStore.ts:1176

##### Returns

`object`\[]

***

### coordinateOptionsZ

#### Get Signature

```ts
get coordinateOptionsZ(): object[];
```

Defined in: stores/Frame/FrameStore.ts:1182

##### Returns

`object`\[]

***

### depthAxisInfo

#### Get Signature

```ts
get depthAxisInfo(): string;
```

Defined in: stores/Frame/FrameStore.ts:824

##### Returns

`string`

***

### depthNumber

#### Get Signature

```ts
get depthNumber(): number;
```

Defined in: stores/Frame/FrameStore.ts:719

##### Returns

`number`

***

### dimension

#### Get Signature

```ts
get dimension(): string;
```

Defined in: stores/Frame/FrameStore.ts:724

##### Returns

`string`

***

### dirX

#### Get Signature

```ts
get dirX(): number;
```

Defined in: stores/Frame/FrameStore.ts:741

##### Returns

`number`

***

### dirXLabel

#### Get Signature

```ts
get dirXLabel(): string;
```

Defined in: stores/Frame/FrameStore.ts:791

##### Returns

`string`

***

### dirXNumber

#### Get Signature

```ts
get dirXNumber(): number;
```

Defined in: stores/Frame/FrameStore.ts:699

##### Returns

`number`

***

### dirY

#### Get Signature

```ts
get dirY(): number;
```

Defined in: stores/Frame/FrameStore.ts:746

##### Returns

`number`

***

### dirYLabel

#### Get Signature

```ts
get dirYLabel(): string;
```

Defined in: stores/Frame/FrameStore.ts:795

##### Returns

`string`

***

### dirYNumber

#### Get Signature

```ts
get dirYNumber(): number;
```

Defined in: stores/Frame/FrameStore.ts:704

##### Returns

`number`

***

### dynamicLayout

#### Get Signature

```ts
get dynamicLayout(): object;
```

Defined in: stores/Frame/FrameStore.ts:1235

##### Returns

`object`

###### ctype

```ts
ctype: string;
```

###### layoutName

```ts
layoutName: string;
```

***

### filename

#### Get Signature

```ts
get filename(): string;
```

Defined in: stores/Frame/FrameStore.ts:214

##### Returns

`string`

***

### fovSize

#### Get Signature

```ts
get fovSize(): Point2D;
```

Defined in: stores/Frame/FrameStore.ts:373

##### Returns

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

***

### fovSizeWCS

#### Get Signature

```ts
get fovSizeWCS(): WCSPoint2D;
```

Defined in: stores/Frame/FrameStore.ts:377

##### Returns

[`WCSPoint2D`](https://cartavis.org/carta-frontend/api/models/classes/WCSPoint2D.md)

***

### hasLinearStokes

#### Get Signature

```ts
get hasLinearStokes(): boolean;
```

Defined in: stores/Frame/FrameStore.ts:1130

##### Returns

`boolean`

***

### hasSharedRegions

#### Get Signature

```ts
get hasSharedRegions(): boolean;
```

Defined in: stores/Frame/FrameStore.ts:238

##### Returns

`boolean`

***

### hasSquarePixels

#### Get Signature

```ts
get hasSquarePixels(): boolean;
```

Defined in: stores/Frame/FrameStore.ts:266

##### Returns

`boolean`

***

### hasStokes

#### Get Signature

```ts
get hasStokes(): boolean;
```

Defined in: stores/Frame/FrameStore.ts:999

##### Returns

`boolean`

***

### hasVisibleBeam

#### Get Signature

```ts
get hasVisibleBeam(): boolean;
```

Defined in: stores/Frame/FrameStore.ts:526

##### Returns

`boolean`

***

### headerRestFreq

#### Get Signature

```ts
get headerRestFreq(): number;
```

Defined in: stores/Frame/FrameStore.ts:1204

##### Returns

`number`

***

### headerUnit

#### Get Signature

```ts
get headerUnit(): string | undefined;
```

Defined in: stores/Frame/FrameStore.ts:447

##### Returns

`string` | `undefined`

***

### id

#### Get Signature

```ts
get id(): number;
```

Defined in: stores/Frame/FrameStore.ts:222

The unique identifier of the frame.

##### Returns

`number`

***

### intensityConfig

#### Get Signature

```ts
get intensityConfig(): IntensityConfig;
```

Defined in: stores/Frame/FrameStore.ts:635

##### Returns

[`IntensityConfig`](https://cartavis.org/carta-frontend/api/models/index.md#intensityconfig)

***

### isCoordChannel

#### Get Signature

```ts
get isCoordChannel(): boolean;
```

Defined in: stores/Frame/FrameStore.ts:958

##### Returns

`boolean`

***

### isCoordChannelSecondary

#### Get Signature

```ts
get isCoordChannelSecondary(): boolean;
```

Defined in: stores/Frame/FrameStore.ts:962

##### Returns

`boolean`

***

### isCoordVelocity

#### Get Signature

```ts
get isCoordVelocity(): boolean;
```

Defined in: stores/Frame/FrameStore.ts:966

##### Returns

`boolean`

***

### isCursorValueCurrent

#### Get Signature

```ts
get isCursorValueCurrent(): boolean;
```

Defined in: stores/Frame/FrameStore.ts:1049

##### Returns

`boolean`

***

### isNormalImage

#### Get Signature

```ts
get isNormalImage(): boolean;
```

Defined in: stores/Frame/FrameStore.ts:262

##### Returns

`boolean`

***

### isPreview

#### Get Signature

```ts
get isPreview(): boolean;
```

Defined in: stores/Frame/FrameStore.ts:1221

##### Returns

`boolean`

***

### isPVImage

#### Get Signature

```ts
get isPVImage(): boolean;
```

Defined in: stores/Frame/FrameStore.ts:623

##### Returns

`boolean`

***

### isRenderable

#### Get Signature

```ts
get isRenderable(): boolean;
```

Defined in: stores/Frame/FrameStore.ts:443

##### Returns

`boolean`

***

### isRestFreqEditable

#### Get Signature

```ts
get isRestFreqEditable(): boolean;
```

Defined in: stores/Frame/FrameStore.ts:951

##### Returns

`boolean`

***

### isSecondarySpectralPropsEqual

#### Get Signature

```ts
get isSecondarySpectralPropsEqual(): boolean;
```

Defined in: stores/Frame/FrameStore.ts:940

##### Returns

`boolean`

***

### isSpectralChannel

#### Get Signature

```ts
get isSpectralChannel(): boolean;
```

Defined in: stores/Frame/FrameStore.ts:767

##### Returns

`boolean`

***

### isSpectralCoordinateConvertible

#### Get Signature

```ts
get isSpectralCoordinateConvertible(): boolean;
```

Defined in: stores/Frame/FrameStore.ts:915

##### Returns

`boolean`

***

### isSpectralPropsEqual

#### Get Signature

```ts
get isSpectralPropsEqual(): boolean;
```

Defined in: stores/Frame/FrameStore.ts:929

##### Returns

`boolean`

***

### isSpectralSystemConvertible

#### Get Signature

```ts
get isSpectralSystemConvertible(): boolean;
```

Defined in: stores/Frame/FrameStore.ts:922

##### Returns

`boolean`

***

### isSwappedZ

#### Get Signature

```ts
get isSwappedZ(): boolean;
```

Defined in: stores/Frame/FrameStore.ts:763

##### Returns

`boolean`

***

### isUVImage

#### Get Signature

```ts
get isUVImage(): boolean;
```

Defined in: stores/Frame/FrameStore.ts:864

##### Returns

`boolean`

***

### isXY

#### Get Signature

```ts
get isXY(): boolean;
```

Defined in: stores/Frame/FrameStore.ts:755

##### Returns

`boolean`

***

### isYX

#### Get Signature

```ts
get isYX(): boolean;
```

Defined in: stores/Frame/FrameStore.ts:759

##### Returns

`boolean`

***

### maxMip

#### Get Signature

```ts
get maxMip(): number;
```

Defined in: stores/Frame/FrameStore.ts:242

##### Returns

`number`

***

### nativeSpectralCoordinate

#### Get Signature

```ts
get nativeSpectralCoordinate(): string | undefined;
```

Defined in: stores/Frame/FrameStore.ts:970

##### Returns

`string` | `undefined`

***

### numChannels

#### Get Signature

```ts
get numChannels(): number;
```

Defined in: stores/Frame/FrameStore.ts:1003

##### Returns

`number`

***

### offsetCenterWCS

#### Get Signature

```ts
get offsetCenterWCS(): WCSPoint2D;
```

Defined in: stores/Frame/FrameStore.ts:2441

##### Returns

[`WCSPoint2D`](https://cartavis.org/carta-frontend/api/models/classes/WCSPoint2D.md)

***

### polarizationInfo

#### Get Signature

```ts
get polarizationInfo(): string[];
```

Defined in: stores/Frame/FrameStore.ts:1170

##### Returns

`string`\[]

***

### polarizations

#### Get Signature

```ts
get polarizations(): Polarizations[];
```

Defined in: stores/Frame/FrameStore.ts:1144

##### Returns

[`Polarizations`](https://cartavis.org/carta-frontend/api/enums/enumerations/Polarizations.md)\[]

***

### previewCursorValue

#### Get Signature

```ts
get previewCursorValue(): 
  | {
  channel: number;
  position: Point2D;
  value: number;
}
  | null;
```

Defined in: stores/Frame/FrameStore.ts:1225

##### Returns

\| \{
`channel`: `number`;
`position`: [`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md);
`value`: `number`;
}
\| `null`

***

### regionSet

#### Get Signature

```ts
get regionSet(): RegionSetStore;
```

Defined in: stores/Frame/FrameStore.ts:230

##### Returns

[`RegionSetStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionSetStore.md)

***

### renderConfigSiblings

#### Get Signature

```ts
get renderConfigSiblings(): FrameStore[];
```

Defined in: stores/Frame/FrameStore.ts:1038

##### Returns

`FrameStore`\[]

***

### renderedAxesNumbers

#### Get Signature

```ts
get renderedAxesNumbers(): [number, number];
```

Defined in: stores/Frame/FrameStore.ts:729

##### Returns

\[`number`, `number`]

***

### renderHeight

#### Get Signature

```ts
get renderHeight(): number;
```

Defined in: stores/Frame/FrameStore.ts:439

##### Returns

`number`

***

### renderWidth

#### Get Signature

```ts
get renderWidth(): number;
```

Defined in: stores/Frame/FrameStore.ts:435

##### Returns

`number`

***

### requiredFrameView

#### Get Signature

```ts
get requiredFrameView(): FrameView;
```

Defined in: stores/Frame/FrameStore.ts:294

##### Returns

[`FrameView`](https://cartavis.org/carta-frontend/api/models/interfaces/FrameView.md)

***

### requiredPolarization

#### Get Signature

```ts
get requiredPolarization(): number;
```

Defined in: stores/Frame/FrameStore.ts:1188

##### Returns

`number`

***

### requiredPolarizationIndex

#### Get Signature

```ts
get requiredPolarizationIndex(): number;
```

Defined in: stores/Frame/FrameStore.ts:1196

##### Returns

`number`

***

### requiredPolarizationInfo

#### Get Signature

```ts
get requiredPolarizationInfo(): string;
```

Defined in: stores/Frame/FrameStore.ts:1192

##### Returns

`string`

***

### requiredTiles

#### Get Signature

```ts
get requiredTiles(): [TileCoordinate[], Point2D];
```

Defined in: stores/Frame/FrameStore.ts:352

##### Returns

\[[`TileCoordinate`](https://cartavis.org/carta-frontend/api/models/classes/TileCoordinate.md)\[], [`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)]

***

### requiredUnit

#### Get Signature

```ts
get requiredUnit(): string | undefined;
```

Defined in: stores/Frame/FrameStore.ts:461

##### Returns

`string` | `undefined`

***

### spatialSiblings

#### Get Signature

```ts
get spatialSiblings(): FrameStore[];
```

Defined in: stores/Frame/FrameStore.ts:1027

##### Returns

`FrameStore`\[]

***

### spatialTransform

#### Get Signature

```ts
get spatialTransform(): Transform2D | null;
```

Defined in: stores/Frame/FrameStore.ts:389

##### Returns

[`Transform2D`](https://cartavis.org/carta-frontend/api/models/classes/Transform2D.md) | `null`

***

### spectral

#### Get Signature

```ts
get spectral(): number;
```

Defined in: stores/Frame/FrameStore.ts:751

##### Returns

`number`

***

### spectralAxis

#### Get Signature

```ts
get spectralAxis(): 
  | {
  specsys: string;
  type: SpectralTypeSet;
  valid: boolean;
  value: number;
}
  | undefined;
```

Defined in: stores/Frame/FrameStore.ts:882

##### Returns

\| \{
`specsys`: `string`;
`type`: [`SpectralTypeSet`](https://cartavis.org/carta-frontend/api/models/interfaces/SpectralTypeSet.md);
`valid`: `boolean`;
`value`: `number`;
}
\| `undefined`

***

### spectralCoordinate

#### Get Signature

```ts
get spectralCoordinate(): string;
```

Defined in: stores/Frame/FrameStore.ts:974

##### Returns

`string`

***

### spectralCoordinateSecondary

#### Get Signature

```ts
get spectralCoordinateSecondary(): string;
```

Defined in: stores/Frame/FrameStore.ts:978

##### Returns

`string`

***

### spectralInfo

#### Get Signature

```ts
get spectralInfo(): SpectralInfo;
```

Defined in: stores/Frame/FrameStore.ts:596

##### Returns

[`SpectralInfo`](https://cartavis.org/carta-frontend/api/models/interfaces/SpectralInfo.md)

***

### spectralLabel

#### Get Signature

```ts
get spectralLabel(): string | undefined;
```

Defined in: stores/Frame/FrameStore.ts:982

##### Returns

`string` | `undefined`

***

### spectralNumber

#### Get Signature

```ts
get spectralNumber(): number;
```

Defined in: stores/Frame/FrameStore.ts:709

##### Returns

`number`

***

### spectralSiblings

#### Get Signature

```ts
get spectralSiblings(): FrameStore[];
```

Defined in: stores/Frame/FrameStore.ts:1016

##### Returns

`FrameStore`\[]

***

### spectralUnitStr

#### Get Signature

```ts
get spectralUnitStr(): string;
```

Defined in: stores/Frame/FrameStore.ts:991

##### Returns

`string`

***

### stokesInfo

#### Get Signature

```ts
get stokesInfo(): string[];
```

Defined in: stores/Frame/FrameStore.ts:1137

##### Returns

`string`\[]

***

### stokesNumber

#### Get Signature

```ts
get stokesNumber(): number;
```

Defined in: stores/Frame/FrameStore.ts:714

##### Returns

`number`

***

### stokesOptions

#### Get Signature

```ts
get stokesOptions(): object[];
```

Defined in: stores/Frame/FrameStore.ts:1103

##### Returns

`object`\[]

***

### transformedWcsInfo

#### Get Signature

```ts
get transformedWcsInfo(): any;
```

Defined in: stores/Frame/FrameStore.ts:403

##### Returns

`any`

***

### unitFrameView

#### Get Signature

```ts
get unitFrameView(): FrameView;
```

Defined in: stores/Frame/FrameStore.ts:274

##### Returns

[`FrameView`](https://cartavis.org/carta-frontend/api/models/interfaces/FrameView.md)

***

### uvAxis

#### Get Signature

```ts
get uvAxis(): number | undefined;
```

Defined in: stores/Frame/FrameStore.ts:868

##### Returns

`number` | `undefined`

## Methods

### addFittingModelImage()

```ts
addFittingModelImage(frame): void;
```

Defined in: stores/Frame/FrameStore.ts:3412

#### Parameters

##### frame

`FrameStore`

#### Returns

`void`

***

### addFittingResidualImage()

```ts
addFittingResidualImage(frame): void;
```

Defined in: stores/Frame/FrameStore.ts:3418

#### Parameters

##### frame

`FrameStore`

#### Returns

`void`

***

### addMomentImage()

```ts
addMomentImage(frame): void;
```

Defined in: stores/Frame/FrameStore.ts:3342

#### Parameters

##### frame

`FrameStore`

#### Returns

`void`

***

### addPvImage()

```ts
addPvImage(frame): void;
```

Defined in: stores/Frame/FrameStore.ts:3369

#### Parameters

##### frame

`FrameStore`

#### Returns

`void`

***

### addSecondaryRasterScalingImage()

```ts
addSecondaryRasterScalingImage(frame): void;
```

Defined in: stores/Frame/FrameStore.ts:3332

#### Parameters

##### frame

`FrameStore`

#### Returns

`void`

***

### addSecondarySpatialImage()

```ts
addSecondarySpatialImage(frame): void;
```

Defined in: stores/Frame/FrameStore.ts:3221

#### Parameters

##### frame

`FrameStore`

#### Returns

`void`

***

### addSecondarySpectralImage()

```ts
addSecondarySpectralImage(frame): void;
```

Defined in: stores/Frame/FrameStore.ts:3298

#### Parameters

##### frame

`FrameStore`

#### Returns

`void`

***

### applyContours()

```ts
applyContours(): void;
```

Defined in: stores/Frame/FrameStore.ts:2996

#### Returns

`void`

***

### applyVectorOverlay()

```ts
applyVectorOverlay(): void;
```

Defined in: stores/Frame/FrameStore.ts:3039

#### Returns

`void`

***

### clearContours()

```ts
clearContours(shouldUpdateBackend?): void;
```

Defined in: stores/Frame/FrameStore.ts:3024

#### Parameters

##### shouldUpdateBackend?

`boolean` = `true`

#### Returns

`void`

***

### clearRasterScalingReference()

```ts
clearRasterScalingReference(): void;
```

Defined in: stores/Frame/FrameStore.ts:3325

#### Returns

`void`

***

### clearSpatialReference()

```ts
clearSpatialReference(): void;
```

Defined in: stores/Frame/FrameStore.ts:3176

#### Returns

`void`

***

### clearSpectralReference()

```ts
clearSpectralReference(): void;
```

Defined in: stores/Frame/FrameStore.ts:3286

#### Returns

`void`

***

### clearVectorOverlay()

```ts
clearVectorOverlay(shouldUpdateBackend?): void;
```

Defined in: stores/Frame/FrameStore.ts:3071

#### Parameters

##### shouldUpdateBackend?

`boolean` = `true`

#### Returns

`void`

***

### convertFreqMHzToSettingWCS()

```ts
convertFreqMHzToSettingWCS(value): number | undefined;
```

Defined in: stores/Frame/FrameStore.ts:2083

#### Parameters

##### value

`number`

#### Returns

`number` | `undefined`

***

### convertToNativeWCS()

```ts
convertToNativeWCS(value): number | undefined;
```

Defined in: stores/Frame/FrameStore.ts:2076

#### Parameters

##### value

`number`

#### Returns

`number` | `undefined`

***

### dispose()

```ts
dispose(): void;
```

Defined in: stores/Frame/FrameStore.ts:1562

#### Returns

`void`

***

### endMoving()

```ts
endMoving(): void;
```

Defined in: stores/Frame/FrameStore.ts:2992

#### Returns

`void`

***

### findChannelIndexByValue()

```ts
findChannelIndexByValue(x): number | undefined;
```

Defined in: stores/Frame/FrameStore.ts:2243

#### Parameters

##### x

`number` | `null` | `undefined`

#### Returns

`number` | `undefined`

***

### fitZoom()

```ts
fitZoom(): number;
```

Defined in: stores/Frame/FrameStore.ts:2950

#### Returns

`number`

***

### genRegionWcsProperties()

```ts
genRegionWcsProperties(
   regionType, 
   controlPoints, 
   rotation, 
   regionId?
): string;
```

Defined in: stores/Frame/FrameStore.ts:2294

#### Parameters

##### regionType

`RegionType`

##### controlPoints

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)\[]

##### rotation

`number`

##### regionId?

`number` = `-1`

#### Returns

`string`

***

### getCatalogControlMap()

```ts
getCatalogControlMap(frame): CatalogControlMap;
```

Defined in: stores/Frame/FrameStore.ts:2197

#### Parameters

##### frame

`FrameStore`

#### Returns

[`CatalogControlMap`](https://cartavis.org/carta-frontend/api/models/classes/CatalogControlMap.md)

***

### getControlMap()

```ts
getControlMap(frame): ControlMap;
```

Defined in: stores/Frame/FrameStore.ts:2172

#### Parameters

##### frame

`FrameStore`

#### Returns

[`ControlMap`](https://cartavis.org/carta-frontend/api/models/classes/ControlMap.md)

***

### getCursorInfo()

```ts
getCursorInfo(cursorPosImageSpace): object;
```

Defined in: stores/Frame/FrameStore.ts:2101

#### Parameters

##### cursorPosImageSpace

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

#### Returns

`object`

##### infoWCS

```ts
infoWCS: any = cursorPosFormatted;
```

##### isInsideImage

```ts
isInsideImage: boolean;
```

##### posImageSpace

```ts
posImageSpace: Point2D = cursorPosImageSpace;
```

##### posWCS

```ts
posWCS: any = cursorPosWCS;
```

##### precision

```ts
precision: object;
```

###### precision.x

```ts
x: number = precisionX;
```

###### precision.y

```ts
y: number = precisionY;
```

***

### getFreqWithChannel()

```ts
getFreqWithChannel(channel): object;
```

Defined in: stores/Frame/FrameStore.ts:658

#### Parameters

##### channel

`number`

#### Returns

`object`

##### freqString

```ts
freqString: string = "";
```

##### spectralString

```ts
spectralString: string = "";
```

##### velocityString

```ts
velocityString: string = "";
```

***

### getImagePosFromWCS()

```ts
getImagePosFromWCS(wcsList): Point2D[];
```

Defined in: stores/Frame/FrameStore.ts:2057

Converts positions from WCS coordinates to image coordinates.
Note: This function is used by carta-python and must not be removed.

#### Parameters

##### wcsList

[`WCSPoint2D`](https://cartavis.org/carta-frontend/api/models/classes/WCSPoint2D.md)\[]

An array of positions in WCS coordinates.

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)\[]

An array of corresponding positions in image coordinates.

***

### getImageXValueFromArcsec()

```ts
getImageXValueFromArcsec(arcsecValue): number;
```

Defined in: stores/Frame/FrameStore.ts:2229

#### Parameters

##### arcsecValue

`number`

#### Returns

`number`

***

### getImageYValueFromArcsec()

```ts
getImageYValueFromArcsec(arcsecValue): number;
```

Defined in: stores/Frame/FrameStore.ts:2236

#### Parameters

##### arcsecValue

`number`

#### Returns

`number`

***

### getRegion()

```ts
getRegion(regionId): RegionStore | undefined;
```

Defined in: stores/Frame/FrameStore.ts:2072

#### Parameters

##### regionId

`number`

#### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md) | `undefined`

***

### getRegionProperties()

```ts
getRegionProperties(regionId): string[];
```

Defined in: stores/Frame/FrameStore.ts:2264

#### Parameters

##### regionId

`number`

#### Returns

`string`\[]

***

### getRegionWcsProperties()

```ts
getRegionWcsProperties(region): string;
```

Defined in: stores/Frame/FrameStore.ts:2280

#### Parameters

##### region

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md)

#### Returns

`string`

***

### getWCSFromImagePos()

```ts
getWCSFromImagePos(posList): WCSPoint2D[];
```

Defined in: stores/Frame/FrameStore.ts:2068

Converts positions from image coordinates to WCS coordinates.
Note: This function is used by carta-python and must not be removed.

#### Parameters

##### posList

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)\[]

An array of positions in image coordinates.

#### Returns

[`WCSPoint2D`](https://cartavis.org/carta-frontend/api/models/classes/WCSPoint2D.md)\[]

An array of corresponding positions in WCS coordinates.

***

### getWcsSizeInArcsec()

```ts
getWcsSizeInArcsec(size): Point2D;
```

Defined in: stores/Frame/FrameStore.ts:2222

#### Parameters

##### size

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

***

### incrementChannels()

```ts
incrementChannels(
   deltaChannel, 
   deltaStokes, 
   shouldWrap?
): void;
```

Defined in: stores/Frame/FrameStore.ts:2770

#### Parameters

##### deltaChannel

`number`

##### deltaStokes

`number`

##### shouldWrap?

`boolean` = `true`

#### Returns

`void`

***

### removeCatalogControlMap()

```ts
removeCatalogControlMap(frame): void;
```

Defined in: stores/Frame/FrameStore.ts:2212

#### Parameters

##### frame

`FrameStore`

#### Returns

`void`

***

### removeControlMap()

```ts
removeControlMap(frame): void;
```

Defined in: stores/Frame/FrameStore.ts:2187

#### Parameters

##### frame

`FrameStore`

#### Returns

`void`

***

### removeMomentImage()

```ts
removeMomentImage(): void;
```

Defined in: stores/Frame/FrameStore.ts:3348

#### Returns

`void`

***

### removePvImage()

```ts
removePvImage(): void;
```

Defined in: stores/Frame/FrameStore.ts:3375

#### Returns

`void`

***

### removeSecondaryRasterScalingImage()

```ts
removeSecondaryRasterScalingImage(frame): void;
```

Defined in: stores/Frame/FrameStore.ts:3338

#### Parameters

##### frame

`FrameStore`

#### Returns

`void`

***

### removeSecondarySpatialImage()

```ts
removeSecondarySpatialImage(frame): void;
```

Defined in: stores/Frame/FrameStore.ts:3227

#### Parameters

##### frame

`FrameStore`

#### Returns

`void`

***

### removeSecondarySpectralImage()

```ts
removeSecondarySpectralImage(frame): void;
```

Defined in: stores/Frame/FrameStore.ts:3304

#### Parameters

##### frame

`FrameStore`

#### Returns

`void`

***

### resetFitting()

```ts
resetFitting(): void;
```

Defined in: stores/Frame/FrameStore.ts:3424

#### Returns

`void`

***

### resetMomentRequestState()

```ts
resetMomentRequestState(): void;
```

Defined in: stores/Frame/FrameStore.ts:3360

#### Returns

`void`

***

### resetPvRequestState()

```ts
resetPvRequestState(): void;
```

Defined in: stores/Frame/FrameStore.ts:3387

#### Returns

`void`

***

### setAnimationRange()

```ts
setAnimationRange(range): void;
```

Defined in: stores/Frame/FrameStore.ts:2984

#### Parameters

##### range

`NumberRange`

#### Returns

`void`

***

### setCenter()

```ts
setCenter(
   x, 
   y, 
   shouldEnableSpatialTransform?
): boolean;
```

Defined in: stores/Frame/FrameStore.ts:2843

Set the view center in the pixel coordinates.

#### Parameters

##### x

`number`

x-axis value in the pixel coordinates.

##### y

`number`

y-axis value in the pixel coordinates.

##### shouldEnableSpatialTransform?

`boolean` = `true`

#### Returns

`boolean`

- true if offset center is setted succesfully

***

### setCenterWcs()

```ts
setCenterWcs(wcsX, wcsY): boolean;
```

Defined in: stores/Frame/FrameStore.ts:2873

Set the view center in WCS coordinate.

#### Parameters

##### wcsX

`string` | `null`

x-axis value in the WCS coordinate

##### wcsY

`string` | `null`

y-axis value in the WCS coordinate

#### Returns

`boolean`

- false

***

### setChannel()

```ts
setChannel(channel, isRecursive?): void;
```

Defined in: stores/Frame/FrameStore.ts:2697

Sets the channel of the frame.

#### Parameters

##### channel

`number`

The channel index to set.

##### isRecursive?

`boolean` = `true`

#### Returns

`void`

***

### setChannels()

```ts
setChannels(
   channel, 
   stokes, 
   isRecursive
): void;
```

Defined in: stores/Frame/FrameStore.ts:2738

Sets the channel and the Stokes parameter of the frame.

#### Parameters

##### channel

`number`

The channel index to set.

##### stokes

`number`

The Stokes parameter to set. Standard polarization requires the polarization index (eg. "I": 0). Computed polarization requires the polarization value (eg. "Pangle": 17).

##### isRecursive

`boolean`

#### Returns

`void`

***

### setColorbarLabelCustomText()

```ts
setColorbarLabelCustomText(text): void;
```

Defined in: stores/Frame/FrameStore.ts:2164

#### Parameters

##### text

`string`

#### Returns

`void`

***

### setCursorPosition()

```ts
setCursorPosition(posImageSpace): void;
```

Defined in: stores/Frame/FrameStore.ts:2886

#### Parameters

##### posImageSpace

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

#### Returns

`void`

***

### setCursorValue()

```ts
setCursorValue(
   position, 
   channel, 
   value
): void;
```

Defined in: stores/Frame/FrameStore.ts:2909

#### Parameters

##### position

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

##### channel

`number`

##### value

`number`

#### Returns

`void`

***

### setFittingLog()

```ts
setFittingLog(log): void;
```

Defined in: stores/Frame/FrameStore.ts:3408

#### Parameters

##### log

`string`

#### Returns

`void`

***

### setFittingResult()

```ts
setFittingResult(results): void;
```

Defined in: stores/Frame/FrameStore.ts:3400

#### Parameters

##### results

`string`

#### Returns

`void`

***

### setFittingResultRegionParams()

```ts
setFittingResultRegionParams(params): void;
```

Defined in: stores/Frame/FrameStore.ts:3404

#### Parameters

##### params

`object`\[]

#### Returns

`void`

***

### setFrameInfo()

```ts
setFrameInfo(frameInfo): void;
```

Defined in: stores/Frame/FrameStore.ts:3496

#### Parameters

##### frameInfo

[`FrameInfo`](https://cartavis.org/carta-frontend/api/stores/interfaces/FrameInfo.md)

#### Returns

`void`

***

### setGeneratedPVRegionId()

```ts
setGeneratedPVRegionId(regionId): void;
```

Defined in: stores/Frame/FrameStore.ts:3392

#### Parameters

##### regionId

`number`

#### Returns

`void`

***

### setIntensityUnit()

```ts
setIntensityUnit(intensityUnitStr): void;
```

Defined in: stores/Frame/FrameStore.ts:3440

#### Parameters

##### intensityUnitStr

`string`

#### Returns

`void`

***

### setIsRequestingMoments()

```ts
setIsRequestingMoments(isRequestingMoments): void;
```

Defined in: stores/Frame/FrameStore.ts:3352

#### Parameters

##### isRequestingMoments

`boolean`

#### Returns

`void`

***

### setIsRequestingPV()

```ts
setIsRequestingPV(isRequestingPV): void;
```

Defined in: stores/Frame/FrameStore.ts:3379

#### Parameters

##### isRequestingPV

`boolean`

#### Returns

`void`

***

### setIsRequestPVCancelling()

```ts
setIsRequestPVCancelling(isRequestPVCancelling): void;
```

Defined in: stores/Frame/FrameStore.ts:3396

#### Parameters

##### isRequestPVCancelling

`boolean`

#### Returns

`void`

***

### setOffsetCenter()

```ts
setOffsetCenter(
   x, 
   y, 
   shouldEnableSpatialTransform?
): boolean;
```

Defined in: stores/Frame/FrameStore.ts:2459

Set the offset center and update the displayed coordinates.

#### Parameters

##### x

`number`

x-axis value in the pixel coordinates.

##### y

`number`

y-axis value in the pixel coordinates.

##### shouldEnableSpatialTransform?

`boolean` = `true`

#### Returns

`boolean`

- true if offset center is setted succesfully

***

### setOffsetCenterWcs()

```ts
setOffsetCenterWcs(wcsX, wcsY): boolean;
```

Defined in: stores/Frame/FrameStore.ts:2492

Set the offset center in WCS coordinates.

#### Parameters

##### wcsX

`string` | `null`

x-axis value in the WCS coordinates.

##### wcsY

`string` | `null`

y-axis value in the WCS coordinates.

#### Returns

`boolean`

- false

***

### setPreviewPVRasterData()

```ts
setPreviewPVRasterData(previewPVRasterData, shouldSkipUpdatePreviewData?): void;
```

Defined in: stores/Frame/FrameStore.ts:3432

#### Parameters

##### previewPVRasterData

`Float32Array`

##### shouldSkipUpdatePreviewData?

`boolean` = `false`

#### Returns

`void`

***

### setRasterScalingReference()

```ts
setRasterScalingReference(frame): void;
```

Defined in: stores/Frame/FrameStore.ts:3308

#### Parameters

##### frame

`FrameStore`

#### Returns

`void`

***

### setSkyRefIs()

```ts
setSkyRefIs(value): void;
```

Defined in: stores/Frame/FrameStore.ts:2380

Set the SkyRefIs mode (Origin or Pole) and re-create the offset frameset.

#### Parameters

##### value

[`SkyRefIs`](https://cartavis.org/carta-frontend/api/enums/enumerations/SkyRefIs.md)

#### Returns

`void`

***

### setSpatialReference()

```ts
setSpatialReference(frame): boolean;
```

Defined in: stores/Frame/FrameStore.ts:3088

#### Parameters

##### frame

`FrameStore`

#### Returns

`boolean`

***

### setSpectralCoordinate()

```ts
setSpectralCoordinate(coordStr, shouldAlignSpectralSiblings?): boolean;
```

Defined in: stores/Frame/FrameStore.ts:2601

#### Parameters

##### coordStr

`string`

##### shouldAlignSpectralSiblings?

`boolean` = `true`

#### Returns

`boolean`

***

### setSpectralCoordinateSecondary()

```ts
setSpectralCoordinateSecondary(coordStr, shouldAlignSpectralSiblings?): boolean;
```

Defined in: stores/Frame/FrameStore.ts:2616

#### Parameters

##### coordStr

`string`

##### shouldAlignSpectralSiblings?

`boolean` = `true`

#### Returns

`boolean`

***

### setSpectralCoordinateToRadioVelocity()

```ts
setSpectralCoordinateToRadioVelocity(): void;
```

Defined in: stores/Frame/FrameStore.ts:2594

#### Returns

`void`

***

### setSpectralReference()

```ts
setSpectralReference(frame): boolean;
```

Defined in: stores/Frame/FrameStore.ts:3232

#### Parameters

##### frame

`FrameStore`

#### Returns

`boolean`

***

### setSpectralSystem()

```ts
setSpectralSystem(spectralSystem, shouldAlignSpectralSiblings?): boolean;
```

Defined in: stores/Frame/FrameStore.ts:2630

#### Parameters

##### spectralSystem

[`SpectralSystem`](https://cartavis.org/carta-frontend/api/enums/enumerations/SpectralSystem.md)

##### shouldAlignSpectralSiblings?

`boolean` = `true`

#### Returns

`boolean`

***

### setStokes()

```ts
setStokes(polarization, isRecursive?): void;
```

Defined in: stores/Frame/FrameStore.ts:2707

Sets the Stokes parameter of the frame. Required for carta-python.
If the provided `polarization` value is not found in the frame, the function will return without making any changes.

#### Parameters

##### polarization

[`Polarizations`](https://cartavis.org/carta-frontend/api/enums/enumerations/Polarizations.md)

The polarization value.

##### isRecursive?

`boolean` = `false`

#### Returns

`void`

***

### setStokesByIndex()

```ts
setStokesByIndex(polarizationIndex, isRecursive?): void;
```

Defined in: stores/Frame/FrameStore.ts:2721

Sets the Stokes parameter of the frame by the index.
If the provided `polarizationIndex` is not a valid index or exceeds the range, the function will return without making any changes.

#### Parameters

##### polarizationIndex

`number`

The index of the polarization value.

##### isRecursive?

`boolean` = `false`

#### Returns

`void`

***

### setStokesFiles()

```ts
setStokesFiles(stokesFiles): void;
```

Defined in: stores/Frame/FrameStore.ts:3365

#### Parameters

##### stokesFiles

`StokesFile`\[]

#### Returns

`void`

***

### setTitleCustomText()

```ts
setTitleCustomText(text): void;
```

Defined in: stores/Frame/FrameStore.ts:2168

#### Parameters

##### text

`string`

#### Returns

`void`

***

### setZoom()

```ts
setZoom(zoom, isAbsolute?): void;
```

Defined in: stores/Frame/FrameStore.ts:2789

#### Parameters

##### zoom

`number`

##### isAbsolute?

`boolean` = `false`

#### Returns

`void`

***

### startMoving()

```ts
startMoving(): void;
```

Defined in: stores/Frame/FrameStore.ts:2988

#### Returns

`void`

***

### toggleOffsetCoord()

```ts
toggleOffsetCoord(): void;
```

Defined in: stores/Frame/FrameStore.ts:2371

Toggle of the offset coordinates. This function initially sets the current view center (instead of the image center) as the offset center.

#### Returns

`void`

***

### updateCursorRegion()

```ts
updateCursorRegion(pos): void;
```

Defined in: stores/Frame/FrameStore.ts:2913

#### Parameters

##### pos

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

#### Returns

`void`

***

### updateFromContourData()

```ts
updateFromContourData(contourImageData): void;
```

Defined in: stores/Frame/FrameStore.ts:2643

#### Parameters

##### contourImageData

`ContourImageData`

#### Returns

`void`

***

### updateFromVectorOverlayData()

```ts
updateFromVectorOverlayData(vectorOverlayData): void;
```

Defined in: stores/Frame/FrameStore.ts:2682

#### Parameters

##### vectorOverlayData

`IVectorOverlayTileData`

#### Returns

`void`

***

### updateOffsetCenter()

```ts
updateOffsetCenter(): void;
```

Defined in: stores/Frame/FrameStore.ts:2435

#### Returns

`void`

***

### updatePreviewData()

```ts
updatePreviewData(previewData): Generator<void, void, unknown>;
```

Defined in: stores/Frame/FrameStore.ts:3447

#### Parameters

##### previewData

`PvPreviewData`

#### Returns

`Generator`\<`void`, `void`, `unknown`>

***

### updateRequestingMomentsProgress()

```ts
updateRequestingMomentsProgress(progress): void;
```

Defined in: stores/Frame/FrameStore.ts:3356

#### Parameters

##### progress

`number`

#### Returns

`void`

***

### updateRequestingPvProgress()

```ts
updateRequestingPvProgress(progress): void;
```

Defined in: stores/Frame/FrameStore.ts:3383

#### Parameters

##### progress

`number`

#### Returns

`void`

***

### updateWcsSystem()

```ts
updateWcsSystem(
   formatStringX, 
   formatStyingY, 
   explicitSystem
): void;
```

Defined in: stores/Frame/FrameStore.ts:1586

#### Parameters

##### formatStringX

`string` | `undefined`

##### formatStyingY

`string` | `undefined`

##### explicitSystem

[`SystemType`](https://cartavis.org/carta-frontend/api/enums/enumerations/SystemType.md) | `undefined`

#### Returns

`void`

***

### zoomToPoint()

```ts
zoomToPoint(
   x, 
   y, 
   zoom, 
   isAbsolute?
): void;
```

Defined in: stores/Frame/FrameStore.ts:2936

#### Parameters

##### x

`number`

##### y

`number`

##### zoom

`number`

##### isAbsolute?

`boolean` = `false`

#### Returns

`void`

***

### zoomToSizeX()

```ts
zoomToSizeX(x): boolean;
```

Defined in: stores/Frame/FrameStore.ts:2801

#### Parameters

##### x

`number`

#### Returns

`boolean`

***

### zoomToSizeXWcs()

```ts
zoomToSizeXWcs(wcsX): boolean;
```

Defined in: stores/Frame/FrameStore.ts:2809

#### Parameters

##### wcsX

`string`

#### Returns

`boolean`

***

### zoomToSizeY()

```ts
zoomToSizeY(y): boolean;
```

Defined in: stores/Frame/FrameStore.ts:2818

#### Parameters

##### y

`number`

#### Returns

`boolean`

***

### zoomToSizeYWcs()

```ts
zoomToSizeYWcs(wcsY): boolean;
```

Defined in: stores/Frame/FrameStore.ts:2826

#### Parameters

##### wcsY

`string`

#### Returns

`boolean`
