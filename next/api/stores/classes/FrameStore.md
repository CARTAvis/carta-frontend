> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: FrameStore

Defined in: [src/stores/Frame/FrameStore.ts:193](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L193)

## Constructors

### Constructor

```ts
new FrameStore(frameInfo, pvGeneratorWidget?): FrameStore;
```

Defined in: [src/stores/Frame/FrameStore.ts:1545](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L1545)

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

Defined in: [src/stores/Frame/FrameStore.ts:284](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L284)

***

### axisZoomLevel

```ts
axisZoomLevel: Point2D;
```

Defined in: [src/stores/Frame/FrameStore.ts:278](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L278)

***

### center

```ts
center: Point2D;
```

Defined in: [src/stores/Frame/FrameStore.ts:269](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L269)

View center in pixel coordinates

***

### channel

```ts
channel: number = 0;
```

Defined in: [src/stores/Frame/FrameStore.ts:281](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L281)

***

### channelMapInnerOverlayStore

```ts
readonly channelMapInnerOverlayStore: ChannelMapInnerOverlayStore;
```

Defined in: [src/stores/Frame/FrameStore.ts:231](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L231)

***

### channelMapOuterOverlayStore

```ts
readonly channelMapOuterOverlayStore: ChannelMapOuterOverlayStore;
```

Defined in: [src/stores/Frame/FrameStore.ts:230](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L230)

***

### channelSecondaryValues

```ts
channelSecondaryValues: number[] = [];
```

Defined in: [src/stores/Frame/FrameStore.ts:265](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L265)

***

### channelSelectionToken

```ts
channelSelectionToken: object = {};
```

Defined in: [src/stores/Frame/FrameStore.ts:332](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L332)

Identity token used to invalidate delayed channel input after a later selection.

***

### channelValues

```ts
channelValues: number[] = [];
```

Defined in: [src/stores/Frame/FrameStore.ts:264](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L264)

***

### colorbarLabelCustomText

```ts
colorbarLabelCustomText: string = "arbitrary units";
```

Defined in: [src/stores/Frame/FrameStore.ts:291](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L291)

***

### colorbarStore

```ts
readonly colorbarStore: ColorbarStore;
```

Defined in: [src/stores/Frame/FrameStore.ts:232](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L232)

***

### contourConfig

```ts
readonly contourConfig: ContourConfigStore;
```

Defined in: [src/stores/Frame/FrameStore.ts:244](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L244)

***

### contourStores

```ts
contourStores: Map<number, ContourStore>;
```

Defined in: [src/stores/Frame/FrameStore.ts:287](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L287)

***

### currentCompressionQuality

```ts
currentCompressionQuality: number = 100;
```

Defined in: [src/stores/Frame/FrameStore.ts:286](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L286)

***

### currentFrameView

```ts
currentFrameView: FrameView | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:285](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L285)

***

### cursorInfo

```ts
cursorInfo: CursorInfo | undefined = undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:274](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L274)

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

Defined in: [src/stores/Frame/FrameStore.ts:275](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L275)

***

### defaultColorbarLabelText

```ts
readonly defaultColorbarLabelText: string;
```

Defined in: [src/stores/Frame/FrameStore.ts:294](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L294)

The colorbar label text that the image starts with.

***

### defaultTitleText

```ts
readonly defaultTitleText: string;
```

Defined in: [src/stores/Frame/FrameStore.ts:296](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L296)

The title text that the image starts with.

***

### defaultWcsEpoch

```ts
readonly defaultWcsEpoch: string;
```

Defined in: [src/stores/Frame/FrameStore.ts:227](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L227)

***

### defaultWcsEquinox

```ts
readonly defaultWcsEquinox: string;
```

Defined in: [src/stores/Frame/FrameStore.ts:226](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L226)

***

### defaultWcsSystem

```ts
readonly defaultWcsSystem: SystemType;
```

Defined in: [src/stores/Frame/FrameStore.ts:225](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L225)

***

### fittingLog

```ts
fittingLog: string = "";
```

Defined in: [src/stores/Frame/FrameStore.ts:313](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L313)

***

### fittingModelImage

```ts
fittingModelImage: FrameStore | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:314](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L314)

***

### fittingResidualImage

```ts
fittingResidualImage: FrameStore | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:315](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L315)

***

### fittingResult

```ts
fittingResult: string = "";
```

Defined in: [src/stores/Frame/FrameStore.ts:311](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L311)

***

### fittingResultRegionParams

```ts
fittingResultRegionParams: object[] = [];
```

Defined in: [src/stores/Frame/FrameStore.ts:312](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L312)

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

Defined in: [src/stores/Frame/FrameStore.ts:228](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L228)

***

### frameRegionSet

```ts
readonly frameRegionSet: RegionSetStore;
```

Defined in: [src/stores/Frame/FrameStore.ts:252](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L252)

Regions owned by this image, including those hidden while spatially matched.

***

### generatedPVRegionId

```ts
generatedPVRegionId: number = 0;
```

Defined in: [src/stores/Frame/FrameStore.ts:310](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L310)

***

### generation

```ts
generation: ImageGeneration | undefined = undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:307](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L307)

How a moment, PV, HiPS or image fitting image was made, so that a workspace can make it again.

***

### hasAipsBeamSupport

```ts
hasAipsBeamSupport: boolean | undefined = undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:309](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L309)

Whether the backend opened the image with AIPS beam support. It is undefined for an image that is not opened from a file.

***

### intensityUnit

```ts
intensityUnit: string | undefined = undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:326](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L326)

***

### isCursorMoving

```ts
isCursorMoving: boolean = false;
```

Defined in: [src/stores/Frame/FrameStore.ts:276](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L276)

***

### isDisposed

```ts
isDisposed: boolean = false;
```

Defined in: [src/stores/Frame/FrameStore.ts:239](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L239)

***

### isMoving

```ts
isMoving: boolean = false;
```

Defined in: [src/stores/Frame/FrameStore.ts:288](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L288)

***

### isOffsetCoord

```ts
isOffsetCoord: boolean = false;
```

Defined in: [src/stores/Frame/FrameStore.ts:328](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L328)

***

### isRequestingMoments

```ts
isRequestingMoments: boolean = false;
```

Defined in: [src/stores/Frame/FrameStore.ts:317](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L317)

***

### isRequestingPV

```ts
isRequestingPV: boolean = false;
```

Defined in: [src/stores/Frame/FrameStore.ts:319](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L319)

***

### isRequestPVCancelling

```ts
isRequestPVCancelling: boolean = false;
```

Defined in: [src/stores/Frame/FrameStore.ts:321](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L321)

***

### isRestFrameEnabled

```ts
isRestFrameEnabled: boolean = false;
```

Defined in: [src/stores/Frame/FrameStore.ts:259](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L259)

***

### isRestFrameShiftInputValid

```ts
isRestFrameShiftInputValid: boolean = true;
```

Defined in: [src/stores/Frame/FrameStore.ts:263](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L263)

***

### isValidWcs

```ts
readonly isValidWcs: boolean = false;
```

Defined in: [src/stores/Frame/FrameStore.ts:224](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L224)

***

### isZooming

```ts
isZooming: boolean = false;
```

Defined in: [src/stores/Frame/FrameStore.ts:289](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L289)

***

### momentImages

```ts
momentImages: FrameStore[] = [];
```

Defined in: [src/stores/Frame/FrameStore.ts:304](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L304)

***

### offsetCenter

```ts
offsetCenter: Point2D | undefined = undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:273](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L273)

View center for the relative coordinate in pixel coordinates

***

### overlayBeamSettings

```ts
overlayBeamSettings: OverlayBeamStore;
```

Defined in: [src/stores/Frame/FrameStore.ts:297](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L297)

***

### overlayStore

```ts
readonly overlayStore: OverlayStore;
```

Defined in: [src/stores/Frame/FrameStore.ts:229](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L229)

***

### pixelUnitSizeArcsec

```ts
readonly pixelUnitSizeArcsec: Point2D | null;
```

Defined in: [src/stores/Frame/FrameStore.ts:205](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L205)

***

### pointShapeCache

```ts
pointShapeCache: PointAnnotationShape;
```

Defined in: [src/stores/Frame/FrameStore.ts:248](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L248)

***

### previewPVRasterData

```ts
previewPVRasterData: Float32Array;
```

Defined in: [src/stores/Frame/FrameStore.ts:325](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L325)

***

### pvImages

```ts
pvImages: FrameStore[] = [];
```

Defined in: [src/stores/Frame/FrameStore.ts:305](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L305)

***

### rasterScalingReference

```ts
rasterScalingReference: FrameStore | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:300](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L300)

***

### renderConfig

```ts
readonly renderConfig: RenderConfigStore;
```

Defined in: [src/stores/Frame/FrameStore.ts:243](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L243)

***

### requestingMomentsProgress

```ts
requestingMomentsProgress: number = 0;
```

Defined in: [src/stores/Frame/FrameStore.ts:318](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L318)

***

### requestingPVProgress

```ts
requestingPVProgress: number = 0;
```

Defined in: [src/stores/Frame/FrameStore.ts:320](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L320)

***

### requiredChannel

```ts
requiredChannel: number = 0;
```

Defined in: [src/stores/Frame/FrameStore.ts:283](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L283)

***

### requiredFrameViewForRegionRender

```ts
requiredFrameViewForRegionRender: FrameView;
```

Defined in: [src/stores/Frame/FrameStore.ts:218](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L218)

***

### requiredStokes

```ts
requiredStokes: number = 0;
```

Defined in: [src/stores/Frame/FrameStore.ts:282](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L282)

***

### restFrameRedshift

```ts
restFrameRedshift: number = 0;
```

Defined in: [src/stores/Frame/FrameStore.ts:260](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L260)

***

### restFrameShiftMode

```ts
restFrameShiftMode: RestFrameShiftMode = PreferenceStore.Instance.imageViewRestFrameShiftMode;
```

Defined in: [src/stores/Frame/FrameStore.ts:261](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L261)

***

### restFrameVelocityConvention

```ts
restFrameVelocityConvention: VelocityConvention = PreferenceStore.Instance.imageViewRestFrameVelocityConvention;
```

Defined in: [src/stores/Frame/FrameStore.ts:262](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L262)

***

### restFreqStore

```ts
restFreqStore: RestFreqStore;
```

Defined in: [src/stores/Frame/FrameStore.ts:241](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L241)

***

### secondaryRasterScalingImages

```ts
secondaryRasterScalingImages: FrameStore[] = [];
```

Defined in: [src/stores/Frame/FrameStore.ts:303](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L303)

***

### secondarySpatialImages

```ts
secondarySpatialImages: FrameStore[] = [];
```

Defined in: [src/stores/Frame/FrameStore.ts:301](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L301)

***

### secondarySpectralImages

```ts
secondarySpectralImages: FrameStore[] = [];
```

Defined in: [src/stores/Frame/FrameStore.ts:302](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L302)

***

### skyRefIs

```ts
skyRefIs: SkyRefIs = SkyRefIs.Origin;
```

Defined in: [src/stores/Frame/FrameStore.ts:329](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L329)

***

### spatialReference

```ts
spatialReference: FrameStore | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:298](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L298)

***

### spatialTransformAST

```ts
spatialTransformAST: any = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:236](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L236)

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

Defined in: [src/stores/Frame/FrameStore.ts:234](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L234)

***

### spectralReference

```ts
spectralReference: FrameStore | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:299](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L299)

***

### spectralSystem

```ts
spectralSystem: SpectralSystem | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:258](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L258)

***

### spectralSystemsSupported

```ts
spectralSystemsSupported: SpectralSystem[] | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:235](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L235)

***

### spectralType

```ts
spectralType: SpectralType | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:254](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L254)

***

### spectralTypeSecondary

```ts
spectralTypeSecondary: SpectralType | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:256](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L256)

***

### spectralUnit

```ts
spectralUnit: SpectralUnit | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:255](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L255)

***

### spectralUnitSecondary

```ts
spectralUnitSecondary: SpectralUnit | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:257](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L257)

***

### stokes

```ts
stokes: number = 0;
```

Defined in: [src/stores/Frame/FrameStore.ts:280](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L280)

***

### stokesFiles

```ts
stokesFiles: StokesFile[] = [];
```

Defined in: [src/stores/Frame/FrameStore.ts:323](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L323)

***

### titleCustomText

```ts
titleCustomText: string = "";
```

Defined in: [src/stores/Frame/FrameStore.ts:292](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L292)

***

### updatePreviewDataGenerator

```ts
updatePreviewDataGenerator: Generator;
```

Defined in: [src/stores/Frame/FrameStore.ts:4197](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L4197)

***

### vectorOverlayConfig

```ts
readonly vectorOverlayConfig: VectorOverlayConfigStore;
```

Defined in: [src/stores/Frame/FrameStore.ts:245](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L245)

***

### vectorOverlayStore

```ts
readonly vectorOverlayStore: VectorOverlayStore;
```

Defined in: [src/stores/Frame/FrameStore.ts:246](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L246)

***

### wcsInfo

```ts
wcsInfo: FrameSet;
```

Defined in: [src/stores/Frame/FrameStore.ts:220](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L220)

***

### wcsInfo3D

```ts
readonly wcsInfo3D: FrameSet;
```

Defined in: [src/stores/Frame/FrameStore.ts:223](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L223)

***

### wcsInfoForTransformation

```ts
readonly wcsInfoForTransformation: FrameSet;
```

Defined in: [src/stores/Frame/FrameStore.ts:221](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L221)

***

### wcsInfoOffset

```ts
wcsInfoOffset: any = undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:222](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L222)

***

### zoomAxis

```ts
zoomAxis: ZoomAxis = "x";
```

Defined in: [src/stores/Frame/FrameStore.ts:279](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L279)

***

### zoomLevel

```ts
zoomLevel: number = 1;
```

Defined in: [src/stores/Frame/FrameStore.ts:277](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L277)

## Accessors

### aspectRatio

#### Get Signature

```ts
get aspectRatio(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:378](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L378)

##### Returns

`number`

***

### beamAllChannels

#### Get Signature

```ts
get beamAllChannels(): $Properties[];
```

Defined in: [src/stores/Frame/FrameStore.ts:657](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L657)

##### Returns

`$Properties`\[]

***

### beamProperties

#### Get Signature

```ts
get beamProperties(): BeamProperties | null;
```

Defined in: [src/stores/Frame/FrameStore.ts:621](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L621)

##### Returns

`BeamProperties` | `null`

***

### centerMovement

#### Get Signature

```ts
get centerMovement(): Point2D;
```

Defined in: [src/stores/Frame/FrameStore.ts:346](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L346)

##### Returns

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

***

### centerWCS

#### Get Signature

```ts
get centerWCS(): WCSPoint2D | null;
```

Defined in: [src/stores/Frame/FrameStore.ts:1504](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L1504)

##### Returns

[`WCSPoint2D`](https://cartavis.org/carta-frontend/next/api/models/classes/WCSPoint2D.md) | `null`

***

### channelInfo

#### Get Signature

```ts
get channelInfo(): ChannelInfo | undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:710](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L710)

##### Returns

[`ChannelInfo`](https://cartavis.org/carta-frontend/next/api/models/interfaces/ChannelInfo.md) | `undefined`

***

### channelType

#### Get Signature

```ts
get channelType(): string;
```

Defined in: [src/stores/Frame/FrameStore.ts:992](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L992)

##### Returns

`string`

***

### channelValueBounds

#### Get Signature

```ts
get channelValueBounds(): any;
```

Defined in: [src/stores/Frame/FrameStore.ts:1303](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L1303)

##### Returns

`any`

***

### contourProgress

#### Get Signature

```ts
get contourProgress(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:1378](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L1378)

##### Returns

`number`

***

### coordinateOptions

#### Get Signature

```ts
get coordinateOptions(): object[];
```

Defined in: [src/stores/Frame/FrameStore.ts:1472](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L1472)

##### Returns

`object`\[]

***

### coordinateOptionsZ

#### Get Signature

```ts
get coordinateOptionsZ(): object[];
```

Defined in: [src/stores/Frame/FrameStore.ts:1478](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L1478)

##### Returns

`object`\[]

***

### defaultZoomAxis

#### Get Signature

```ts
get defaultZoomAxis(): ZoomAxis;
```

Defined in: [src/stores/Frame/FrameStore.ts:818](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L818)

##### Returns

[`ZoomAxis`](https://cartavis.org/carta-frontend/next/api/stores/index.md#zoomaxis)

***

### depthAxisInfo

#### Get Signature

```ts
get depthAxisInfo(): string;
```

Defined in: [src/stores/Frame/FrameStore.ts:1086](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L1086)

##### Returns

`string`

***

### depthNumber

#### Get Signature

```ts
get depthNumber(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:940](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L940)

##### Returns

`number`

***

### dimension

#### Get Signature

```ts
get dimension(): string;
```

Defined in: [src/stores/Frame/FrameStore.ts:945](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L945)

##### Returns

`string`

***

### dirX

#### Get Signature

```ts
get dirX(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:962](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L962)

##### Returns

`number`

***

### dirXLabel

#### Get Signature

```ts
get dirXLabel(): string;
```

Defined in: [src/stores/Frame/FrameStore.ts:1053](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L1053)

##### Returns

`string`

***

### dirXNumber

#### Get Signature

```ts
get dirXNumber(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:920](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L920)

##### Returns

`number`

***

### dirY

#### Get Signature

```ts
get dirY(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:967](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L967)

##### Returns

`number`

***

### dirYLabel

#### Get Signature

```ts
get dirYLabel(): string;
```

Defined in: [src/stores/Frame/FrameStore.ts:1057](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L1057)

##### Returns

`string`

***

### dirYNumber

#### Get Signature

```ts
get dirYNumber(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:925](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L925)

##### Returns

`number`

***

### dynamicLayout

#### Get Signature

```ts
get dynamicLayout(): object;
```

Defined in: [src/stores/Frame/FrameStore.ts:1535](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L1535)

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

Defined in: [src/stores/Frame/FrameStore.ts:1213](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L1213)

##### Returns

`number`

***

### effectiveZoomLevel

#### Get Signature

```ts
get effectiveZoomLevel(): Point2D;
```

Defined in: [src/stores/Frame/FrameStore.ts:354](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L354)

##### Returns

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

***

### filename

#### Get Signature

```ts
get filename(): string;
```

Defined in: [src/stores/Frame/FrameStore.ts:334](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L334)

##### Returns

`string`

***

### fovSize

#### Get Signature

```ts
get fovSize(): Point2D;
```

Defined in: [src/stores/Frame/FrameStore.ts:505](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L505)

##### Returns

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

***

### fovSizeWCS

#### Get Signature

```ts
get fovSizeWCS(): WCSPoint2D;
```

Defined in: [src/stores/Frame/FrameStore.ts:509](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L509)

##### Returns

[`WCSPoint2D`](https://cartavis.org/carta-frontend/next/api/models/classes/WCSPoint2D.md)

***

### hasLinearStokes

#### Get Signature

```ts
get hasLinearStokes(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1426](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L1426)

##### Returns

`boolean`

***

### hasSharedRegions

#### Get Signature

```ts
get hasSharedRegions(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:366](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L366)

##### Returns

`boolean`

***

### hasSquarePixels

#### Get Signature

```ts
get hasSquarePixels(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:398](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L398)

##### Returns

`boolean`

***

### hasStokes

#### Get Signature

```ts
get hasStokes(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1295](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L1295)

##### Returns

`boolean`

***

### hasVisibleBeam

#### Get Signature

```ts
get hasVisibleBeam(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:706](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L706)

##### Returns

`boolean`

***

### headerRestFreq

#### Get Signature

```ts
get headerRestFreq(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:1500](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L1500)

##### Returns

`number`

***

### headerUnit

#### Get Signature

```ts
get headerUnit(): string | undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:590](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L590)

##### Returns

`string` | `undefined`

***

### id

#### Get Signature

```ts
get id(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:342](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L342)

The unique identifier of the frame.

##### Returns

`number`

***

### intensityConfig

#### Get Signature

```ts
get intensityConfig(): IntensityConfig;
```

Defined in: [src/stores/Frame/FrameStore.ts:841](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L841)

##### Returns

[`IntensityConfig`](https://cartavis.org/carta-frontend/next/api/models/index.md#intensityconfig)

***

### isAxisZoomable

#### Get Signature

```ts
get isAxisZoomable(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:350](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L350)

##### Returns

`boolean`

***

### isCoordChannel

#### Get Signature

```ts
get isCoordChannel(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1254](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L1254)

##### Returns

`boolean`

***

### isCoordChannelSecondary

#### Get Signature

```ts
get isCoordChannelSecondary(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1258](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L1258)

##### Returns

`boolean`

***

### isCoordVelocity

#### Get Signature

```ts
get isCoordVelocity(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1262](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L1262)

##### Returns

`boolean`

***

### isCursorValueCurrent

#### Get Signature

```ts
get isCursorValueCurrent(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1345](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L1345)

##### Returns

`boolean`

***

### isNormalImage

#### Get Signature

```ts
get isNormalImage(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:394](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L394)

##### Returns

`boolean`

***

### isPreview

#### Get Signature

```ts
get isPreview(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1517](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L1517)

##### Returns

`boolean`

***

### isPVImage

#### Get Signature

```ts
get isPVImage(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:803](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L803)

##### Returns

`boolean`

***

### isRenderable

#### Get Signature

```ts
get isRenderable(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:586](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L586)

##### Returns

`boolean`

***

### isRestFrameActive

#### Get Signature

```ts
get isRestFrameActive(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1209](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L1209)

##### Returns

`boolean`

***

### isRestFrameSupported

#### Get Signature

```ts
get isRestFrameSupported(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1205](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L1205)

##### Returns

`boolean`

***

### isRestFreqEditable

#### Get Signature

```ts
get isRestFreqEditable(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1247](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L1247)

##### Returns

`boolean`

***

### isSecondarySpectralPropsEqual

#### Get Signature

```ts
get isSecondarySpectralPropsEqual(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1236](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L1236)

##### Returns

`boolean`

***

### isSpectralAxisNonlinear

#### Get Signature

```ts
get isSpectralAxisNonlinear(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1194](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L1194)

##### Returns

`boolean`

***

### isSpectralChannel

#### Get Signature

```ts
get isSpectralChannel(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:988](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L988)

##### Returns

`boolean`

***

### isSpectralCoordinateConvertible

#### Get Signature

```ts
get isSpectralCoordinateConvertible(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1180](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L1180)

##### Returns

`boolean`

***

### isSpectralPropsEqual

#### Get Signature

```ts
get isSpectralPropsEqual(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1225](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L1225)

##### Returns

`boolean`

***

### isSpectralSystemConvertible

#### Get Signature

```ts
get isSpectralSystemConvertible(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1187](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L1187)

##### Returns

`boolean`

***

### isStretchedToView

#### Get Signature

```ts
get isStretchedToView(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:390](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L390)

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

Defined in: [src/stores/Frame/FrameStore.ts:984](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L984)

##### Returns

`boolean`

***

### isUVImage

#### Get Signature

```ts
get isUVImage(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1126](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L1126)

##### Returns

`boolean`

***

### isXY

#### Get Signature

```ts
get isXY(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:976](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L976)

##### Returns

`boolean`

***

### isYX

#### Get Signature

```ts
get isYX(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:980](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L980)

##### Returns

`boolean`

***

### maxMip

#### Get Signature

```ts
get maxMip(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:370](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L370)

##### Returns

`number`

***

### nativeSpectralCoordinate

#### Get Signature

```ts
get nativeSpectralCoordinate(): string | undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:1266](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L1266)

##### Returns

`string` | `undefined`

***

### numChannels

#### Get Signature

```ts
get numChannels(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:1299](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L1299)

##### Returns

`number`

***

### obsTimeMjdUtc

#### Get Signature

```ts
get obsTimeMjdUtc(): number | undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:1029](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L1029)

##### Returns

`number` | `undefined`

***

### offsetCenterWCS

#### Get Signature

```ts
get offsetCenterWCS(): WCSPoint2D;
```

Defined in: [src/stores/Frame/FrameStore.ts:2965](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L2965)

##### Returns

[`WCSPoint2D`](https://cartavis.org/carta-frontend/next/api/models/classes/WCSPoint2D.md)

***

### polarizationInfo

#### Get Signature

```ts
get polarizationInfo(): string[];
```

Defined in: [src/stores/Frame/FrameStore.ts:1466](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L1466)

##### Returns

`string`\[]

***

### polarizations

#### Get Signature

```ts
get polarizations(): Polarizations[];
```

Defined in: [src/stores/Frame/FrameStore.ts:1440](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L1440)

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

Defined in: [src/stores/Frame/FrameStore.ts:1521](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L1521)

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

Defined in: [src/stores/Frame/FrameStore.ts:358](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L358)

##### Returns

[`RegionSetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionSetStore.md)

***

### renderConfigSiblings

#### Get Signature

```ts
get renderConfigSiblings(): FrameStore[];
```

Defined in: [src/stores/Frame/FrameStore.ts:1334](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L1334)

##### Returns

`FrameStore`\[]

***

### renderedAxesNumbers

#### Get Signature

```ts
get renderedAxesNumbers(): [number, number];
```

Defined in: [src/stores/Frame/FrameStore.ts:950](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L950)

##### Returns

\[`number`, `number`]

***

### renderHeight

#### Get Signature

```ts
get renderHeight(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:582](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L582)

##### Returns

`number`

***

### renderWidth

#### Get Signature

```ts
get renderWidth(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:578](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L578)

##### Returns

`number`

***

### requiredFrameView

#### Get Signature

```ts
get requiredFrameView(): FrameView;
```

Defined in: [src/stores/Frame/FrameStore.ts:426](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L426)

##### Returns

[`FrameView`](https://cartavis.org/carta-frontend/next/api/models/interfaces/FrameView.md)

***

### requiredPolarization

#### Get Signature

```ts
get requiredPolarization(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:1484](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L1484)

##### Returns

`number`

***

### requiredPolarizationIndex

#### Get Signature

```ts
get requiredPolarizationIndex(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:1492](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L1492)

##### Returns

`number`

***

### requiredPolarizationInfo

#### Get Signature

```ts
get requiredPolarizationInfo(): string;
```

Defined in: [src/stores/Frame/FrameStore.ts:1488](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L1488)

##### Returns

`string`

***

### requiredTiles

#### Get Signature

```ts
get requiredTiles(): [TileCoordinate[], Point2D];
```

Defined in: [src/stores/Frame/FrameStore.ts:484](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L484)

##### Returns

\[[`TileCoordinate`](https://cartavis.org/carta-frontend/next/api/models/classes/TileCoordinate.md)\[], [`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)]

***

### requiredUnit

#### Get Signature

```ts
get requiredUnit(): string | undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:604](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L604)

##### Returns

`string` | `undefined`

***

### restFrameFactor

#### Get Signature

```ts
get restFrameFactor(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:1217](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L1217)

##### Returns

`number`

***

### restFrameRadialVelocity

#### Get Signature

```ts
get restFrameRadialVelocity(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:1221](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L1221)

##### Returns

`number`

***

### shouldShowBeamForAllChannels

#### Get Signature

```ts
get shouldShowBeamForAllChannels(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:617](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L617)

##### Returns

`boolean`

***

### spatialSiblings

#### Get Signature

```ts
get spatialSiblings(): FrameStore[];
```

Defined in: [src/stores/Frame/FrameStore.ts:1323](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L1323)

##### Returns

`FrameStore`\[]

***

### spatialTransform

#### Get Signature

```ts
get spatialTransform(): Transform2D | null;
```

Defined in: [src/stores/Frame/FrameStore.ts:528](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L528)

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

Defined in: [src/stores/Frame/FrameStore.ts:972](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L972)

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

Defined in: [src/stores/Frame/FrameStore.ts:1144](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L1144)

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

Defined in: [src/stores/Frame/FrameStore.ts:1270](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L1270)

##### Returns

`string`

***

### spectralCoordinateSecondary

#### Get Signature

```ts
get spectralCoordinateSecondary(): string;
```

Defined in: [src/stores/Frame/FrameStore.ts:1274](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L1274)

##### Returns

`string`

***

### spectralInfo

#### Get Signature

```ts
get spectralInfo(): SpectralInfo;
```

Defined in: [src/stores/Frame/FrameStore.ts:776](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L776)

##### Returns

[`SpectralInfo`](https://cartavis.org/carta-frontend/next/api/models/interfaces/SpectralInfo.md)

***

### spectralLabel

#### Get Signature

```ts
get spectralLabel(): string | undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:1278](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L1278)

##### Returns

`string` | `undefined`

***

### spectralNumber

#### Get Signature

```ts
get spectralNumber(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:930](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L930)

##### Returns

`number`

***

### spectralSiblings

#### Get Signature

```ts
get spectralSiblings(): FrameStore[];
```

Defined in: [src/stores/Frame/FrameStore.ts:1312](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L1312)

##### Returns

`FrameStore`\[]

***

### spectralUnitStr

#### Get Signature

```ts
get spectralUnitStr(): string;
```

Defined in: [src/stores/Frame/FrameStore.ts:1287](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L1287)

##### Returns

`string`

***

### stokesInfo

#### Get Signature

```ts
get stokesInfo(): string[];
```

Defined in: [src/stores/Frame/FrameStore.ts:1433](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L1433)

##### Returns

`string`\[]

***

### stokesNumber

#### Get Signature

```ts
get stokesNumber(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:935](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L935)

##### Returns

`number`

***

### stokesOptions

#### Get Signature

```ts
get stokesOptions(): object[];
```

Defined in: [src/stores/Frame/FrameStore.ts:1399](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L1399)

##### Returns

`object`\[]

***

### transformedWcsInfo

#### Get Signature

```ts
get transformedWcsInfo(): any;
```

Defined in: [src/stores/Frame/FrameStore.ts:546](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L546)

##### Returns

`any`

***

### unitFrameView

#### Get Signature

```ts
get unitFrameView(): FrameView;
```

Defined in: [src/stores/Frame/FrameStore.ts:406](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L406)

##### Returns

[`FrameView`](https://cartavis.org/carta-frontend/next/api/models/interfaces/FrameView.md)

***

### uvAxis

#### Get Signature

```ts
get uvAxis(): number | undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:1130](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L1130)

##### Returns

`number` | `undefined`

## Methods

### addFittingModelImage()

```ts
addFittingModelImage(frame): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:4165](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L4165)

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

Defined in: [src/stores/Frame/FrameStore.ts:4171](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L4171)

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

Defined in: [src/stores/Frame/FrameStore.ts:4095](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L4095)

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

Defined in: [src/stores/Frame/FrameStore.ts:4122](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L4122)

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

Defined in: [src/stores/Frame/FrameStore.ts:4085](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L4085)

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

Defined in: [src/stores/Frame/FrameStore.ts:3974](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L3974)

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

Defined in: [src/stores/Frame/FrameStore.ts:4051](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L4051)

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

Defined in: [src/stores/Frame/FrameStore.ts:3696](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L3696)

#### Returns

`void`

***

### applyPVWcsSettings()

```ts
applyPVWcsSettings(): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:2094](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L2094)

#### Returns

`void`

***

### applyVectorOverlay()

```ts
applyVectorOverlay(): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:3739](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L3739)

#### Returns

`void`

***

### clearContours()

```ts
clearContours(shouldUpdateBackend?): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:3724](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L3724)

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

Defined in: [src/stores/Frame/FrameStore.ts:4078](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L4078)

#### Returns

`void`

***

### clearSpatialReference()

```ts
clearSpatialReference(shouldMoveRegions?): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:3915](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L3915)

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

Defined in: [src/stores/Frame/FrameStore.ts:4039](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L4039)

#### Returns

`void`

***

### clearVectorOverlay()

```ts
clearVectorOverlay(shouldUpdateBackend?): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:3773](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L3773)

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

Defined in: [src/stores/Frame/FrameStore.ts:2558](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L2558)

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

Defined in: [src/stores/Frame/FrameStore.ts:2562](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L2562)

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

Defined in: [src/stores/Frame/FrameStore.ts:1999](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L1999)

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

Defined in: [src/stores/Frame/FrameStore.ts:1980](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L1980)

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

Defined in: [src/stores/Frame/FrameStore.ts:2566](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L2566)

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

Defined in: [src/stores/Frame/FrameStore.ts:2570](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L2570)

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

Defined in: [src/stores/Frame/FrameStore.ts:2554](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L2554)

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

Defined in: [src/stores/Frame/FrameStore.ts:1844](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L1844)

#### Returns

`void`

***

### endMoving()

```ts
endMoving(): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:3692](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L3692)

#### Returns

`void`

***

### findChannelIndexByValue()

```ts
findChannelIndexByValue(x): number | undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:2723](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L2723)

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

Defined in: [src/stores/Frame/FrameStore.ts:2733](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L2733)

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

Defined in: [src/stores/Frame/FrameStore.ts:2758](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L2758)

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

Defined in: [src/stores/Frame/FrameStore.ts:3629](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L3629)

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

Defined in: [src/stores/Frame/FrameStore.ts:2810](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L2810)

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

Defined in: [src/stores/Frame/FrameStore.ts:625](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L625)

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

Defined in: [src/stores/Frame/FrameStore.ts:2677](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L2677)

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

Defined in: [src/stores/Frame/FrameStore.ts:2652](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L2652)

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

Defined in: [src/stores/Frame/FrameStore.ts:2574](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L2574)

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

Defined in: [src/stores/Frame/FrameStore.ts:871](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L871)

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

Defined in: [src/stores/Frame/FrameStore.ts:2533](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L2533)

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

Defined in: [src/stores/Frame/FrameStore.ts:2709](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L2709)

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

Defined in: [src/stores/Frame/FrameStore.ts:2716](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L2716)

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

Defined in: [src/stores/Frame/FrameStore.ts:845](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L845)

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

Defined in: [src/stores/Frame/FrameStore.ts:2550](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L2550)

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

Defined in: [src/stores/Frame/FrameStore.ts:2782](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L2782)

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

Defined in: [src/stores/Frame/FrameStore.ts:2546](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L2546)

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

Defined in: [src/stores/Frame/FrameStore.ts:2702](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L2702)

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

Defined in: [src/stores/Frame/FrameStore.ts:3366](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L3366)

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

Defined in: [src/stores/Frame/FrameStore.ts:3675](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L3675)

Fits the zoom again after the size of the view changes, to the same image as the last time. Keeps a zoom that was
set after the last fit. Does nothing for a matched image, because it follows its reference.

#### Returns

`void`

***

### refreshCursorInfo()

```ts
refreshCursorInfo(): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:2638](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L2638)

Formats the cursor position again, in the current system and number format.

#### Returns

`void`

***

### removeCatalogControlMap()

```ts
removeCatalogControlMap(frame): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:2692](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L2692)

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

Defined in: [src/stores/Frame/FrameStore.ts:2667](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L2667)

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

Defined in: [src/stores/Frame/FrameStore.ts:4101](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L4101)

#### Returns

`void`

***

### removePvImage()

```ts
removePvImage(): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:4128](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L4128)

#### Returns

`void`

***

### removeSecondaryRasterScalingImage()

```ts
removeSecondaryRasterScalingImage(frame): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:4091](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L4091)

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

Defined in: [src/stores/Frame/FrameStore.ts:3980](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L3980)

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

Defined in: [src/stores/Frame/FrameStore.ts:4057](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L4057)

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

Defined in: [src/stores/Frame/FrameStore.ts:4177](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L4177)

#### Returns

`void`

***

### resetMomentRequestState()

```ts
resetMomentRequestState(): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:4113](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L4113)

#### Returns

`void`

***

### resetPvRequestState()

```ts
resetPvRequestState(): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:4140](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L4140)

#### Returns

`void`

***

### setAnimationRange()

```ts
setAnimationRange(range): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:3684](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L3684)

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

Defined in: [src/stores/Frame/FrameStore.ts:3398](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L3398)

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

Defined in: [src/stores/Frame/FrameStore.ts:3494](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L3494)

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

Defined in: [src/stores/Frame/FrameStore.ts:3525](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L3525)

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

Defined in: [src/stores/Frame/FrameStore.ts:3292](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L3292)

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

Defined in: [src/stores/Frame/FrameStore.ts:3333](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L3333)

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

Defined in: [src/stores/Frame/FrameStore.ts:2644](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L2644)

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

Defined in: [src/stores/Frame/FrameStore.ts:3538](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L3538)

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

Defined in: [src/stores/Frame/FrameStore.ts:3567](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L3567)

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

Defined in: [src/stores/Frame/FrameStore.ts:4161](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L4161)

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

Defined in: [src/stores/Frame/FrameStore.ts:4153](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L4153)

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

Defined in: [src/stores/Frame/FrameStore.ts:4157](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L4157)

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

Defined in: [src/stores/Frame/FrameStore.ts:4245](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L4245)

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

Defined in: [src/stores/Frame/FrameStore.ts:4145](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L4145)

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

Defined in: [src/stores/Frame/FrameStore.ts:4193](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L4193)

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

Defined in: [src/stores/Frame/FrameStore.ts:4105](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L4105)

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

Defined in: [src/stores/Frame/FrameStore.ts:4132](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L4132)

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

Defined in: [src/stores/Frame/FrameStore.ts:4149](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L4149)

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

Defined in: [src/stores/Frame/FrameStore.ts:2986](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L2986)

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

Defined in: [src/stores/Frame/FrameStore.ts:3025](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L3025)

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

Defined in: [src/stores/Frame/FrameStore.ts:4185](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L4185)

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

Defined in: [src/stores/Frame/FrameStore.ts:4061](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L4061)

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

Defined in: [src/stores/Frame/FrameStore.ts:3184](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L3184)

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

Defined in: [src/stores/Frame/FrameStore.ts:3220](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L3220)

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

Defined in: [src/stores/Frame/FrameStore.ts:3192](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L3192)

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

Defined in: [src/stores/Frame/FrameStore.ts:3227](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L3227)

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

Defined in: [src/stores/Frame/FrameStore.ts:3213](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L3213)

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

Defined in: [src/stores/Frame/FrameStore.ts:3199](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L3199)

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

Defined in: [src/stores/Frame/FrameStore.ts:3206](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L3206)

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

Defined in: [src/stores/Frame/FrameStore.ts:2904](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L2904)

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

Defined in: [src/stores/Frame/FrameStore.ts:3791](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L3791)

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

Defined in: [src/stores/Frame/FrameStore.ts:3137](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L3137)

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

Defined in: [src/stores/Frame/FrameStore.ts:3156](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L3156)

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

Defined in: [src/stores/Frame/FrameStore.ts:3130](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L3130)

#### Returns

`void`

***

### setSpectralReference()

```ts
setSpectralReference(frame): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:3985](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L3985)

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

Defined in: [src/stores/Frame/FrameStore.ts:3170](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L3170)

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

Defined in: [src/stores/Frame/FrameStore.ts:3302](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L3302)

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

Defined in: [src/stores/Frame/FrameStore.ts:3316](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L3316)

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

Defined in: [src/stores/Frame/FrameStore.ts:4118](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L4118)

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

Defined in: [src/stores/Frame/FrameStore.ts:2648](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L2648)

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

Defined in: [src/stores/Frame/FrameStore.ts:3385](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L3385)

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

Defined in: [src/stores/Frame/FrameStore.ts:3405](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L3405)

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

Defined in: [src/stores/Frame/FrameStore.ts:3688](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L3688)

#### Returns

`void`

***

### toggleOffsetCoord()

```ts
toggleOffsetCoord(): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:2892](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L2892)

Toggle of the offset coordinates. This function initially sets the current view center (instead of the image center) as the offset center.
The offset coordinates stay off when that center is outside the sky.

#### Returns

`void`

***

### updateCursorRegion()

```ts
updateCursorRegion(pos): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:3576](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L3576)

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

Defined in: [src/stores/Frame/FrameStore.ts:3237](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L3237)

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

Defined in: [src/stores/Frame/FrameStore.ts:3276](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L3276)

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

Defined in: [src/stores/Frame/FrameStore.ts:2959](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L2959)

#### Returns

`void`

***

### updatePreviewData()

```ts
updatePreviewData(previewData): Generator<void, void, unknown>;
```

Defined in: [src/stores/Frame/FrameStore.ts:4200](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L4200)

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

Defined in: [src/stores/Frame/FrameStore.ts:4109](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L4109)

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

Defined in: [src/stores/Frame/FrameStore.ts:4136](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L4136)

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

Defined in: [src/stores/Frame/FrameStore.ts:1868](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L1868)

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

Defined in: [src/stores/Frame/FrameStore.ts:3610](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L3610)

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

Defined in: [src/stores/Frame/FrameStore.ts:3419](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L3419)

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

Defined in: [src/stores/Frame/FrameStore.ts:3412](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L3412)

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

Defined in: [src/stores/Frame/FrameStore.ts:3438](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L3438)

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

Defined in: [src/stores/Frame/FrameStore.ts:3453](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L3453)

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

Defined in: [src/stores/Frame/FrameStore.ts:3462](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L3462)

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

Defined in: [src/stores/Frame/FrameStore.ts:3477](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/Frame/FrameStore.ts#L3477)

#### Parameters

##### wcsY

`string`

#### Returns

`boolean`
