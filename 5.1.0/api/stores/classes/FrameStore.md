> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: FrameStore

Defined in: stores/Frame/FrameStore.ts:118

## Constructors

### Constructor

```ts
new FrameStore(frameInfo, pvGeneratorWidget?): FrameStore;
```

Defined in: stores/Frame/FrameStore.ts:1248

#### Parameters

##### frameInfo

[`FrameInfo`](https://cartavis.org/carta-frontend/5.1.0/api/stores/interfaces/FrameInfo.md)

##### pvGeneratorWidget?

[`PvGeneratorWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/PvGeneratorWidgetStore.md)

#### Returns

`FrameStore`

## Properties

### animationChannelRange

```ts
animationChannelRange: NumberRange;
```

Defined in: stores/Frame/FrameStore.ts:195

***

### center

```ts
center: Point2D;
```

Defined in: stores/Frame/FrameStore.ts:182

View center in pixel coordinates

***

### channel

```ts
channel: number;
```

Defined in: stores/Frame/FrameStore.ts:192

***

### channelMapInnerOverlayStore

```ts
readonly channelMapInnerOverlayStore: ChannelMapInnerOverlayStore;
```

Defined in: stores/Frame/FrameStore.ts:152

***

### channelMapOuterOverlayStore

```ts
readonly channelMapOuterOverlayStore: ChannelMapOuterOverlayStore;
```

Defined in: stores/Frame/FrameStore.ts:151

***

### channelSecondaryValues

```ts
channelSecondaryValues: number[];
```

Defined in: stores/Frame/FrameStore.ts:178

***

### channelValues

```ts
channelValues: number[];
```

Defined in: stores/Frame/FrameStore.ts:177

***

### colorbarLabelCustomText

```ts
colorbarLabelCustomText: string;
```

Defined in: stores/Frame/FrameStore.ts:202

***

### colorbarStore

```ts
readonly colorbarStore: ColorbarStore;
```

Defined in: stores/Frame/FrameStore.ts:153

***

### contourConfig

```ts
readonly contourConfig: ContourConfigStore;
```

Defined in: stores/Frame/FrameStore.ts:163

***

### contourStores

```ts
contourStores: Map<number, ContourStore>;
```

Defined in: stores/Frame/FrameStore.ts:198

***

### currentCompressionQuality

```ts
currentCompressionQuality: number;
```

Defined in: stores/Frame/FrameStore.ts:197

***

### currentFrameView

```ts
currentFrameView: FrameView;
```

Defined in: stores/Frame/FrameStore.ts:196

***

### cursorInfo

```ts
cursorInfo: CursorInfo;
```

Defined in: stores/Frame/FrameStore.ts:187

***

### cursorMoving

```ts
cursorMoving: boolean;
```

Defined in: stores/Frame/FrameStore.ts:189

***

### cursorValue

```ts
cursorValue: object;
```

Defined in: stores/Frame/FrameStore.ts:188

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

### defaultWcsSystem

```ts
readonly defaultWcsSystem: SystemType;
```

Defined in: stores/Frame/FrameStore.ts:148

***

### fittingLog

```ts
fittingLog: string;
```

Defined in: stores/Frame/FrameStore.ts:216

***

### fittingModelImage

```ts
fittingModelImage: FrameStore;
```

Defined in: stores/Frame/FrameStore.ts:217

***

### fittingResidualImage

```ts
fittingResidualImage: FrameStore;
```

Defined in: stores/Frame/FrameStore.ts:218

***

### fittingResult

```ts
fittingResult: string;
```

Defined in: stores/Frame/FrameStore.ts:214

***

### fittingResultRegionParams

```ts
fittingResultRegionParams: object[];
```

Defined in: stores/Frame/FrameStore.ts:215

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

Defined in: stores/Frame/FrameStore.ts:149

***

### generatedPVRegionId

```ts
generatedPVRegionId: number;
```

Defined in: stores/Frame/FrameStore.ts:213

***

### intensityUnit

```ts
intensityUnit: string;
```

Defined in: stores/Frame/FrameStore.ts:229

***

### isOffsetCoord

```ts
isOffsetCoord: boolean;
```

Defined in: stores/Frame/FrameStore.ts:231

***

### isRequestingMoments

```ts
isRequestingMoments: boolean;
```

Defined in: stores/Frame/FrameStore.ts:220

***

### isRequestingPV

```ts
isRequestingPV: boolean;
```

Defined in: stores/Frame/FrameStore.ts:222

***

### isRequestPVCancelling

```ts
isRequestPVCancelling: boolean;
```

Defined in: stores/Frame/FrameStore.ts:224

***

### momentImages

```ts
momentImages: FrameStore[];
```

Defined in: stores/Frame/FrameStore.ts:211

***

### moving

```ts
moving: boolean;
```

Defined in: stores/Frame/FrameStore.ts:199

***

### offsetCenter

```ts
offsetCenter: Point2D;
```

Defined in: stores/Frame/FrameStore.ts:186

View center for the relative coordinate in pixel coordinates

***

### overlayBeamSettings

```ts
overlayBeamSettings: OverlayBeamStore;
```

Defined in: stores/Frame/FrameStore.ts:204

***

### overlayStore

```ts
readonly overlayStore: OverlayStore;
```

Defined in: stores/Frame/FrameStore.ts:150

***

### pixelUnitSizeArcsec

```ts
readonly pixelUnitSizeArcsec: Point2D;
```

Defined in: stores/Frame/FrameStore.ts:130

***

### pointShapeCache

```ts
pointShapeCache: PointAnnotationShape;
```

Defined in: stores/Frame/FrameStore.ts:167

***

### previewPVRasterData

```ts
previewPVRasterData: Float32Array;
```

Defined in: stores/Frame/FrameStore.ts:228

***

### pvImages

```ts
pvImages: FrameStore[];
```

Defined in: stores/Frame/FrameStore.ts:212

***

### rasterScalingReference

```ts
rasterScalingReference: FrameStore;
```

Defined in: stores/Frame/FrameStore.ts:207

***

### renderConfig

```ts
readonly renderConfig: RenderConfigStore;
```

Defined in: stores/Frame/FrameStore.ts:162

***

### requestingMomentsProgress

```ts
requestingMomentsProgress: number;
```

Defined in: stores/Frame/FrameStore.ts:221

***

### requestingPVProgress

```ts
requestingPVProgress: number;
```

Defined in: stores/Frame/FrameStore.ts:223

***

### requiredChannel

```ts
requiredChannel: number;
```

Defined in: stores/Frame/FrameStore.ts:194

***

### requiredFrameViewForRegionRender

```ts
requiredFrameViewForRegionRender: FrameView;
```

Defined in: stores/Frame/FrameStore.ts:141

***

### requiredStokes

```ts
requiredStokes: number;
```

Defined in: stores/Frame/FrameStore.ts:193

***

### restFreqStore

```ts
restFreqStore: RestFreqStore;
```

Defined in: stores/Frame/FrameStore.ts:160

***

### secondaryRasterScalingImages

```ts
secondaryRasterScalingImages: FrameStore[];
```

Defined in: stores/Frame/FrameStore.ts:210

***

### secondarySpatialImages

```ts
secondarySpatialImages: FrameStore[];
```

Defined in: stores/Frame/FrameStore.ts:208

***

### secondarySpectralImages

```ts
secondarySpectralImages: FrameStore[];
```

Defined in: stores/Frame/FrameStore.ts:209

***

### spatialReference

```ts
spatialReference: FrameStore;
```

Defined in: stores/Frame/FrameStore.ts:205

***

### spatialTransformAST

```ts
spatialTransformAST: Mapping;
```

Defined in: stores/Frame/FrameStore.ts:157

***

### spectralCoordsSupported

```ts
spectralCoordsSupported: Map<string, {
  type: SpectralType;
  unit: SpectralUnit;
}>;
```

Defined in: stores/Frame/FrameStore.ts:155

***

### spectralReference

```ts
spectralReference: FrameStore;
```

Defined in: stores/Frame/FrameStore.ts:206

***

### spectralSystem

```ts
spectralSystem: SpectralSystem;
```

Defined in: stores/Frame/FrameStore.ts:176

***

### spectralSystemsSupported

```ts
spectralSystemsSupported: SpectralSystem[];
```

Defined in: stores/Frame/FrameStore.ts:156

***

### spectralType

```ts
spectralType: SpectralType;
```

Defined in: stores/Frame/FrameStore.ts:172

***

### spectralTypeSecondary

```ts
spectralTypeSecondary: SpectralType;
```

Defined in: stores/Frame/FrameStore.ts:174

***

### spectralUnit

```ts
spectralUnit: SpectralUnit;
```

Defined in: stores/Frame/FrameStore.ts:173

***

### spectralUnitSecondary

```ts
spectralUnitSecondary: SpectralUnit;
```

Defined in: stores/Frame/FrameStore.ts:175

***

### stokes

```ts
stokes: number;
```

Defined in: stores/Frame/FrameStore.ts:191

***

### stokesFiles

```ts
stokesFiles: StokesFile[];
```

Defined in: stores/Frame/FrameStore.ts:226

***

### titleCustomText

```ts
titleCustomText: string;
```

Defined in: stores/Frame/FrameStore.ts:203

***

### updatePreviewDataGenerator

```ts
updatePreviewDataGenerator: Generator;
```

Defined in: stores/Frame/FrameStore.ts:3260

***

### validWcs

```ts
readonly validWcs: boolean;
```

Defined in: stores/Frame/FrameStore.ts:147

***

### vectorOverlayConfig

```ts
readonly vectorOverlayConfig: VectorOverlayConfigStore;
```

Defined in: stores/Frame/FrameStore.ts:164

***

### vectorOverlayStore

```ts
readonly vectorOverlayStore: VectorOverlayStore;
```

Defined in: stores/Frame/FrameStore.ts:165

***

### wcsInfo

```ts
wcsInfo: FrameSet;
```

Defined in: stores/Frame/FrameStore.ts:143

***

### wcsInfo3D

```ts
readonly wcsInfo3D: FrameSet;
```

Defined in: stores/Frame/FrameStore.ts:146

***

### wcsInfoForTransformation

```ts
readonly wcsInfoForTransformation: FrameSet;
```

Defined in: stores/Frame/FrameStore.ts:144

***

### wcsInfoShifted

```ts
wcsInfoShifted: FrameSet;
```

Defined in: stores/Frame/FrameStore.ts:145

***

### zooming

```ts
zooming: boolean;
```

Defined in: stores/Frame/FrameStore.ts:200

***

### zoomLevel

```ts
zoomLevel: number;
```

Defined in: stores/Frame/FrameStore.ts:190

## Accessors

### aspectRatio

#### Get Signature

```ts
get aspectRatio(): number;
```

Defined in: stores/Frame/FrameStore.ts:269

##### Returns

`number`

***

### beamAllChannels

#### Get Signature

```ts
get beamAllChannels(): IBeam[];
```

Defined in: stores/Frame/FrameStore.ts:506

##### Returns

`IBeam`\[]

***

### beamProperties

#### Get Signature

```ts
get beamProperties(): object;
```

Defined in: stores/Frame/FrameStore.ts:480

##### Returns

`object`

###### angle

```ts
angle: number;
```

###### majorAxis

```ts
majorAxis: number;
```

###### minorAxis

```ts
minorAxis: number;
```

###### overlayBeamSettings

```ts
overlayBeamSettings: OverlayBeamStore;
```

###### x

```ts
x: number;
```

###### y

```ts
y: number;
```

***

### centerMovement

#### Get Signature

```ts
get centerMovement(): Point2D;
```

Defined in: stores/Frame/FrameStore.ts:245

##### Returns

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

***

### centerWCS

#### Get Signature

```ts
get centerWCS(): WCSPoint2D;
```

Defined in: stores/Frame/FrameStore.ts:1211

##### Returns

[`WCSPoint2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/WCSPoint2D.md)

***

### channelInfo

#### Get Signature

```ts
get channelInfo(): ChannelInfo;
```

Defined in: stores/Frame/FrameStore.ts:536

##### Returns

[`ChannelInfo`](https://cartavis.org/carta-frontend/5.1.0/api/models/interfaces/ChannelInfo.md)

***

### channelType

#### Get Signature

```ts
get channelType(): string;
```

Defined in: stores/Frame/FrameStore.ts:775

##### Returns

`string`

***

### channelValueBounds

#### Get Signature

```ts
get channelValueBounds(): FloatBounds;
```

Defined in: stores/Frame/FrameStore.ts:1010

##### Returns

`FloatBounds`

***

### contourProgress

#### Get Signature

```ts
get contourProgress(): number;
```

Defined in: stores/Frame/FrameStore.ts:1085

##### Returns

`number`

***

### coordinateOptions

#### Get Signature

```ts
get coordinateOptions(): object[];
```

Defined in: stores/Frame/FrameStore.ts:1179

##### Returns

`object`\[]

***

### coordinateOptionsZ

#### Get Signature

```ts
get coordinateOptionsZ(): object[];
```

Defined in: stores/Frame/FrameStore.ts:1185

##### Returns

`object`\[]

***

### depthAxisInfo

#### Get Signature

```ts
get depthAxisInfo(): string;
```

Defined in: stores/Frame/FrameStore.ts:828

##### Returns

`string`

***

### depthNumber

#### Get Signature

```ts
get depthNumber(): number;
```

Defined in: stores/Frame/FrameStore.ts:723

##### Returns

`number`

***

### dimension

#### Get Signature

```ts
get dimension(): string;
```

Defined in: stores/Frame/FrameStore.ts:728

##### Returns

`string`

***

### dirX

#### Get Signature

```ts
get dirX(): number;
```

Defined in: stores/Frame/FrameStore.ts:745

##### Returns

`number`

***

### dirXLabel

#### Get Signature

```ts
get dirXLabel(): string;
```

Defined in: stores/Frame/FrameStore.ts:795

##### Returns

`string`

***

### dirXNumber

#### Get Signature

```ts
get dirXNumber(): number;
```

Defined in: stores/Frame/FrameStore.ts:703

##### Returns

`number`

***

### dirY

#### Get Signature

```ts
get dirY(): number;
```

Defined in: stores/Frame/FrameStore.ts:750

##### Returns

`number`

***

### dirYLabel

#### Get Signature

```ts
get dirYLabel(): string;
```

Defined in: stores/Frame/FrameStore.ts:799

##### Returns

`string`

***

### dirYNumber

#### Get Signature

```ts
get dirYNumber(): number;
```

Defined in: stores/Frame/FrameStore.ts:708

##### Returns

`number`

***

### dynamicLayout

#### Get Signature

```ts
get dynamicLayout(): object;
```

Defined in: stores/Frame/FrameStore.ts:1238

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

Defined in: stores/Frame/FrameStore.ts:233

##### Returns

`string`

***

### fovSize

#### Get Signature

```ts
get fovSize(): Point2D;
```

Defined in: stores/Frame/FrameStore.ts:384

##### Returns

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

***

### fovSizeWCS

#### Get Signature

```ts
get fovSizeWCS(): WCSPoint2D;
```

Defined in: stores/Frame/FrameStore.ts:388

##### Returns

[`WCSPoint2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/WCSPoint2D.md)

***

### hasLinearStokes

#### Get Signature

```ts
get hasLinearStokes(): boolean;
```

Defined in: stores/Frame/FrameStore.ts:1133

##### Returns

`boolean`

***

### hasSquarePixels

#### Get Signature

```ts
get hasSquarePixels(): boolean;
```

Defined in: stores/Frame/FrameStore.ts:277

##### Returns

`boolean`

***

### hasStokes

#### Get Signature

```ts
get hasStokes(): boolean;
```

Defined in: stores/Frame/FrameStore.ts:1002

##### Returns

`boolean`

***

### hasVisibleBeam

#### Get Signature

```ts
get hasVisibleBeam(): boolean;
```

Defined in: stores/Frame/FrameStore.ts:532

##### Returns

`boolean`

***

### headerRestFreq

#### Get Signature

```ts
get headerRestFreq(): number;
```

Defined in: stores/Frame/FrameStore.ts:1207

##### Returns

`number`

***

### headerUnit

#### Get Signature

```ts
get headerUnit(): string;
```

Defined in: stores/Frame/FrameStore.ts:453

##### Returns

`string`

***

### id

#### Get Signature

```ts
get id(): number;
```

Defined in: stores/Frame/FrameStore.ts:241

The unique identifier of the frame.

##### Returns

`number`

***

### intensityConfig

#### Get Signature

```ts
get intensityConfig(): IntensityConfig;
```

Defined in: stores/Frame/FrameStore.ts:639

##### Returns

[`IntensityConfig`](https://cartavis.org/carta-frontend/5.1.0/api/models/index.md#intensityconfig)

***

### isCoordChannel

#### Get Signature

```ts
get isCoordChannel(): boolean;
```

Defined in: stores/Frame/FrameStore.ts:962

##### Returns

`boolean`

***

### isCoordChannelSecondary

#### Get Signature

```ts
get isCoordChannelSecondary(): boolean;
```

Defined in: stores/Frame/FrameStore.ts:966

##### Returns

`boolean`

***

### isCoordVelocity

#### Get Signature

```ts
get isCoordVelocity(): boolean;
```

Defined in: stores/Frame/FrameStore.ts:970

##### Returns

`boolean`

***

### isCursorValueCurrent

#### Get Signature

```ts
get isCursorValueCurrent(): boolean;
```

Defined in: stores/Frame/FrameStore.ts:1052

##### Returns

`boolean`

***

### isPreview

#### Get Signature

```ts
get isPreview(): boolean;
```

Defined in: stores/Frame/FrameStore.ts:1224

##### Returns

`boolean`

***

### isPVImage

#### Get Signature

```ts
get isPVImage(): boolean;
```

Defined in: stores/Frame/FrameStore.ts:627

##### Returns

`boolean`

***

### isRenderable

#### Get Signature

```ts
get isRenderable(): boolean;
```

Defined in: stores/Frame/FrameStore.ts:449

##### Returns

`boolean`

***

### isRestFreqEditable

#### Get Signature

```ts
get isRestFreqEditable(): boolean;
```

Defined in: stores/Frame/FrameStore.ts:955

##### Returns

`boolean`

***

### isSecondarySpectralPropsEqual

#### Get Signature

```ts
get isSecondarySpectralPropsEqual(): boolean;
```

Defined in: stores/Frame/FrameStore.ts:944

##### Returns

`boolean`

***

### isSpectralChannel

#### Get Signature

```ts
get isSpectralChannel(): boolean;
```

Defined in: stores/Frame/FrameStore.ts:771

##### Returns

`boolean`

***

### isSpectralCoordinateConvertible

#### Get Signature

```ts
get isSpectralCoordinateConvertible(): boolean;
```

Defined in: stores/Frame/FrameStore.ts:919

##### Returns

`boolean`

***

### isSpectralPropsEqual

#### Get Signature

```ts
get isSpectralPropsEqual(): boolean;
```

Defined in: stores/Frame/FrameStore.ts:933

##### Returns

`boolean`

***

### isSpectralSystemConvertible

#### Get Signature

```ts
get isSpectralSystemConvertible(): boolean;
```

Defined in: stores/Frame/FrameStore.ts:926

##### Returns

`boolean`

***

### isSwappedZ

#### Get Signature

```ts
get isSwappedZ(): boolean;
```

Defined in: stores/Frame/FrameStore.ts:767

##### Returns

`boolean`

***

### isUVImage

#### Get Signature

```ts
get isUVImage(): boolean;
```

Defined in: stores/Frame/FrameStore.ts:868

##### Returns

`boolean`

***

### isXY

#### Get Signature

```ts
get isXY(): boolean;
```

Defined in: stores/Frame/FrameStore.ts:759

##### Returns

`boolean`

***

### isYX

#### Get Signature

```ts
get isYX(): boolean;
```

Defined in: stores/Frame/FrameStore.ts:763

##### Returns

`boolean`

***

### maxMip

#### Get Signature

```ts
get maxMip(): number;
```

Defined in: stores/Frame/FrameStore.ts:261

##### Returns

`number`

***

### nativeSpectralCoordinate

#### Get Signature

```ts
get nativeSpectralCoordinate(): string;
```

Defined in: stores/Frame/FrameStore.ts:974

##### Returns

`string`

***

### numChannels

#### Get Signature

```ts
get numChannels(): number;
```

Defined in: stores/Frame/FrameStore.ts:1006

##### Returns

`number`

***

### offsetCenterWCS

#### Get Signature

```ts
get offsetCenterWCS(): WCSPoint2D;
```

Defined in: stores/Frame/FrameStore.ts:2311

##### Returns

[`WCSPoint2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/WCSPoint2D.md)

***

### polarizationInfo

#### Get Signature

```ts
get polarizationInfo(): string[];
```

Defined in: stores/Frame/FrameStore.ts:1173

##### Returns

`string`\[]

***

### polarizations

#### Get Signature

```ts
get polarizations(): POLARIZATIONS[];
```

Defined in: stores/Frame/FrameStore.ts:1147

##### Returns

[`POLARIZATIONS`](https://cartavis.org/carta-frontend/5.1.0/api/models/enumerations/POLARIZATIONS.md)\[]

***

### previewCursorValue

#### Get Signature

```ts
get previewCursorValue(): object;
```

Defined in: stores/Frame/FrameStore.ts:1228

##### Returns

`object`

###### channel

```ts
channel: number;
```

###### position

```ts
position: Point2D;
```

###### value

```ts
value: number;
```

***

### regionSet

#### Get Signature

```ts
get regionSet(): RegionSetStore;
```

Defined in: stores/Frame/FrameStore.ts:249

##### Returns

[`RegionSetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionSetStore.md)

***

### renderConfigSiblings

#### Get Signature

```ts
get renderConfigSiblings(): FrameStore[];
```

Defined in: stores/Frame/FrameStore.ts:1041

##### Returns

`FrameStore`\[]

***

### renderedAxesNumbers

#### Get Signature

```ts
get renderedAxesNumbers(): [number, number];
```

Defined in: stores/Frame/FrameStore.ts:733

##### Returns

\[`number`, `number`]

***

### renderHeight

#### Get Signature

```ts
get renderHeight(): number;
```

Defined in: stores/Frame/FrameStore.ts:445

##### Returns

`number`

***

### renderWidth

#### Get Signature

```ts
get renderWidth(): number;
```

Defined in: stores/Frame/FrameStore.ts:441

##### Returns

`number`

***

### requiredFrameView

#### Get Signature

```ts
get requiredFrameView(): FrameView;
```

Defined in: stores/Frame/FrameStore.ts:305

##### Returns

[`FrameView`](https://cartavis.org/carta-frontend/5.1.0/api/models/interfaces/FrameView.md)

***

### requiredPolarization

#### Get Signature

```ts
get requiredPolarization(): number;
```

Defined in: stores/Frame/FrameStore.ts:1191

##### Returns

`number`

***

### requiredPolarizationIndex

#### Get Signature

```ts
get requiredPolarizationIndex(): number;
```

Defined in: stores/Frame/FrameStore.ts:1199

##### Returns

`number`

***

### requiredPolarizationInfo

#### Get Signature

```ts
get requiredPolarizationInfo(): string;
```

Defined in: stores/Frame/FrameStore.ts:1195

##### Returns

`string`

***

### requiredTiles

#### Get Signature

```ts
get requiredTiles(): [TileCoordinate[], Point2D];
```

Defined in: stores/Frame/FrameStore.ts:363

##### Returns

\[[`TileCoordinate`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/TileCoordinate.md)\[], [`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)]

***

### requiredUnit

#### Get Signature

```ts
get requiredUnit(): string;
```

Defined in: stores/Frame/FrameStore.ts:467

##### Returns

`string`

***

### sharedRegions

#### Get Signature

```ts
get sharedRegions(): boolean;
```

Defined in: stores/Frame/FrameStore.ts:257

##### Returns

`boolean`

***

### spatialSiblings

#### Get Signature

```ts
get spatialSiblings(): FrameStore[];
```

Defined in: stores/Frame/FrameStore.ts:1030

##### Returns

`FrameStore`\[]

***

### spatialTransform

#### Get Signature

```ts
get spatialTransform(): Transform2D;
```

Defined in: stores/Frame/FrameStore.ts:396

##### Returns

[`Transform2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Transform2D.md)

***

### spectral

#### Get Signature

```ts
get spectral(): number;
```

Defined in: stores/Frame/FrameStore.ts:755

##### Returns

`number`

***

### spectralAxis

#### Get Signature

```ts
get spectralAxis(): object;
```

Defined in: stores/Frame/FrameStore.ts:886

##### Returns

`object`

###### specsys

```ts
specsys: string;
```

###### type

```ts
type: SpectralTypeSet;
```

###### valid

```ts
valid: boolean;
```

###### value

```ts
value: number;
```

***

### spectralCoordinate

#### Get Signature

```ts
get spectralCoordinate(): string;
```

Defined in: stores/Frame/FrameStore.ts:978

##### Returns

`string`

***

### spectralCoordinateSecondary

#### Get Signature

```ts
get spectralCoordinateSecondary(): string;
```

Defined in: stores/Frame/FrameStore.ts:982

##### Returns

`string`

***

### spectralInfo

#### Get Signature

```ts
get spectralInfo(): SpectralInfo;
```

Defined in: stores/Frame/FrameStore.ts:600

##### Returns

[`SpectralInfo`](https://cartavis.org/carta-frontend/5.1.0/api/models/interfaces/SpectralInfo.md)

***

### spectralLabel

#### Get Signature

```ts
get spectralLabel(): string;
```

Defined in: stores/Frame/FrameStore.ts:986

##### Returns

`string`

***

### spectralNumber

#### Get Signature

```ts
get spectralNumber(): number;
```

Defined in: stores/Frame/FrameStore.ts:713

##### Returns

`number`

***

### spectralSiblings

#### Get Signature

```ts
get spectralSiblings(): FrameStore[];
```

Defined in: stores/Frame/FrameStore.ts:1019

##### Returns

`FrameStore`\[]

***

### spectralUnitStr

#### Get Signature

```ts
get spectralUnitStr(): string;
```

Defined in: stores/Frame/FrameStore.ts:995

##### Returns

`string`

***

### stokesInfo

#### Get Signature

```ts
get stokesInfo(): string[];
```

Defined in: stores/Frame/FrameStore.ts:1140

##### Returns

`string`\[]

***

### stokesNumber

#### Get Signature

```ts
get stokesNumber(): number;
```

Defined in: stores/Frame/FrameStore.ts:718

##### Returns

`number`

***

### stokesOptions

#### Get Signature

```ts
get stokesOptions(): object[];
```

Defined in: stores/Frame/FrameStore.ts:1106

##### Returns

`object`\[]

***

### transformedWcsInfo

#### Get Signature

```ts
get transformedWcsInfo(): any;
```

Defined in: stores/Frame/FrameStore.ts:410

##### Returns

`any`

***

### unitFrameView

#### Get Signature

```ts
get unitFrameView(): FrameView;
```

Defined in: stores/Frame/FrameStore.ts:285

##### Returns

[`FrameView`](https://cartavis.org/carta-frontend/5.1.0/api/models/interfaces/FrameView.md)

***

### uvAxis

#### Get Signature

```ts
get uvAxis(): number;
```

Defined in: stores/Frame/FrameStore.ts:872

##### Returns

`number`

## Methods

### addFittingModelImage()

```ts
addFittingModelImage(frame): void;
```

Defined in: stores/Frame/FrameStore.ts:3228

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

Defined in: stores/Frame/FrameStore.ts:3234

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

Defined in: stores/Frame/FrameStore.ts:3158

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

Defined in: stores/Frame/FrameStore.ts:3185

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

Defined in: stores/Frame/FrameStore.ts:3148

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

Defined in: stores/Frame/FrameStore.ts:3046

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

Defined in: stores/Frame/FrameStore.ts:3119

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

Defined in: stores/Frame/FrameStore.ts:2829

#### Returns

`void`

***

### applyVectorOverlay()

```ts
applyVectorOverlay(): void;
```

Defined in: stores/Frame/FrameStore.ts:2872

#### Returns

`void`

***

### clearContours()

```ts
clearContours(updateBackend?): void;
```

Defined in: stores/Frame/FrameStore.ts:2857

#### Parameters

##### updateBackend?

`boolean` = `true`

#### Returns

`void`

***

### clearRasterScalingReference()

```ts
clearRasterScalingReference(): void;
```

Defined in: stores/Frame/FrameStore.ts:3141

#### Returns

`void`

***

### clearSpatialReference()

```ts
clearSpatialReference(): void;
```

Defined in: stores/Frame/FrameStore.ts:3001

#### Returns

`void`

***

### clearSpectralReference()

```ts
clearSpectralReference(): void;
```

Defined in: stores/Frame/FrameStore.ts:3107

#### Returns

`void`

***

### clearVectorOverlay()

```ts
clearVectorOverlay(updateBackend?): void;
```

Defined in: stores/Frame/FrameStore.ts:2904

#### Parameters

##### updateBackend?

`boolean` = `true`

#### Returns

`void`

***

### convertFreqMHzToSettingWCS()

```ts
convertFreqMHzToSettingWCS(value): number;
```

Defined in: stores/Frame/FrameStore.ts:1999

#### Parameters

##### value

`number`

#### Returns

`number`

***

### convertToNativeWCS()

```ts
convertToNativeWCS(value): number;
```

Defined in: stores/Frame/FrameStore.ts:1992

#### Parameters

##### value

`number`

#### Returns

`number`

***

### endMoving()

```ts
endMoving(): void;
```

Defined in: stores/Frame/FrameStore.ts:2825

#### Returns

`void`

***

### findChannelIndexByValue()

```ts
findChannelIndexByValue(x): number;
```

Defined in: stores/Frame/FrameStore.ts:2158

#### Parameters

##### x

`number`

#### Returns

`number`

***

### fitZoom()

```ts
fitZoom(): number;
```

Defined in: stores/Frame/FrameStore.ts:2785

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

Defined in: stores/Frame/FrameStore.ts:2195

#### Parameters

##### regionType

`RegionType`

##### controlPoints

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)\[]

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

Defined in: stores/Frame/FrameStore.ts:2112

#### Parameters

##### frame

`FrameStore`

#### Returns

[`CatalogControlMap`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/CatalogControlMap.md)

***

### getControlMap()

```ts
getControlMap(frame): ControlMap;
```

Defined in: stores/Frame/FrameStore.ts:2087

#### Parameters

##### frame

`FrameStore`

#### Returns

[`ControlMap`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/ControlMap.md)

***

### getCursorInfo()

```ts
getCursorInfo(cursorPosImageSpace): object;
```

Defined in: stores/Frame/FrameStore.ts:2017

#### Parameters

##### cursorPosImageSpace

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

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

Defined in: stores/Frame/FrameStore.ts:662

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

Defined in: stores/Frame/FrameStore.ts:1974

Converts positions from WCS coordinates to image coordinates.

#### Parameters

##### wcsList

[`WCSPoint2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/WCSPoint2D.md)\[]

An array of positions in WCS coordinates.

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)\[]

An array of corresponding positions in image coordinates.

***

### getImageXValueFromArcsec()

```ts
getImageXValueFromArcsec(arcsecValue): number;
```

Defined in: stores/Frame/FrameStore.ts:2144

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

Defined in: stores/Frame/FrameStore.ts:2151

#### Parameters

##### arcsecValue

`number`

#### Returns

`number`

***

### getRegion()

```ts
getRegion(regionId): RegionStore;
```

Defined in: stores/Frame/FrameStore.ts:1988

#### Parameters

##### regionId

`number`

#### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md)

***

### getRegionProperties()

```ts
getRegionProperties(regionId): string[];
```

Defined in: stores/Frame/FrameStore.ts:2179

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

Defined in: stores/Frame/FrameStore.ts:2191

#### Parameters

##### region

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md)

#### Returns

`string`

***

### getWCSFromImagePos()

```ts
getWCSFromImagePos(posList): WCSPoint2D[];
```

Defined in: stores/Frame/FrameStore.ts:1984

Converts positions from image coordinates to WCS coordinates.

#### Parameters

##### posList

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)\[]

An array of positions in image coordinates.

#### Returns

[`WCSPoint2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/WCSPoint2D.md)\[]

An array of corresponding positions in WCS coordinates.

***

### getWcsSizeInArcsec()

```ts
getWcsSizeInArcsec(size): Point2D;
```

Defined in: stores/Frame/FrameStore.ts:2137

#### Parameters

##### size

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

***

### incrementChannels()

```ts
incrementChannels(
   deltaChannel, 
   deltaStokes, 
   wrap?
): void;
```

Defined in: stores/Frame/FrameStore.ts:2626

#### Parameters

##### deltaChannel

`number`

##### deltaStokes

`number`

##### wrap?

`boolean` = `true`

#### Returns

`void`

***

### removeCatalogControlMap()

```ts
removeCatalogControlMap(frame): void;
```

Defined in: stores/Frame/FrameStore.ts:2127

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

Defined in: stores/Frame/FrameStore.ts:2102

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

Defined in: stores/Frame/FrameStore.ts:3164

#### Returns

`void`

***

### removePvImage()

```ts
removePvImage(): void;
```

Defined in: stores/Frame/FrameStore.ts:3191

#### Returns

`void`

***

### removeSecondaryRasterScalingImage()

```ts
removeSecondaryRasterScalingImage(frame): void;
```

Defined in: stores/Frame/FrameStore.ts:3154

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

Defined in: stores/Frame/FrameStore.ts:3052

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

Defined in: stores/Frame/FrameStore.ts:3125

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

Defined in: stores/Frame/FrameStore.ts:3240

#### Returns

`void`

***

### resetMomentRequestState()

```ts
resetMomentRequestState(): void;
```

Defined in: stores/Frame/FrameStore.ts:3176

#### Returns

`void`

***

### resetPvRequestState()

```ts
resetPvRequestState(): void;
```

Defined in: stores/Frame/FrameStore.ts:3203

#### Returns

`void`

***

### setAnimationRange()

```ts
setAnimationRange(range): void;
```

Defined in: stores/Frame/FrameStore.ts:2817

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
   enableSpatialTransform?
): boolean;
```

Defined in: stores/Frame/FrameStore.ts:2689

Set the view center in the pixel coordinates.

#### Parameters

##### x

`number`

x-axis value in the pixel coordinates.

##### y

`number`

y-axis value in the pixel coordinates.

##### enableSpatialTransform?

`boolean` = `true`

enable spatial coordinates transform.

#### Returns

`boolean`

- true if offset center is setted succesfully

***

### setCenterWcs()

```ts
setCenterWcs(wcsX, wcsY): boolean;
```

Defined in: stores/Frame/FrameStore.ts:2717

Set the view center in WCS coordinate.

#### Parameters

##### wcsX

`string`

x-axis value in the WCS coordinate

##### wcsY

`string`

y-axis value in the WCS coordinate

#### Returns

`boolean`

- false

***

### setChannel()

```ts
setChannel(channel, recursive?): void;
```

Defined in: stores/Frame/FrameStore.ts:2553

Sets the channel of the frame.

#### Parameters

##### channel

`number`

The channel index to set.

##### recursive?

`boolean` = `true`

Whether to update channels of spectrally matched frames.

#### Returns

`void`

***

### setChannels()

```ts
setChannels(
   channel, 
   stokes, 
   recursive
): void;
```

Defined in: stores/Frame/FrameStore.ts:2594

Sets the channel and the Stokes parameter of the frame.

#### Parameters

##### channel

`number`

The channel index to set.

##### stokes

`number`

The Stokes parameter to set. Standard polarization requires the polarization index (eg. "I": 0). Computed polarization requires the polarization value (eg. "Pangle": 17).

##### recursive

`boolean`

Whether to update channels of spectrally matched frames.

#### Returns

`void`

***

### setColorbarLabelCustomText()

```ts
setColorbarLabelCustomText(text): void;
```

Defined in: stores/Frame/FrameStore.ts:2079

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

Defined in: stores/Frame/FrameStore.ts:2728

#### Parameters

##### posImageSpace

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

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

Defined in: stores/Frame/FrameStore.ts:2747

#### Parameters

##### position

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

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

Defined in: stores/Frame/FrameStore.ts:3224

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

Defined in: stores/Frame/FrameStore.ts:3216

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

Defined in: stores/Frame/FrameStore.ts:3220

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

Defined in: stores/Frame/FrameStore.ts:3302

#### Parameters

##### frameInfo

[`FrameInfo`](https://cartavis.org/carta-frontend/5.1.0/api/stores/interfaces/FrameInfo.md)

#### Returns

`void`

***

### setGeneratedPVRegionId()

```ts
setGeneratedPVRegionId(regionId): void;
```

Defined in: stores/Frame/FrameStore.ts:3208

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

Defined in: stores/Frame/FrameStore.ts:3256

#### Parameters

##### intensityUnitStr

`string`

#### Returns

`void`

***

### setIsRequestingMoments()

```ts
setIsRequestingMoments(val): void;
```

Defined in: stores/Frame/FrameStore.ts:3168

#### Parameters

##### val

`boolean`

#### Returns

`void`

***

### setIsRequestingPV()

```ts
setIsRequestingPV(val): void;
```

Defined in: stores/Frame/FrameStore.ts:3195

#### Parameters

##### val

`boolean`

#### Returns

`void`

***

### setIsRequestPVCancelling()

```ts
setIsRequestPVCancelling(val): void;
```

Defined in: stores/Frame/FrameStore.ts:3212

#### Parameters

##### val

`boolean`

#### Returns

`void`

***

### setOffsetCenter()

```ts
setOffsetCenter(
   x, 
   y, 
   enableSpatialTransform?
): boolean;
```

Defined in: stores/Frame/FrameStore.ts:2329

Set the offset center and update the displayed coordinates.

#### Parameters

##### x

`number`

x-axis value in the pixel coordinates.

##### y

`number`

y-axis value in the pixel coordinates.

##### enableSpatialTransform?

`boolean` = `true`

enable spatial coordinates transform.

#### Returns

`boolean`

- true if offset center is setted succesfully

***

### setOffsetCenterWcs()

```ts
setOffsetCenterWcs(wcsX, wcsY): boolean;
```

Defined in: stores/Frame/FrameStore.ts:2360

Set the offset center in WCS coordinates.

#### Parameters

##### wcsX

`string`

x-axis value in the WCS coordinates.

##### wcsY

`string`

y-axis value in the WCS coordinates.

#### Returns

`boolean`

- false

***

### setPreviewPVRasterData()

```ts
setPreviewPVRasterData(previewPVRasterData, skipUpdatePreviewData?): void;
```

Defined in: stores/Frame/FrameStore.ts:3248

#### Parameters

##### previewPVRasterData

`Float32Array`

##### skipUpdatePreviewData?

`boolean` = `false`

#### Returns

`void`

***

### setRasterScalingReference()

```ts
setRasterScalingReference(frame): void;
```

Defined in: stores/Frame/FrameStore.ts:3129

#### Parameters

##### frame

`FrameStore`

#### Returns

`void`

***

### setSpatialReference()

```ts
setSpatialReference(frame): boolean;
```

Defined in: stores/Frame/FrameStore.ts:2921

#### Parameters

##### frame

`FrameStore`

#### Returns

`boolean`

***

### setSpectralCoordinate()

```ts
setSpectralCoordinate(coordStr, alignSpectralSiblings?): boolean;
```

Defined in: stores/Frame/FrameStore.ts:2467

#### Parameters

##### coordStr

`string`

##### alignSpectralSiblings?

`boolean` = `true`

#### Returns

`boolean`

***

### setSpectralCoordinateSecondary()

```ts
setSpectralCoordinateSecondary(coordStr, alignSpectralSiblings?): boolean;
```

Defined in: stores/Frame/FrameStore.ts:2481

#### Parameters

##### coordStr

`string`

##### alignSpectralSiblings?

`boolean` = `true`

#### Returns

`boolean`

***

### setSpectralCoordinateToRadioVelocity()

```ts
setSpectralCoordinateToRadioVelocity(): void;
```

Defined in: stores/Frame/FrameStore.ts:2460

#### Returns

`void`

***

### setSpectralReference()

```ts
setSpectralReference(frame): boolean;
```

Defined in: stores/Frame/FrameStore.ts:3057

#### Parameters

##### frame

`FrameStore`

#### Returns

`boolean`

***

### setSpectralSystem()

```ts
setSpectralSystem(spectralSystem, alignSpectralSiblings?): boolean;
```

Defined in: stores/Frame/FrameStore.ts:2495

#### Parameters

##### spectralSystem

[`SpectralSystem`](https://cartavis.org/carta-frontend/5.1.0/api/models/enumerations/SpectralSystem.md)

##### alignSpectralSiblings?

`boolean` = `true`

#### Returns

`boolean`

***

### setStokes()

```ts
setStokes(polarization, recursive?): void;
```

Defined in: stores/Frame/FrameStore.ts:2563

Sets the Stokes parameter of the frame. Required for carta-python.
If the provided `polarization` value is not found in the frame, the function will return without making any changes.

#### Parameters

##### polarization

[`POLARIZATIONS`](https://cartavis.org/carta-frontend/5.1.0/api/models/enumerations/POLARIZATIONS.md)

The polarization value.

##### recursive?

`boolean` = `false`

Whether to update channels of spectrally matched frames.

#### Returns

`void`

***

### setStokesByIndex()

```ts
setStokesByIndex(polarizationIndex, recursive?): void;
```

Defined in: stores/Frame/FrameStore.ts:2577

Sets the Stokes parameter of the frame by the index.
If the provided `polarizationIndex` is not a valid index or exceeds the range, the function will return without making any changes.

#### Parameters

##### polarizationIndex

`number`

The index of the polarization value.

##### recursive?

`boolean` = `false`

Whether to update channels of spectrally matched frames.

#### Returns

`void`

***

### setStokesFiles()

```ts
setStokesFiles(stokesFiles): void;
```

Defined in: stores/Frame/FrameStore.ts:3181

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

Defined in: stores/Frame/FrameStore.ts:2083

#### Parameters

##### text

`string`

#### Returns

`void`

***

### setZoom()

```ts
setZoom(zoom, absolute?): void;
```

Defined in: stores/Frame/FrameStore.ts:2645

#### Parameters

##### zoom

`number`

##### absolute?

`boolean` = `false`

#### Returns

`void`

***

### startMoving()

```ts
startMoving(): void;
```

Defined in: stores/Frame/FrameStore.ts:2821

#### Returns

`void`

***

### toggleOffsetCoord()

```ts
toggleOffsetCoord(): void;
```

Defined in: stores/Frame/FrameStore.ts:2269

Toggle of the offset coordinates. This function initially sets the current view center (instead of the image center) as the offset center.

#### Returns

`void`

***

### updateCursorRegion()

```ts
updateCursorRegion(pos): void;
```

Defined in: stores/Frame/FrameStore.ts:2751

#### Parameters

##### pos

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

#### Returns

`void`

***

### updateFromContourData()

```ts
updateFromContourData(contourImageData): void;
```

Defined in: stores/Frame/FrameStore.ts:2507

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

Defined in: stores/Frame/FrameStore.ts:2540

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

Defined in: stores/Frame/FrameStore.ts:2305

#### Returns

`void`

***

### updatePreviewData()

```ts
updatePreviewData(previewData): Generator<void, void, unknown>;
```

Defined in: stores/Frame/FrameStore.ts:3263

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

Defined in: stores/Frame/FrameStore.ts:3172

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

Defined in: stores/Frame/FrameStore.ts:3199

#### Parameters

##### progress

`number`

#### Returns

`void`

***

### updateSpectralVsDirectionWcs()

```ts
updateSpectralVsDirectionWcs(): void;
```

Defined in: stores/Frame/FrameStore.ts:1905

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

Defined in: stores/Frame/FrameStore.ts:1593

#### Parameters

##### formatStringX

`string`

##### formatStyingY

`string`

##### explicitSystem

[`SystemType`](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/SystemType.md)

#### Returns

`void`

***

### zoomToPoint()

```ts
zoomToPoint(
   x, 
   y, 
   zoom, 
   absolute?
): void;
```

Defined in: stores/Frame/FrameStore.ts:2771

#### Parameters

##### x

`number`

##### y

`number`

##### zoom

`number`

##### absolute?

`boolean` = `false`

#### Returns

`void`

***

### zoomToSizeX()

```ts
zoomToSizeX(x): boolean;
```

Defined in: stores/Frame/FrameStore.ts:2657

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

Defined in: stores/Frame/FrameStore.ts:2665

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

Defined in: stores/Frame/FrameStore.ts:2669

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

Defined in: stores/Frame/FrameStore.ts:2677

#### Parameters

##### wcsY

`string`

#### Returns

`boolean`
