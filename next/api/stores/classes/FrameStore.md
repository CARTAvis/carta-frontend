> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: FrameStore

Defined in: [src/stores/Frame/FrameStore.ts:193](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L193)

## Constructors

### Constructor

```ts
new FrameStore(frameInfo, pvGeneratorWidget?): FrameStore;
```

Defined in: [src/stores/Frame/FrameStore.ts:1544](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L1544)

#### Parameters

##### frameInfo

[`FrameInfo`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/FrameInfo.md)

##### pvGeneratorWidget?

[`PvGeneratorWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/PvGeneratorWidgetStore.md)

#### Returns

`FrameStore`

## Properties

### animationChannelRange

```ts
animationChannelRange: NumberRange;
```

Defined in: [src/stores/Frame/FrameStore.ts:283](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L283)

***

### axisZoomLevel

```ts
axisZoomLevel: Point2D;
```

Defined in: [src/stores/Frame/FrameStore.ts:277](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L277)

***

### center

```ts
center: Point2D;
```

Defined in: [src/stores/Frame/FrameStore.ts:268](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L268)

View center in pixel coordinates

***

### channel

```ts
channel: number = 0;
```

Defined in: [src/stores/Frame/FrameStore.ts:280](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L280)

***

### channelMapInnerOverlayStore

```ts
readonly channelMapInnerOverlayStore: ChannelMapInnerOverlayStore;
```

Defined in: [src/stores/Frame/FrameStore.ts:231](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L231)

***

### channelMapOuterOverlayStore

```ts
readonly channelMapOuterOverlayStore: ChannelMapOuterOverlayStore;
```

Defined in: [src/stores/Frame/FrameStore.ts:230](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L230)

***

### channelSecondaryValues

```ts
channelSecondaryValues: number[] = [];
```

Defined in: [src/stores/Frame/FrameStore.ts:264](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L264)

***

### channelSelectionToken

```ts
channelSelectionToken: object = {};
```

Defined in: [src/stores/Frame/FrameStore.ts:331](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L331)

Identity token used to invalidate delayed channel input after a later selection.

***

### channelValues

```ts
channelValues: number[] = [];
```

Defined in: [src/stores/Frame/FrameStore.ts:263](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L263)

***

### colorbarLabelCustomText

```ts
colorbarLabelCustomText: string = "arbitrary units";
```

Defined in: [src/stores/Frame/FrameStore.ts:290](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L290)

***

### colorbarStore

```ts
readonly colorbarStore: ColorbarStore;
```

Defined in: [src/stores/Frame/FrameStore.ts:232](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L232)

***

### contourConfig

```ts
readonly contourConfig: ContourConfigStore;
```

Defined in: [src/stores/Frame/FrameStore.ts:244](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L244)

***

### contourStores

```ts
contourStores: Map<number, ContourStore>;
```

Defined in: [src/stores/Frame/FrameStore.ts:286](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L286)

***

### currentCompressionQuality

```ts
currentCompressionQuality: number = 100;
```

Defined in: [src/stores/Frame/FrameStore.ts:285](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L285)

***

### currentFrameView

```ts
currentFrameView: FrameView | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:284](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L284)

***

### cursorInfo

```ts
cursorInfo: CursorInfo | undefined = undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:273](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L273)

***

### cursorValue

```ts
cursorValue: 
  | {
  channel: number;
  position: Point2D;
  value: number;
}
  | undefined = undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:274](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L274)

***

### defaultColorbarLabelText

```ts
readonly defaultColorbarLabelText: string;
```

Defined in: [src/stores/Frame/FrameStore.ts:293](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L293)

The colorbar label text that the image starts with.

***

### defaultTitleText

```ts
readonly defaultTitleText: string;
```

Defined in: [src/stores/Frame/FrameStore.ts:295](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L295)

The title text that the image starts with.

***

### defaultWcsEpoch

```ts
readonly defaultWcsEpoch: string;
```

Defined in: [src/stores/Frame/FrameStore.ts:227](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L227)

***

### defaultWcsEquinox

```ts
readonly defaultWcsEquinox: string;
```

Defined in: [src/stores/Frame/FrameStore.ts:226](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L226)

***

### defaultWcsSystem

```ts
readonly defaultWcsSystem: SystemType;
```

Defined in: [src/stores/Frame/FrameStore.ts:225](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L225)

***

### fittingLog

```ts
fittingLog: string = "";
```

Defined in: [src/stores/Frame/FrameStore.ts:312](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L312)

***

### fittingModelImage

```ts
fittingModelImage: FrameStore | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:313](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L313)

***

### fittingResidualImage

```ts
fittingResidualImage: FrameStore | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:314](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L314)

***

### fittingResult

```ts
fittingResult: string = "";
```

Defined in: [src/stores/Frame/FrameStore.ts:310](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L310)

***

### fittingResultRegionParams

```ts
fittingResultRegionParams: object[] = [];
```

Defined in: [src/stores/Frame/FrameStore.ts:311](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L311)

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

Defined in: [src/stores/Frame/FrameStore.ts:228](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L228)

***

### generatedPVRegionId

```ts
generatedPVRegionId: number = 0;
```

Defined in: [src/stores/Frame/FrameStore.ts:309](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L309)

***

### generation

```ts
generation: ImageGeneration | undefined = undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:306](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L306)

How a moment, PV, HiPS or image fitting image was made, so that a workspace can make it again.

***

### hasAipsBeamSupport

```ts
hasAipsBeamSupport: boolean | undefined = undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:308](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L308)

Whether the backend opened the image with AIPS beam support. It is undefined for an image that is not opened from a file.

***

### intensityUnit

```ts
intensityUnit: string | undefined = undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:325](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L325)

***

### isCursorMoving

```ts
isCursorMoving: boolean = false;
```

Defined in: [src/stores/Frame/FrameStore.ts:275](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L275)

***

### isDisposed

```ts
isDisposed: boolean = false;
```

Defined in: [src/stores/Frame/FrameStore.ts:239](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L239)

***

### isMoving

```ts
isMoving: boolean = false;
```

Defined in: [src/stores/Frame/FrameStore.ts:287](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L287)

***

### isOffsetCoord

```ts
isOffsetCoord: boolean = false;
```

Defined in: [src/stores/Frame/FrameStore.ts:327](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L327)

***

### isRequestingMoments

```ts
isRequestingMoments: boolean = false;
```

Defined in: [src/stores/Frame/FrameStore.ts:316](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L316)

***

### isRequestingPV

```ts
isRequestingPV: boolean = false;
```

Defined in: [src/stores/Frame/FrameStore.ts:318](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L318)

***

### isRequestPVCancelling

```ts
isRequestPVCancelling: boolean = false;
```

Defined in: [src/stores/Frame/FrameStore.ts:320](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L320)

***

### isRestFrameEnabled

```ts
isRestFrameEnabled: boolean = false;
```

Defined in: [src/stores/Frame/FrameStore.ts:258](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L258)

***

### isRestFrameShiftInputValid

```ts
isRestFrameShiftInputValid: boolean = true;
```

Defined in: [src/stores/Frame/FrameStore.ts:262](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L262)

***

### isValidWcs

```ts
readonly isValidWcs: boolean = false;
```

Defined in: [src/stores/Frame/FrameStore.ts:224](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L224)

***

### isZooming

```ts
isZooming: boolean = false;
```

Defined in: [src/stores/Frame/FrameStore.ts:288](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L288)

***

### momentImages

```ts
momentImages: FrameStore[] = [];
```

Defined in: [src/stores/Frame/FrameStore.ts:303](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L303)

***

### offsetCenter

```ts
offsetCenter: Point2D | undefined = undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:272](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L272)

View center for the relative coordinate in pixel coordinates

***

### overlayBeamSettings

```ts
overlayBeamSettings: OverlayBeamStore;
```

Defined in: [src/stores/Frame/FrameStore.ts:296](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L296)

***

### overlayStore

```ts
readonly overlayStore: OverlayStore;
```

Defined in: [src/stores/Frame/FrameStore.ts:229](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L229)

***

### pixelUnitSizeArcsec

```ts
readonly pixelUnitSizeArcsec: Point2D | null;
```

Defined in: [src/stores/Frame/FrameStore.ts:205](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L205)

***

### pointShapeCache

```ts
pointShapeCache: PointAnnotationShape;
```

Defined in: [src/stores/Frame/FrameStore.ts:248](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L248)

***

### previewPVRasterData

```ts
previewPVRasterData: Float32Array;
```

Defined in: [src/stores/Frame/FrameStore.ts:324](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L324)

***

### pvImages

```ts
pvImages: FrameStore[] = [];
```

Defined in: [src/stores/Frame/FrameStore.ts:304](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L304)

***

### rasterScalingReference

```ts
rasterScalingReference: FrameStore | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:299](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L299)

***

### renderConfig

```ts
readonly renderConfig: RenderConfigStore;
```

Defined in: [src/stores/Frame/FrameStore.ts:243](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L243)

***

### requestingMomentsProgress

```ts
requestingMomentsProgress: number = 0;
```

Defined in: [src/stores/Frame/FrameStore.ts:317](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L317)

***

### requestingPVProgress

```ts
requestingPVProgress: number = 0;
```

Defined in: [src/stores/Frame/FrameStore.ts:319](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L319)

***

### requiredChannel

```ts
requiredChannel: number = 0;
```

Defined in: [src/stores/Frame/FrameStore.ts:282](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L282)

***

### requiredFrameViewForRegionRender

```ts
requiredFrameViewForRegionRender: FrameView;
```

Defined in: [src/stores/Frame/FrameStore.ts:218](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L218)

***

### requiredStokes

```ts
requiredStokes: number = 0;
```

Defined in: [src/stores/Frame/FrameStore.ts:281](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L281)

***

### restFrameRedshift

```ts
restFrameRedshift: number = 0;
```

Defined in: [src/stores/Frame/FrameStore.ts:259](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L259)

***

### restFrameShiftMode

```ts
restFrameShiftMode: RestFrameShiftMode = PreferenceStore.Instance.imageViewRestFrameShiftMode;
```

Defined in: [src/stores/Frame/FrameStore.ts:260](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L260)

***

### restFrameVelocityConvention

```ts
restFrameVelocityConvention: VelocityConvention = PreferenceStore.Instance.imageViewRestFrameVelocityConvention;
```

Defined in: [src/stores/Frame/FrameStore.ts:261](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L261)

***

### restFreqStore

```ts
restFreqStore: RestFreqStore;
```

Defined in: [src/stores/Frame/FrameStore.ts:241](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L241)

***

### secondaryRasterScalingImages

```ts
secondaryRasterScalingImages: FrameStore[] = [];
```

Defined in: [src/stores/Frame/FrameStore.ts:302](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L302)

***

### secondarySpatialImages

```ts
secondarySpatialImages: FrameStore[] = [];
```

Defined in: [src/stores/Frame/FrameStore.ts:300](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L300)

***

### secondarySpectralImages

```ts
secondarySpectralImages: FrameStore[] = [];
```

Defined in: [src/stores/Frame/FrameStore.ts:301](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L301)

***

### skyRefIs

```ts
skyRefIs: SkyRefIs = SkyRefIs.Origin;
```

Defined in: [src/stores/Frame/FrameStore.ts:328](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L328)

***

### spatialReference

```ts
spatialReference: FrameStore | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:297](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L297)

***

### spatialTransformAST

```ts
spatialTransformAST: any = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:236](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L236)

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

Defined in: [src/stores/Frame/FrameStore.ts:234](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L234)

***

### spectralReference

```ts
spectralReference: FrameStore | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:298](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L298)

***

### spectralSystem

```ts
spectralSystem: SpectralSystem | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:257](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L257)

***

### spectralSystemsSupported

```ts
spectralSystemsSupported: SpectralSystem[] | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:235](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L235)

***

### spectralType

```ts
spectralType: SpectralType | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:253](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L253)

***

### spectralTypeSecondary

```ts
spectralTypeSecondary: SpectralType | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:255](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L255)

***

### spectralUnit

```ts
spectralUnit: SpectralUnit | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:254](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L254)

***

### spectralUnitSecondary

```ts
spectralUnitSecondary: SpectralUnit | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:256](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L256)

***

### stokes

```ts
stokes: number = 0;
```

Defined in: [src/stores/Frame/FrameStore.ts:279](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L279)

***

### stokesFiles

```ts
stokesFiles: StokesFile[] = [];
```

Defined in: [src/stores/Frame/FrameStore.ts:322](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L322)

***

### titleCustomText

```ts
titleCustomText: string = "";
```

Defined in: [src/stores/Frame/FrameStore.ts:291](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L291)

***

### updatePreviewDataGenerator

```ts
updatePreviewDataGenerator: Generator;
```

Defined in: [src/stores/Frame/FrameStore.ts:4186](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L4186)

***

### vectorOverlayConfig

```ts
readonly vectorOverlayConfig: VectorOverlayConfigStore;
```

Defined in: [src/stores/Frame/FrameStore.ts:245](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L245)

***

### vectorOverlayStore

```ts
readonly vectorOverlayStore: VectorOverlayStore;
```

Defined in: [src/stores/Frame/FrameStore.ts:246](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L246)

***

### wcsInfo

```ts
wcsInfo: FrameSet;
```

Defined in: [src/stores/Frame/FrameStore.ts:220](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L220)

***

### wcsInfo3D

```ts
readonly wcsInfo3D: FrameSet;
```

Defined in: [src/stores/Frame/FrameStore.ts:223](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L223)

***

### wcsInfoForTransformation

```ts
readonly wcsInfoForTransformation: FrameSet;
```

Defined in: [src/stores/Frame/FrameStore.ts:221](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L221)

***

### wcsInfoOffset

```ts
wcsInfoOffset: any = undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:222](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L222)

***

### zoomAxis

```ts
zoomAxis: ZoomAxis = "x";
```

Defined in: [src/stores/Frame/FrameStore.ts:278](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L278)

***

### zoomLevel

```ts
zoomLevel: number = 1;
```

Defined in: [src/stores/Frame/FrameStore.ts:276](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L276)

## Accessors

### aspectRatio

#### Get Signature

```ts
get aspectRatio(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:377](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L377)

##### Returns

`number`

***

### beamAllChannels

#### Get Signature

```ts
get beamAllChannels(): $Properties[];
```

Defined in: [src/stores/Frame/FrameStore.ts:656](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L656)

##### Returns

`$Properties`\[]

***

### beamProperties

#### Get Signature

```ts
get beamProperties(): BeamProperties | null;
```

Defined in: [src/stores/Frame/FrameStore.ts:620](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L620)

##### Returns

`BeamProperties` | `null`

***

### centerMovement

#### Get Signature

```ts
get centerMovement(): Point2D;
```

Defined in: [src/stores/Frame/FrameStore.ts:345](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L345)

##### Returns

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

***

### centerWCS

#### Get Signature

```ts
get centerWCS(): WCSPoint2D | null;
```

Defined in: [src/stores/Frame/FrameStore.ts:1503](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L1503)

##### Returns

[`WCSPoint2D`](https://cartavis.org/carta-frontend/next/api/models/classes/WCSPoint2D.md) | `null`

***

### channelInfo

#### Get Signature

```ts
get channelInfo(): ChannelInfo | undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:709](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L709)

##### Returns

[`ChannelInfo`](https://cartavis.org/carta-frontend/next/api/models/interfaces/ChannelInfo.md) | `undefined`

***

### channelType

#### Get Signature

```ts
get channelType(): string;
```

Defined in: [src/stores/Frame/FrameStore.ts:991](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L991)

##### Returns

`string`

***

### channelValueBounds

#### Get Signature

```ts
get channelValueBounds(): any;
```

Defined in: [src/stores/Frame/FrameStore.ts:1302](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L1302)

##### Returns

`any`

***

### contourProgress

#### Get Signature

```ts
get contourProgress(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:1377](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L1377)

##### Returns

`number`

***

### coordinateOptions

#### Get Signature

```ts
get coordinateOptions(): object[];
```

Defined in: [src/stores/Frame/FrameStore.ts:1471](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L1471)

##### Returns

`object`\[]

***

### coordinateOptionsZ

#### Get Signature

```ts
get coordinateOptionsZ(): object[];
```

Defined in: [src/stores/Frame/FrameStore.ts:1477](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L1477)

##### Returns

`object`\[]

***

### defaultZoomAxis

#### Get Signature

```ts
get defaultZoomAxis(): ZoomAxis;
```

Defined in: [src/stores/Frame/FrameStore.ts:817](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L817)

##### Returns

[`ZoomAxis`](https://cartavis.org/carta-frontend/next/api/stores/index.md#zoomaxis)

***

### depthAxisInfo

#### Get Signature

```ts
get depthAxisInfo(): string;
```

Defined in: [src/stores/Frame/FrameStore.ts:1085](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L1085)

##### Returns

`string`

***

### depthNumber

#### Get Signature

```ts
get depthNumber(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:939](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L939)

##### Returns

`number`

***

### dimension

#### Get Signature

```ts
get dimension(): string;
```

Defined in: [src/stores/Frame/FrameStore.ts:944](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L944)

##### Returns

`string`

***

### dirX

#### Get Signature

```ts
get dirX(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:961](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L961)

##### Returns

`number`

***

### dirXLabel

#### Get Signature

```ts
get dirXLabel(): string;
```

Defined in: [src/stores/Frame/FrameStore.ts:1052](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L1052)

##### Returns

`string`

***

### dirXNumber

#### Get Signature

```ts
get dirXNumber(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:919](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L919)

##### Returns

`number`

***

### dirY

#### Get Signature

```ts
get dirY(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:966](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L966)

##### Returns

`number`

***

### dirYLabel

#### Get Signature

```ts
get dirYLabel(): string;
```

Defined in: [src/stores/Frame/FrameStore.ts:1056](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L1056)

##### Returns

`string`

***

### dirYNumber

#### Get Signature

```ts
get dirYNumber(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:924](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L924)

##### Returns

`number`

***

### dynamicLayout

#### Get Signature

```ts
get dynamicLayout(): object;
```

Defined in: [src/stores/Frame/FrameStore.ts:1534](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L1534)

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

### effectiveRestFrameRedshift

#### Get Signature

```ts
get effectiveRestFrameRedshift(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:1212](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L1212)

##### Returns

`number`

***

### effectiveZoomLevel

#### Get Signature

```ts
get effectiveZoomLevel(): Point2D;
```

Defined in: [src/stores/Frame/FrameStore.ts:353](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L353)

##### Returns

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

***

### filename

#### Get Signature

```ts
get filename(): string;
```

Defined in: [src/stores/Frame/FrameStore.ts:333](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L333)

##### Returns

`string`

***

### fovSize

#### Get Signature

```ts
get fovSize(): Point2D;
```

Defined in: [src/stores/Frame/FrameStore.ts:504](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L504)

##### Returns

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

***

### fovSizeWCS

#### Get Signature

```ts
get fovSizeWCS(): WCSPoint2D;
```

Defined in: [src/stores/Frame/FrameStore.ts:508](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L508)

##### Returns

[`WCSPoint2D`](https://cartavis.org/carta-frontend/next/api/models/classes/WCSPoint2D.md)

***

### hasLinearStokes

#### Get Signature

```ts
get hasLinearStokes(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1425](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L1425)

##### Returns

`boolean`

***

### hasSharedRegions

#### Get Signature

```ts
get hasSharedRegions(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:365](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L365)

##### Returns

`boolean`

***

### hasSquarePixels

#### Get Signature

```ts
get hasSquarePixels(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:397](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L397)

##### Returns

`boolean`

***

### hasStokes

#### Get Signature

```ts
get hasStokes(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1294](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L1294)

##### Returns

`boolean`

***

### hasVisibleBeam

#### Get Signature

```ts
get hasVisibleBeam(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:705](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L705)

##### Returns

`boolean`

***

### headerRestFreq

#### Get Signature

```ts
get headerRestFreq(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:1499](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L1499)

##### Returns

`number`

***

### headerUnit

#### Get Signature

```ts
get headerUnit(): string | undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:589](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L589)

##### Returns

`string` | `undefined`

***

### id

#### Get Signature

```ts
get id(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:341](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L341)

The unique identifier of the frame.

##### Returns

`number`

***

### intensityConfig

#### Get Signature

```ts
get intensityConfig(): IntensityConfig;
```

Defined in: [src/stores/Frame/FrameStore.ts:840](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L840)

##### Returns

[`IntensityConfig`](https://cartavis.org/carta-frontend/next/api/models/index.md#intensityconfig)

***

### isAxisZoomable

#### Get Signature

```ts
get isAxisZoomable(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:349](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L349)

##### Returns

`boolean`

***

### isCoordChannel

#### Get Signature

```ts
get isCoordChannel(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1253](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L1253)

##### Returns

`boolean`

***

### isCoordChannelSecondary

#### Get Signature

```ts
get isCoordChannelSecondary(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1257](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L1257)

##### Returns

`boolean`

***

### isCoordVelocity

#### Get Signature

```ts
get isCoordVelocity(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1261](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L1261)

##### Returns

`boolean`

***

### isCursorValueCurrent

#### Get Signature

```ts
get isCursorValueCurrent(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1344](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L1344)

##### Returns

`boolean`

***

### isNormalImage

#### Get Signature

```ts
get isNormalImage(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:393](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L393)

##### Returns

`boolean`

***

### isPreview

#### Get Signature

```ts
get isPreview(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1516](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L1516)

##### Returns

`boolean`

***

### isPVImage

#### Get Signature

```ts
get isPVImage(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:802](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L802)

##### Returns

`boolean`

***

### isRenderable

#### Get Signature

```ts
get isRenderable(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:585](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L585)

##### Returns

`boolean`

***

### isRestFrameActive

#### Get Signature

```ts
get isRestFrameActive(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1208](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L1208)

##### Returns

`boolean`

***

### isRestFrameSupported

#### Get Signature

```ts
get isRestFrameSupported(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1204](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L1204)

##### Returns

`boolean`

***

### isRestFreqEditable

#### Get Signature

```ts
get isRestFreqEditable(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1246](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L1246)

##### Returns

`boolean`

***

### isSecondarySpectralPropsEqual

#### Get Signature

```ts
get isSecondarySpectralPropsEqual(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1235](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L1235)

##### Returns

`boolean`

***

### isSpectralAxisNonlinear

#### Get Signature

```ts
get isSpectralAxisNonlinear(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1193](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L1193)

##### Returns

`boolean`

***

### isSpectralChannel

#### Get Signature

```ts
get isSpectralChannel(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:987](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L987)

##### Returns

`boolean`

***

### isSpectralCoordinateConvertible

#### Get Signature

```ts
get isSpectralCoordinateConvertible(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1179](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L1179)

##### Returns

`boolean`

***

### isSpectralPropsEqual

#### Get Signature

```ts
get isSpectralPropsEqual(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1224](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L1224)

##### Returns

`boolean`

***

### isSpectralSystemConvertible

#### Get Signature

```ts
get isSpectralSystemConvertible(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1186](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L1186)

##### Returns

`boolean`

***

### isStretchedToView

#### Get Signature

```ts
get isStretchedToView(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:389](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L389)

Whether the image is stretched to the shape of the image view, for example a PV image, whose
axes have different units. The height of the view then sets how much of the image shows on
both axes.

##### Returns

`boolean`

***

### isSwappedZ

#### Get Signature

```ts
get isSwappedZ(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:983](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L983)

##### Returns

`boolean`

***

### isUVImage

#### Get Signature

```ts
get isUVImage(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1125](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L1125)

##### Returns

`boolean`

***

### isXY

#### Get Signature

```ts
get isXY(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:975](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L975)

##### Returns

`boolean`

***

### isYX

#### Get Signature

```ts
get isYX(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:979](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L979)

##### Returns

`boolean`

***

### maxMip

#### Get Signature

```ts
get maxMip(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:369](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L369)

##### Returns

`number`

***

### nativeSpectralCoordinate

#### Get Signature

```ts
get nativeSpectralCoordinate(): string | undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:1265](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L1265)

##### Returns

`string` | `undefined`

***

### numChannels

#### Get Signature

```ts
get numChannels(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:1298](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L1298)

##### Returns

`number`

***

### obsTimeMjdUtc

#### Get Signature

```ts
get obsTimeMjdUtc(): number | undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:1028](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L1028)

##### Returns

`number` | `undefined`

***

### offsetCenterWCS

#### Get Signature

```ts
get offsetCenterWCS(): WCSPoint2D;
```

Defined in: [src/stores/Frame/FrameStore.ts:2964](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L2964)

##### Returns

[`WCSPoint2D`](https://cartavis.org/carta-frontend/next/api/models/classes/WCSPoint2D.md)

***

### polarizationInfo

#### Get Signature

```ts
get polarizationInfo(): string[];
```

Defined in: [src/stores/Frame/FrameStore.ts:1465](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L1465)

##### Returns

`string`\[]

***

### polarizations

#### Get Signature

```ts
get polarizations(): Polarizations[];
```

Defined in: [src/stores/Frame/FrameStore.ts:1439](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L1439)

##### Returns

[`Polarizations`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/Polarizations.md)\[]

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

Defined in: [src/stores/Frame/FrameStore.ts:1520](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L1520)

##### Returns

\| \{
`channel`: `number`;
`position`: [`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md);
`value`: `number`;
}
\| `null`

***

### regionSet

#### Get Signature

```ts
get regionSet(): RegionSetStore;
```

Defined in: [src/stores/Frame/FrameStore.ts:357](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L357)

##### Returns

[`RegionSetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionSetStore.md)

***

### renderConfigSiblings

#### Get Signature

```ts
get renderConfigSiblings(): FrameStore[];
```

Defined in: [src/stores/Frame/FrameStore.ts:1333](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L1333)

##### Returns

`FrameStore`\[]

***

### renderedAxesNumbers

#### Get Signature

```ts
get renderedAxesNumbers(): [number, number];
```

Defined in: [src/stores/Frame/FrameStore.ts:949](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L949)

##### Returns

\[`number`, `number`]

***

### renderHeight

#### Get Signature

```ts
get renderHeight(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:581](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L581)

##### Returns

`number`

***

### renderWidth

#### Get Signature

```ts
get renderWidth(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:577](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L577)

##### Returns

`number`

***

### requiredFrameView

#### Get Signature

```ts
get requiredFrameView(): FrameView;
```

Defined in: [src/stores/Frame/FrameStore.ts:425](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L425)

##### Returns

[`FrameView`](https://cartavis.org/carta-frontend/next/api/models/interfaces/FrameView.md)

***

### requiredPolarization

#### Get Signature

```ts
get requiredPolarization(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:1483](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L1483)

##### Returns

`number`

***

### requiredPolarizationIndex

#### Get Signature

```ts
get requiredPolarizationIndex(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:1491](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L1491)

##### Returns

`number`

***

### requiredPolarizationInfo

#### Get Signature

```ts
get requiredPolarizationInfo(): string;
```

Defined in: [src/stores/Frame/FrameStore.ts:1487](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L1487)

##### Returns

`string`

***

### requiredTiles

#### Get Signature

```ts
get requiredTiles(): [TileCoordinate[], Point2D];
```

Defined in: [src/stores/Frame/FrameStore.ts:483](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L483)

##### Returns

\[[`TileCoordinate`](https://cartavis.org/carta-frontend/next/api/models/classes/TileCoordinate.md)\[], [`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)]

***

### requiredUnit

#### Get Signature

```ts
get requiredUnit(): string | undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:603](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L603)

##### Returns

`string` | `undefined`

***

### restFrameFactor

#### Get Signature

```ts
get restFrameFactor(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:1216](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L1216)

##### Returns

`number`

***

### restFrameRadialVelocity

#### Get Signature

```ts
get restFrameRadialVelocity(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:1220](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L1220)

##### Returns

`number`

***

### shouldShowBeamForAllChannels

#### Get Signature

```ts
get shouldShowBeamForAllChannels(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:616](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L616)

##### Returns

`boolean`

***

### spatialSiblings

#### Get Signature

```ts
get spatialSiblings(): FrameStore[];
```

Defined in: [src/stores/Frame/FrameStore.ts:1322](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L1322)

##### Returns

`FrameStore`\[]

***

### spatialTransform

#### Get Signature

```ts
get spatialTransform(): Transform2D | null;
```

Defined in: [src/stores/Frame/FrameStore.ts:527](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L527)

The local transform to the spatial reference, or null when there is no valid one. Images that are more than 90 degrees
apart can have no center in common.

##### Returns

[`Transform2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Transform2D.md) | `null`

***

### spectral

#### Get Signature

```ts
get spectral(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:971](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L971)

##### Returns

`number`

***

### spectralAxis

#### Get Signature

```ts
get spectralAxis(): 
  | {
  ctype: string;
  specsys: string;
  type: SpectralTypeSet;
  valid: boolean;
  value: number;
}
  | undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:1143](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L1143)

##### Returns

\| \{
`ctype`: `string`;
`specsys`: `string`;
`type`: [`SpectralTypeSet`](https://cartavis.org/carta-frontend/next/api/models/interfaces/SpectralTypeSet.md);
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

Defined in: [src/stores/Frame/FrameStore.ts:1269](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L1269)

##### Returns

`string`

***

### spectralCoordinateSecondary

#### Get Signature

```ts
get spectralCoordinateSecondary(): string;
```

Defined in: [src/stores/Frame/FrameStore.ts:1273](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L1273)

##### Returns

`string`

***

### spectralInfo

#### Get Signature

```ts
get spectralInfo(): SpectralInfo;
```

Defined in: [src/stores/Frame/FrameStore.ts:775](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L775)

##### Returns

[`SpectralInfo`](https://cartavis.org/carta-frontend/next/api/models/interfaces/SpectralInfo.md)

***

### spectralLabel

#### Get Signature

```ts
get spectralLabel(): string | undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:1277](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L1277)

##### Returns

`string` | `undefined`

***

### spectralNumber

#### Get Signature

```ts
get spectralNumber(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:929](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L929)

##### Returns

`number`

***

### spectralSiblings

#### Get Signature

```ts
get spectralSiblings(): FrameStore[];
```

Defined in: [src/stores/Frame/FrameStore.ts:1311](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L1311)

##### Returns

`FrameStore`\[]

***

### spectralUnitStr

#### Get Signature

```ts
get spectralUnitStr(): string;
```

Defined in: [src/stores/Frame/FrameStore.ts:1286](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L1286)

##### Returns

`string`

***

### stokesInfo

#### Get Signature

```ts
get stokesInfo(): string[];
```

Defined in: [src/stores/Frame/FrameStore.ts:1432](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L1432)

##### Returns

`string`\[]

***

### stokesNumber

#### Get Signature

```ts
get stokesNumber(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:934](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L934)

##### Returns

`number`

***

### stokesOptions

#### Get Signature

```ts
get stokesOptions(): object[];
```

Defined in: [src/stores/Frame/FrameStore.ts:1398](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L1398)

##### Returns

`object`\[]

***

### transformedWcsInfo

#### Get Signature

```ts
get transformedWcsInfo(): any;
```

Defined in: [src/stores/Frame/FrameStore.ts:545](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L545)

##### Returns

`any`

***

### unitFrameView

#### Get Signature

```ts
get unitFrameView(): FrameView;
```

Defined in: [src/stores/Frame/FrameStore.ts:405](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L405)

##### Returns

[`FrameView`](https://cartavis.org/carta-frontend/next/api/models/interfaces/FrameView.md)

***

### uvAxis

#### Get Signature

```ts
get uvAxis(): number | undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:1129](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L1129)

##### Returns

`number` | `undefined`

## Methods

### addFittingModelImage()

```ts
addFittingModelImage(frame): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:4154](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L4154)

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

Defined in: [src/stores/Frame/FrameStore.ts:4160](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L4160)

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

Defined in: [src/stores/Frame/FrameStore.ts:4084](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L4084)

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

Defined in: [src/stores/Frame/FrameStore.ts:4111](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L4111)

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

Defined in: [src/stores/Frame/FrameStore.ts:4074](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L4074)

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

Defined in: [src/stores/Frame/FrameStore.ts:3963](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L3963)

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

Defined in: [src/stores/Frame/FrameStore.ts:4040](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L4040)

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

Defined in: [src/stores/Frame/FrameStore.ts:3694](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L3694)

#### Returns

`void`

***

### applyPVWcsSettings()

```ts
applyPVWcsSettings(): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:2093](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L2093)

#### Returns

`void`

***

### applyVectorOverlay()

```ts
applyVectorOverlay(): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:3737](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L3737)

#### Returns

`void`

***

### clearContours()

```ts
clearContours(shouldUpdateBackend?): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:3722](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L3722)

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

Defined in: [src/stores/Frame/FrameStore.ts:4067](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L4067)

#### Returns

`void`

***

### clearSpatialReference()

```ts
clearSpatialReference(shouldMoveRegions?): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:3907](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L3907)

Stops matching the image to its spatial reference.

#### Parameters

##### shouldMoveRegions?

`boolean` = `true`

whether to copy the regions and the cursor of the reference to the
image. Copying them sends their new places to the backend. Leave
them where they are when the image is closed next.

#### Returns

`void`

***

### clearSpectralReference()

```ts
clearSpectralReference(): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:4028](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L4028)

#### Returns

`void`

***

### clearVectorOverlay()

```ts
clearVectorOverlay(shouldUpdateBackend?): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:3769](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L3769)

#### Parameters

##### shouldUpdateBackend?

`boolean` = `true`

#### Returns

`void`

***

### convertFreqMHzToSettingWCS()

```ts
convertFreqMHzToSettingWCS(
   value, 
   spectralType?, 
   spectralUnit?
): number | undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:2557](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L2557)

#### Parameters

##### value

`number`

##### spectralType?

[`SpectralType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/SpectralType.md) | `null` = `...`

##### spectralUnit?

[`SpectralUnit`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/SpectralUnit.md) | `null` = `...`

#### Returns

`number` | `undefined`

***

### convertFreqMHzToSettingWCSArray()

```ts
convertFreqMHzToSettingWCSArray(
   values, 
   spectralType?, 
   spectralUnit?
): number[] | undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:2561](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L2561)

#### Parameters

##### values

`number`\[]

##### spectralType?

[`SpectralType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/SpectralType.md) | `null` = `...`

##### spectralUnit?

[`SpectralUnit`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/SpectralUnit.md) | `null` = `...`

#### Returns

`number`\[] | `undefined`

***

### convertNativeSpectralValueToRestFrame()

```ts
convertNativeSpectralValueToRestFrame(value): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:1998](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L1998)

#### Parameters

##### value

`number`

#### Returns

`number`

***

### convertObservedSpectralValueToRestFrame()

```ts
convertObservedSpectralValueToRestFrame(observedValue): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:1979](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L1979)

#### Parameters

##### observedValue

`number`

#### Returns

`number`

***

### convertSettingWCSToFreqMHz()

```ts
convertSettingWCSToFreqMHz(
   value, 
   spectralType?, 
   spectralUnit?
): number | undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:2565](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L2565)

#### Parameters

##### value

`number`

##### spectralType?

[`SpectralType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/SpectralType.md) | `null` = `...`

##### spectralUnit?

[`SpectralUnit`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/SpectralUnit.md) | `null` = `...`

#### Returns

`number` | `undefined`

***

### convertSettingWCSToFreqMHzArray()

```ts
convertSettingWCSToFreqMHzArray(
   values, 
   spectralType?, 
   spectralUnit?
): number[] | undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:2569](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L2569)

#### Parameters

##### values

`number`\[]

##### spectralType?

[`SpectralType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/SpectralType.md) | `null` = `...`

##### spectralUnit?

[`SpectralUnit`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/SpectralUnit.md) | `null` = `...`

#### Returns

`number`\[] | `undefined`

***

### convertToNativeWCS()

```ts
convertToNativeWCS(value): number | undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:2553](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L2553)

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

Defined in: [src/stores/Frame/FrameStore.ts:1843](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L1843)

#### Returns

`void`

***

### endMoving()

```ts
endMoving(): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:3690](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L3690)

#### Returns

`void`

***

### findChannelIndexByValue()

```ts
findChannelIndexByValue(x): number | undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:2722](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L2722)

#### Parameters

##### x

`number` | `null` | `undefined`

#### Returns

`number` | `undefined`

***

### findChannelIndexInCoordinate()

```ts
findChannelIndexInCoordinate(
   x, 
   type, 
   unit, 
   system
): number | undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:2732](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L2732)

Returns the index of the channel nearest to a spectral value in the given spectral type, unit
and system. A value outside the channels gives the first or last channel. Returns nothing
when the value is not a number or the image has no channel information. The spectral
coordinate that the image shows does not change.

#### Parameters

##### x

`number` | `null` | `undefined`

##### type

[`SpectralType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/SpectralType.md) | `null`

##### unit

[`SpectralUnit`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/SpectralUnit.md) | `null`

##### system

[`SpectralSystem`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/SpectralSystem.md) | `null`

#### Returns

`number` | `undefined`

***

### findChannelPositionInCoordinate()

```ts
findChannelPositionInCoordinate(
   x, 
   type, 
   unit, 
   system
): number | undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:2757](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L2757)

Returns the channel position of a spectral value in the given spectral type, unit and system,
such as 2.5 between channels 2 and 3. A value outside the channels gives a position below 0
or above the last channel. Returns nothing when the value cannot be converted to a channel.
For example, a script can give a velocity range for an image that shows frequencies.

#### Parameters

##### x

`number` | `null` | `undefined`

##### type

[`SpectralType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/SpectralType.md) | `null`

##### unit

[`SpectralUnit`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/SpectralUnit.md) | `null`

##### system

[`SpectralSystem`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/SpectralSystem.md) | `null`

#### Returns

`number` | `undefined`

***

### fitZoom()

```ts
fitZoom(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:3627](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L3627)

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
): string | undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:2809](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L2809)

#### Parameters

##### regionType

`RegionType`

##### controlPoints

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[]

##### rotation

`number`

##### regionId?

`number` = `-1`

#### Returns

`string` | `undefined`

***

### getBeamProperties()

```ts
getBeamProperties(options?): BeamProperties | null;
```

Defined in: [src/stores/Frame/FrameStore.ts:624](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L624)

#### Parameters

##### options?

###### channel?

`number`

###### stokes?

`number`

#### Returns

`BeamProperties` | `null`

***

### getCatalogControlMap()

```ts
getCatalogControlMap(frame): CatalogControlMap;
```

Defined in: [src/stores/Frame/FrameStore.ts:2676](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L2676)

#### Parameters

##### frame

`FrameStore`

#### Returns

[`CatalogControlMap`](https://cartavis.org/carta-frontend/next/api/models/classes/CatalogControlMap.md)

***

### getControlMap()

```ts
getControlMap(frame): ControlMap;
```

Defined in: [src/stores/Frame/FrameStore.ts:2651](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L2651)

#### Parameters

##### frame

`FrameStore`

#### Returns

[`ControlMap`](https://cartavis.org/carta-frontend/next/api/models/classes/ControlMap.md)

***

### getCursorInfo()

```ts
getCursorInfo(cursorPosImageSpace): object;
```

Defined in: [src/stores/Frame/FrameStore.ts:2573](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L2573)

#### Parameters

##### cursorPosImageSpace

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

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

Defined in: [src/stores/Frame/FrameStore.ts:870](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L870)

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

Defined in: [src/stores/Frame/FrameStore.ts:2532](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L2532)

Converts positions from WCS coordinates to image coordinates.
Note: This function is used by carta-python and must not be removed.

#### Parameters

##### wcsList

[`WCSPoint2D`](https://cartavis.org/carta-frontend/next/api/models/classes/WCSPoint2D.md)\[]

An array of positions in WCS coordinates.

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[]

An array of corresponding positions in image coordinates, one for each position. A position that cannot
be converted, such as one outside the projection, has NaN for x and y.

***

### getImageXValueFromArcsec()

```ts
getImageXValueFromArcsec(arcsecValue): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:2708](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L2708)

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

Defined in: [src/stores/Frame/FrameStore.ts:2715](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L2715)

#### Parameters

##### arcsecValue

`number`

#### Returns

`number`

***

### getIntensityConfig()

```ts
getIntensityConfig(polarization?): IntensityConfig;
```

Defined in: [src/stores/Frame/FrameStore.ts:844](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L844)

#### Parameters

##### polarization?

[`Polarizations`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/Polarizations.md)

#### Returns

[`IntensityConfig`](https://cartavis.org/carta-frontend/next/api/models/index.md#intensityconfig)

***

### getRegion()

```ts
getRegion(regionId): RegionStore | undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:2549](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L2549)

#### Parameters

##### regionId

`number`

#### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md) | `undefined`

***

### getRegionProperties()

```ts
getRegionProperties(regionId): string[];
```

Defined in: [src/stores/Frame/FrameStore.ts:2781](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L2781)

#### Parameters

##### regionId

`number`

#### Returns

`string`\[]

***

### getWCSFromImagePos()

```ts
getWCSFromImagePos(posList): (
  | WCSPoint2D
  | {
  x: null;
  y: null;
})[];
```

Defined in: [src/stores/Frame/FrameStore.ts:2545](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L2545)

Converts positions from image coordinates to WCS coordinates.
Note: This function is used by carta-python and must not be removed.

#### Parameters

##### posList

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[]

An array of positions in image coordinates.

#### Returns

(
\| [`WCSPoint2D`](https://cartavis.org/carta-frontend/next/api/models/classes/WCSPoint2D.md)
\| \{
`x`: `null`;
`y`: `null`;
})\[]

An array of corresponding positions in WCS coordinates, one for each position. A position that cannot
be converted, such as a pixel outside the sky of an all-sky image, a pixel that is not finite, or a pixel whose
world coordinate overflows, has null for x and y.

***

### getWcsSizeInArcsec()

```ts
getWcsSizeInArcsec(size): Point2D;
```

Defined in: [src/stores/Frame/FrameStore.ts:2701](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L2701)

#### Parameters

##### size

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

***

### incrementChannels()

```ts
incrementChannels(
   deltaChannel, 
   deltaStokes, 
   shouldWrap?
): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:3364](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L3364)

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

### refitZoom()

```ts
refitZoom(): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:3673](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L3673)

Fits the zoom again after the size of the view changes, to the same image as the last time. Keeps a zoom that was
set after the last fit. Does nothing for a matched image, because it follows its reference.

#### Returns

`void`

***

### refreshCursorInfo()

```ts
refreshCursorInfo(): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:2637](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L2637)

Formats the cursor position again, in the current system and number format.

#### Returns

`void`

***

### removeCatalogControlMap()

```ts
removeCatalogControlMap(frame): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:2691](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L2691)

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

Defined in: [src/stores/Frame/FrameStore.ts:2666](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L2666)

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

Defined in: [src/stores/Frame/FrameStore.ts:4090](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L4090)

#### Returns

`void`

***

### removePvImage()

```ts
removePvImage(): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:4117](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L4117)

#### Returns

`void`

***

### removeSecondaryRasterScalingImage()

```ts
removeSecondaryRasterScalingImage(frame): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:4080](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L4080)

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

Defined in: [src/stores/Frame/FrameStore.ts:3969](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L3969)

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

Defined in: [src/stores/Frame/FrameStore.ts:4046](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L4046)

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

Defined in: [src/stores/Frame/FrameStore.ts:4166](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L4166)

#### Returns

`void`

***

### resetMomentRequestState()

```ts
resetMomentRequestState(): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:4102](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L4102)

#### Returns

`void`

***

### resetPvRequestState()

```ts
resetPvRequestState(): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:4129](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L4129)

#### Returns

`void`

***

### setAnimationRange()

```ts
setAnimationRange(range): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:3682](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L3682)

#### Parameters

##### range

`NumberRange`

#### Returns

`void`

***

### setAxisZoom()

```ts
setAxisZoom(zoomX, zoomY): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:3396](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L3396)

#### Parameters

##### zoomX

`number`

##### zoomY

`number`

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

Defined in: [src/stores/Frame/FrameStore.ts:3492](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L3492)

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

enable spatial coordinates transform.

#### Returns

`boolean`

- true if offset center is setted succesfully

***

### setCenterWcs()

```ts
setCenterWcs(wcsX, wcsY): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:3523](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L3523)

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

Defined in: [src/stores/Frame/FrameStore.ts:3290](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L3290)

Sets the channel of the frame.

#### Parameters

##### channel

`number`

The channel index to set.

##### isRecursive?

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
   isRecursive
): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:3331](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L3331)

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

Whether to update channels of spectrally matched frames.

#### Returns

`void`

***

### setColorbarLabelCustomText()

```ts
setColorbarLabelCustomText(text): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:2643](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L2643)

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

Defined in: [src/stores/Frame/FrameStore.ts:3536](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L3536)

#### Parameters

##### posImageSpace

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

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

Defined in: [src/stores/Frame/FrameStore.ts:3565](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L3565)

#### Parameters

##### position

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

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

Defined in: [src/stores/Frame/FrameStore.ts:4150](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L4150)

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

Defined in: [src/stores/Frame/FrameStore.ts:4142](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L4142)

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

Defined in: [src/stores/Frame/FrameStore.ts:4146](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L4146)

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

Defined in: [src/stores/Frame/FrameStore.ts:4234](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L4234)

#### Parameters

##### frameInfo

[`FrameInfo`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/FrameInfo.md)

#### Returns

`void`

***

### setGeneratedPVRegionId()

```ts
setGeneratedPVRegionId(regionId): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:4134](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L4134)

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

Defined in: [src/stores/Frame/FrameStore.ts:4182](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L4182)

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

Defined in: [src/stores/Frame/FrameStore.ts:4094](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L4094)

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

Defined in: [src/stores/Frame/FrameStore.ts:4121](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L4121)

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

Defined in: [src/stores/Frame/FrameStore.ts:4138](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L4138)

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

Defined in: [src/stores/Frame/FrameStore.ts:2985](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L2985)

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

enable spatial coordinates transform.

#### Returns

`boolean`

- true if offset center is setted succesfully

***

### setOffsetCenterWcs()

```ts
setOffsetCenterWcs(wcsX, wcsY): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:3024](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L3024)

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

Defined in: [src/stores/Frame/FrameStore.ts:4174](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L4174)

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

Defined in: [src/stores/Frame/FrameStore.ts:4050](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L4050)

#### Parameters

##### frame

`FrameStore`

#### Returns

`void`

***

### setRestFrameEnabled()

```ts
setRestFrameEnabled(isEnabled): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:3183](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L3183)

#### Parameters

##### isEnabled

`boolean`

#### Returns

`void`

***

### setRestFrameRadialVelocity()

```ts
setRestFrameRadialVelocity(velocityKms): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:3219](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L3219)

#### Parameters

##### velocityKms

`number`

#### Returns

`void`

***

### setRestFrameRedshift()

```ts
setRestFrameRedshift(redshift): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:3191](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L3191)

#### Parameters

##### redshift

`number`

#### Returns

`void`

***

### setRestFrameShift()

```ts
setRestFrameShift(value): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:3226](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L3226)

#### Parameters

##### value

`number`

#### Returns

`boolean`

***

### setRestFrameShiftInputValid()

```ts
setRestFrameShiftInputValid(isValid): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:3212](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L3212)

#### Parameters

##### isValid

`boolean`

#### Returns

`void`

***

### setRestFrameShiftMode()

```ts
setRestFrameShiftMode(mode): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:3198](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L3198)

#### Parameters

##### mode

[`RestFrameShiftMode`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/RestFrameShiftMode.md)

#### Returns

`void`

***

### setRestFrameVelocityConvention()

```ts
setRestFrameVelocityConvention(convention): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:3205](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L3205)

#### Parameters

##### convention

[`VelocityConvention`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/VelocityConvention.md)

#### Returns

`void`

***

### setSkyRefIs()

```ts
setSkyRefIs(value): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:2903](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L2903)

Set the SkyRefIs mode (Origin or Pole) and re-create the offset frameset.

#### Parameters

##### value

[`SkyRefIs`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/SkyRefIs.md)

#### Returns

`void`

***

### setSpatialReference()

```ts
setSpatialReference(frame): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:3786](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L3786)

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

Defined in: [src/stores/Frame/FrameStore.ts:3136](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L3136)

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

Defined in: [src/stores/Frame/FrameStore.ts:3155](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L3155)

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

Defined in: [src/stores/Frame/FrameStore.ts:3129](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L3129)

#### Returns

`void`

***

### setSpectralReference()

```ts
setSpectralReference(frame): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:3974](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L3974)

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

Defined in: [src/stores/Frame/FrameStore.ts:3169](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L3169)

#### Parameters

##### spectralSystem

[`SpectralSystem`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/SpectralSystem.md)

##### shouldAlignSpectralSiblings?

`boolean` = `true`

#### Returns

`boolean`

***

### setStokes()

```ts
setStokes(polarization, isRecursive?): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:3300](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L3300)

Sets the Stokes parameter of the frame. Required for carta-python.
If the provided `polarization` value is not found in the frame, the function will return without making any changes.

#### Parameters

##### polarization

[`Polarizations`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/Polarizations.md)

The polarization value.

##### isRecursive?

`boolean` = `false`

Whether to update channels of spectrally matched frames.

#### Returns

`void`

***

### setStokesByIndex()

```ts
setStokesByIndex(polarizationIndex, isRecursive?): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:3314](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L3314)

Sets the Stokes parameter of the frame by the index.
If the provided `polarizationIndex` is not a valid index or exceeds the range, the function will return without making any changes.

#### Parameters

##### polarizationIndex

`number`

The index of the polarization value.

##### isRecursive?

`boolean` = `false`

Whether to update channels of spectrally matched frames.

#### Returns

`void`

***

### setStokesFiles()

```ts
setStokesFiles(stokesFiles): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:4107](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L4107)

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

Defined in: [src/stores/Frame/FrameStore.ts:2647](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L2647)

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

Defined in: [src/stores/Frame/FrameStore.ts:3383](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L3383)

#### Parameters

##### zoom

`number`

##### isAbsolute?

`boolean` = `false`

#### Returns

`void`

***

### setZoomAxis()

```ts
setZoomAxis(axis): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:3403](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L3403)

#### Parameters

##### axis

[`ZoomAxis`](https://cartavis.org/carta-frontend/next/api/stores/index.md#zoomaxis)

#### Returns

`void`

***

### startMoving()

```ts
startMoving(): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:3686](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L3686)

#### Returns

`void`

***

### toggleOffsetCoord()

```ts
toggleOffsetCoord(): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:2891](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L2891)

Toggle of the offset coordinates. This function initially sets the current view center (instead of the image center) as the offset center.
The offset coordinates stay off when that center is outside the sky.

#### Returns

`void`

***

### updateCursorRegion()

```ts
updateCursorRegion(pos): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:3574](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L3574)

#### Parameters

##### pos

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

#### Returns

`void`

***

### updateFromContourData()

```ts
updateFromContourData(contourImageData): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:3236](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L3236)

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

Defined in: [src/stores/Frame/FrameStore.ts:3275](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L3275)

#### Parameters

##### vectorOverlayData

`$Properties`

#### Returns

`void`

***

### updateOffsetCenter()

```ts
updateOffsetCenter(): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:2958](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L2958)

#### Returns

`void`

***

### updatePreviewData()

```ts
updatePreviewData(previewData): Generator<void, void, unknown>;
```

Defined in: [src/stores/Frame/FrameStore.ts:4189](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L4189)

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

Defined in: [src/stores/Frame/FrameStore.ts:4098](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L4098)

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

Defined in: [src/stores/Frame/FrameStore.ts:4125](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L4125)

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

Defined in: [src/stores/Frame/FrameStore.ts:1867](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L1867)

#### Parameters

##### formatStringX

`string` | `undefined`

##### formatStyingY

`string` | `undefined`

##### explicitSystem

[`SystemType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/SystemType.md) | `undefined`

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

Defined in: [src/stores/Frame/FrameStore.ts:3608](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L3608)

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

### zoomToPointAxis()

```ts
zoomToPointAxis(
   axis, 
   point, 
   zoom
): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:3417](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L3417)

#### Parameters

##### axis

`"x"` | `"y"`

##### point

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

##### zoom

`number`

#### Returns

`void`

***

### zoomToPointXY()

```ts
zoomToPointXY(
   x, 
   y, 
   zoomX, 
   zoomY
): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:3410](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L3410)

#### Parameters

##### x

`number`

##### y

`number`

##### zoomX

`number`

##### zoomY

`number`

#### Returns

`void`

***

### zoomToSizeX()

```ts
zoomToSizeX(x): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:3436](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L3436)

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

Defined in: [src/stores/Frame/FrameStore.ts:3451](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L3451)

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

Defined in: [src/stores/Frame/FrameStore.ts:3460](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L3460)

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

Defined in: [src/stores/Frame/FrameStore.ts:3475](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/Frame/FrameStore.ts#L3475)

#### Parameters

##### wcsY

`string`

#### Returns

`boolean`
