> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: FrameStore

Defined in: [src/stores/Frame/FrameStore.ts:191](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L191)

## Constructors

### Constructor

```ts
new FrameStore(frameInfo, pvGeneratorWidget?): FrameStore;
```

Defined in: [src/stores/Frame/FrameStore.ts:1522](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L1522)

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

Defined in: [src/stores/Frame/FrameStore.ts:281](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L281)

***

### axisZoomLevel

```ts
axisZoomLevel: Point2D;
```

Defined in: [src/stores/Frame/FrameStore.ts:275](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L275)

***

### center

```ts
center: Point2D;
```

Defined in: [src/stores/Frame/FrameStore.ts:266](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L266)

View center in pixel coordinates

***

### channel

```ts
channel: number = 0;
```

Defined in: [src/stores/Frame/FrameStore.ts:278](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L278)

***

### channelMapInnerOverlayStore

```ts
readonly channelMapInnerOverlayStore: ChannelMapInnerOverlayStore;
```

Defined in: [src/stores/Frame/FrameStore.ts:229](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L229)

***

### channelMapOuterOverlayStore

```ts
readonly channelMapOuterOverlayStore: ChannelMapOuterOverlayStore;
```

Defined in: [src/stores/Frame/FrameStore.ts:228](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L228)

***

### channelSecondaryValues

```ts
channelSecondaryValues: number[] = [];
```

Defined in: [src/stores/Frame/FrameStore.ts:262](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L262)

***

### channelSelectionToken

```ts
channelSelectionToken: object = {};
```

Defined in: [src/stores/Frame/FrameStore.ts:329](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L329)

Identity token used to invalidate delayed channel input after a later selection.

***

### channelValues

```ts
channelValues: number[] = [];
```

Defined in: [src/stores/Frame/FrameStore.ts:261](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L261)

***

### colorbarLabelCustomText

```ts
colorbarLabelCustomText: string = "arbitrary units";
```

Defined in: [src/stores/Frame/FrameStore.ts:288](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L288)

***

### colorbarStore

```ts
readonly colorbarStore: ColorbarStore;
```

Defined in: [src/stores/Frame/FrameStore.ts:230](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L230)

***

### contourConfig

```ts
readonly contourConfig: ContourConfigStore;
```

Defined in: [src/stores/Frame/FrameStore.ts:242](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L242)

***

### contourStores

```ts
contourStores: Map<number, ContourStore>;
```

Defined in: [src/stores/Frame/FrameStore.ts:284](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L284)

***

### currentCompressionQuality

```ts
currentCompressionQuality: number = 100;
```

Defined in: [src/stores/Frame/FrameStore.ts:283](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L283)

***

### currentFrameView

```ts
currentFrameView: FrameView | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:282](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L282)

***

### cursorInfo

```ts
cursorInfo: CursorInfo | undefined = undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:271](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L271)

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

Defined in: [src/stores/Frame/FrameStore.ts:272](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L272)

***

### defaultColorbarLabelText

```ts
readonly defaultColorbarLabelText: string;
```

Defined in: [src/stores/Frame/FrameStore.ts:291](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L291)

The colorbar label text that the image starts with.

***

### defaultTitleText

```ts
readonly defaultTitleText: string;
```

Defined in: [src/stores/Frame/FrameStore.ts:293](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L293)

The title text that the image starts with.

***

### defaultWcsEpoch

```ts
readonly defaultWcsEpoch: string;
```

Defined in: [src/stores/Frame/FrameStore.ts:225](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L225)

***

### defaultWcsEquinox

```ts
readonly defaultWcsEquinox: string;
```

Defined in: [src/stores/Frame/FrameStore.ts:224](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L224)

***

### defaultWcsSystem

```ts
readonly defaultWcsSystem: SystemType;
```

Defined in: [src/stores/Frame/FrameStore.ts:223](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L223)

***

### fittingLog

```ts
fittingLog: string = "";
```

Defined in: [src/stores/Frame/FrameStore.ts:310](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L310)

***

### fittingModelImage

```ts
fittingModelImage: FrameStore | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:311](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L311)

***

### fittingResidualImage

```ts
fittingResidualImage: FrameStore | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:312](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L312)

***

### fittingResult

```ts
fittingResult: string = "";
```

Defined in: [src/stores/Frame/FrameStore.ts:308](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L308)

***

### fittingResultRegionParams

```ts
fittingResultRegionParams: object[] = [];
```

Defined in: [src/stores/Frame/FrameStore.ts:309](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L309)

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

Defined in: [src/stores/Frame/FrameStore.ts:226](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L226)

***

### generatedPVRegionId

```ts
generatedPVRegionId: number = 0;
```

Defined in: [src/stores/Frame/FrameStore.ts:307](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L307)

***

### generation

```ts
generation: ImageGeneration | undefined = undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:304](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L304)

How a moment, PV, HiPS or image fitting image was made, so that a workspace can make it again.

***

### hasAipsBeamSupport

```ts
hasAipsBeamSupport: boolean | undefined = undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:306](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L306)

Whether the backend opened the image with AIPS beam support. It is undefined for an image that is not opened from a file.

***

### intensityUnit

```ts
intensityUnit: string | undefined = undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:323](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L323)

***

### isCursorMoving

```ts
isCursorMoving: boolean = false;
```

Defined in: [src/stores/Frame/FrameStore.ts:273](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L273)

***

### isDisposed

```ts
isDisposed: boolean = false;
```

Defined in: [src/stores/Frame/FrameStore.ts:237](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L237)

***

### isMoving

```ts
isMoving: boolean = false;
```

Defined in: [src/stores/Frame/FrameStore.ts:285](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L285)

***

### isOffsetCoord

```ts
isOffsetCoord: boolean = false;
```

Defined in: [src/stores/Frame/FrameStore.ts:325](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L325)

***

### isRequestingMoments

```ts
isRequestingMoments: boolean = false;
```

Defined in: [src/stores/Frame/FrameStore.ts:314](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L314)

***

### isRequestingPV

```ts
isRequestingPV: boolean = false;
```

Defined in: [src/stores/Frame/FrameStore.ts:316](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L316)

***

### isRequestPVCancelling

```ts
isRequestPVCancelling: boolean = false;
```

Defined in: [src/stores/Frame/FrameStore.ts:318](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L318)

***

### isRestFrameEnabled

```ts
isRestFrameEnabled: boolean = false;
```

Defined in: [src/stores/Frame/FrameStore.ts:256](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L256)

***

### isRestFrameShiftInputValid

```ts
isRestFrameShiftInputValid: boolean = true;
```

Defined in: [src/stores/Frame/FrameStore.ts:260](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L260)

***

### isValidWcs

```ts
readonly isValidWcs: boolean = false;
```

Defined in: [src/stores/Frame/FrameStore.ts:222](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L222)

***

### isZooming

```ts
isZooming: boolean = false;
```

Defined in: [src/stores/Frame/FrameStore.ts:286](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L286)

***

### momentImages

```ts
momentImages: FrameStore[] = [];
```

Defined in: [src/stores/Frame/FrameStore.ts:301](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L301)

***

### offsetCenter

```ts
offsetCenter: Point2D | undefined = undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:270](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L270)

View center for the relative coordinate in pixel coordinates

***

### overlayBeamSettings

```ts
overlayBeamSettings: OverlayBeamStore;
```

Defined in: [src/stores/Frame/FrameStore.ts:294](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L294)

***

### overlayStore

```ts
readonly overlayStore: OverlayStore;
```

Defined in: [src/stores/Frame/FrameStore.ts:227](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L227)

***

### pixelUnitSizeArcsec

```ts
readonly pixelUnitSizeArcsec: Point2D | null;
```

Defined in: [src/stores/Frame/FrameStore.ts:203](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L203)

***

### pointShapeCache

```ts
pointShapeCache: PointAnnotationShape;
```

Defined in: [src/stores/Frame/FrameStore.ts:246](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L246)

***

### previewPVRasterData

```ts
previewPVRasterData: Float32Array;
```

Defined in: [src/stores/Frame/FrameStore.ts:322](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L322)

***

### pvImages

```ts
pvImages: FrameStore[] = [];
```

Defined in: [src/stores/Frame/FrameStore.ts:302](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L302)

***

### rasterScalingReference

```ts
rasterScalingReference: FrameStore | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:297](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L297)

***

### renderConfig

```ts
readonly renderConfig: RenderConfigStore;
```

Defined in: [src/stores/Frame/FrameStore.ts:241](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L241)

***

### requestingMomentsProgress

```ts
requestingMomentsProgress: number = 0;
```

Defined in: [src/stores/Frame/FrameStore.ts:315](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L315)

***

### requestingPVProgress

```ts
requestingPVProgress: number = 0;
```

Defined in: [src/stores/Frame/FrameStore.ts:317](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L317)

***

### requiredChannel

```ts
requiredChannel: number = 0;
```

Defined in: [src/stores/Frame/FrameStore.ts:280](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L280)

***

### requiredFrameViewForRegionRender

```ts
requiredFrameViewForRegionRender: FrameView;
```

Defined in: [src/stores/Frame/FrameStore.ts:216](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L216)

***

### requiredStokes

```ts
requiredStokes: number = 0;
```

Defined in: [src/stores/Frame/FrameStore.ts:279](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L279)

***

### restFrameRedshift

```ts
restFrameRedshift: number = 0;
```

Defined in: [src/stores/Frame/FrameStore.ts:257](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L257)

***

### restFrameShiftMode

```ts
restFrameShiftMode: RestFrameShiftMode = PreferenceStore.Instance.imageViewRestFrameShiftMode;
```

Defined in: [src/stores/Frame/FrameStore.ts:258](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L258)

***

### restFrameVelocityConvention

```ts
restFrameVelocityConvention: VelocityConvention = PreferenceStore.Instance.imageViewRestFrameVelocityConvention;
```

Defined in: [src/stores/Frame/FrameStore.ts:259](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L259)

***

### restFreqStore

```ts
restFreqStore: RestFreqStore;
```

Defined in: [src/stores/Frame/FrameStore.ts:239](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L239)

***

### secondaryRasterScalingImages

```ts
secondaryRasterScalingImages: FrameStore[] = [];
```

Defined in: [src/stores/Frame/FrameStore.ts:300](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L300)

***

### secondarySpatialImages

```ts
secondarySpatialImages: FrameStore[] = [];
```

Defined in: [src/stores/Frame/FrameStore.ts:298](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L298)

***

### secondarySpectralImages

```ts
secondarySpectralImages: FrameStore[] = [];
```

Defined in: [src/stores/Frame/FrameStore.ts:299](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L299)

***

### skyRefIs

```ts
skyRefIs: SkyRefIs = SkyRefIs.Origin;
```

Defined in: [src/stores/Frame/FrameStore.ts:326](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L326)

***

### spatialReference

```ts
spatialReference: FrameStore | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:295](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L295)

***

### spatialTransformAST

```ts
spatialTransformAST: any = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:234](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L234)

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

Defined in: [src/stores/Frame/FrameStore.ts:232](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L232)

***

### spectralReference

```ts
spectralReference: FrameStore | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:296](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L296)

***

### spectralSystem

```ts
spectralSystem: SpectralSystem | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:255](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L255)

***

### spectralSystemsSupported

```ts
spectralSystemsSupported: SpectralSystem[] | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:233](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L233)

***

### spectralType

```ts
spectralType: SpectralType | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:251](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L251)

***

### spectralTypeSecondary

```ts
spectralTypeSecondary: SpectralType | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:253](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L253)

***

### spectralUnit

```ts
spectralUnit: SpectralUnit | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:252](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L252)

***

### spectralUnitSecondary

```ts
spectralUnitSecondary: SpectralUnit | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:254](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L254)

***

### stokes

```ts
stokes: number = 0;
```

Defined in: [src/stores/Frame/FrameStore.ts:277](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L277)

***

### stokesFiles

```ts
stokesFiles: StokesFile[] = [];
```

Defined in: [src/stores/Frame/FrameStore.ts:320](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L320)

***

### titleCustomText

```ts
titleCustomText: string = "";
```

Defined in: [src/stores/Frame/FrameStore.ts:289](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L289)

***

### updatePreviewDataGenerator

```ts
updatePreviewDataGenerator: Generator;
```

Defined in: [src/stores/Frame/FrameStore.ts:4129](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L4129)

***

### vectorOverlayConfig

```ts
readonly vectorOverlayConfig: VectorOverlayConfigStore;
```

Defined in: [src/stores/Frame/FrameStore.ts:243](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L243)

***

### vectorOverlayStore

```ts
readonly vectorOverlayStore: VectorOverlayStore;
```

Defined in: [src/stores/Frame/FrameStore.ts:244](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L244)

***

### wcsInfo

```ts
wcsInfo: FrameSet;
```

Defined in: [src/stores/Frame/FrameStore.ts:218](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L218)

***

### wcsInfo3D

```ts
readonly wcsInfo3D: FrameSet;
```

Defined in: [src/stores/Frame/FrameStore.ts:221](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L221)

***

### wcsInfoForTransformation

```ts
readonly wcsInfoForTransformation: FrameSet;
```

Defined in: [src/stores/Frame/FrameStore.ts:219](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L219)

***

### wcsInfoOffset

```ts
wcsInfoOffset: any = undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:220](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L220)

***

### zoomAxis

```ts
zoomAxis: ZoomAxis = "x";
```

Defined in: [src/stores/Frame/FrameStore.ts:276](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L276)

***

### zoomLevel

```ts
zoomLevel: number = 1;
```

Defined in: [src/stores/Frame/FrameStore.ts:274](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L274)

## Accessors

### aspectRatio

#### Get Signature

```ts
get aspectRatio(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:375](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L375)

##### Returns

`number`

***

### beamAllChannels

#### Get Signature

```ts
get beamAllChannels(): $Properties[];
```

Defined in: [src/stores/Frame/FrameStore.ts:643](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L643)

##### Returns

`$Properties`\[]

***

### beamProperties

#### Get Signature

```ts
get beamProperties(): BeamProperties | null;
```

Defined in: [src/stores/Frame/FrameStore.ts:607](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L607)

##### Returns

`BeamProperties` | `null`

***

### centerMovement

#### Get Signature

```ts
get centerMovement(): Point2D;
```

Defined in: [src/stores/Frame/FrameStore.ts:343](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L343)

##### Returns

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

***

### centerWCS

#### Get Signature

```ts
get centerWCS(): WCSPoint2D | null;
```

Defined in: [src/stores/Frame/FrameStore.ts:1482](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L1482)

##### Returns

[`WCSPoint2D`](https://cartavis.org/carta-frontend/next/api/models/classes/WCSPoint2D.md) | `null`

***

### channelInfo

#### Get Signature

```ts
get channelInfo(): ChannelInfo | undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:696](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L696)

##### Returns

[`ChannelInfo`](https://cartavis.org/carta-frontend/next/api/models/interfaces/ChannelInfo.md) | `undefined`

***

### channelType

#### Get Signature

```ts
get channelType(): string;
```

Defined in: [src/stores/Frame/FrameStore.ts:970](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L970)

##### Returns

`string`

***

### channelValueBounds

#### Get Signature

```ts
get channelValueBounds(): any;
```

Defined in: [src/stores/Frame/FrameStore.ts:1281](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L1281)

##### Returns

`any`

***

### contourProgress

#### Get Signature

```ts
get contourProgress(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:1356](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L1356)

##### Returns

`number`

***

### coordinateOptions

#### Get Signature

```ts
get coordinateOptions(): object[];
```

Defined in: [src/stores/Frame/FrameStore.ts:1450](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L1450)

##### Returns

`object`\[]

***

### coordinateOptionsZ

#### Get Signature

```ts
get coordinateOptionsZ(): object[];
```

Defined in: [src/stores/Frame/FrameStore.ts:1456](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L1456)

##### Returns

`object`\[]

***

### defaultZoomAxis

#### Get Signature

```ts
get defaultZoomAxis(): ZoomAxis;
```

Defined in: [src/stores/Frame/FrameStore.ts:804](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L804)

##### Returns

[`ZoomAxis`](https://cartavis.org/carta-frontend/next/api/stores/index.md#zoomaxis)

***

### depthAxisInfo

#### Get Signature

```ts
get depthAxisInfo(): string;
```

Defined in: [src/stores/Frame/FrameStore.ts:1064](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L1064)

##### Returns

`string`

***

### depthNumber

#### Get Signature

```ts
get depthNumber(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:918](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L918)

##### Returns

`number`

***

### dimension

#### Get Signature

```ts
get dimension(): string;
```

Defined in: [src/stores/Frame/FrameStore.ts:923](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L923)

##### Returns

`string`

***

### dirX

#### Get Signature

```ts
get dirX(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:940](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L940)

##### Returns

`number`

***

### dirXLabel

#### Get Signature

```ts
get dirXLabel(): string;
```

Defined in: [src/stores/Frame/FrameStore.ts:1031](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L1031)

##### Returns

`string`

***

### dirXNumber

#### Get Signature

```ts
get dirXNumber(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:898](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L898)

##### Returns

`number`

***

### dirY

#### Get Signature

```ts
get dirY(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:945](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L945)

##### Returns

`number`

***

### dirYLabel

#### Get Signature

```ts
get dirYLabel(): string;
```

Defined in: [src/stores/Frame/FrameStore.ts:1035](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L1035)

##### Returns

`string`

***

### dirYNumber

#### Get Signature

```ts
get dirYNumber(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:903](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L903)

##### Returns

`number`

***

### dynamicLayout

#### Get Signature

```ts
get dynamicLayout(): object;
```

Defined in: [src/stores/Frame/FrameStore.ts:1512](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L1512)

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

Defined in: [src/stores/Frame/FrameStore.ts:1191](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L1191)

##### Returns

`number`

***

### effectiveZoomLevel

#### Get Signature

```ts
get effectiveZoomLevel(): Point2D;
```

Defined in: [src/stores/Frame/FrameStore.ts:351](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L351)

##### Returns

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

***

### filename

#### Get Signature

```ts
get filename(): string;
```

Defined in: [src/stores/Frame/FrameStore.ts:331](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L331)

##### Returns

`string`

***

### fovSize

#### Get Signature

```ts
get fovSize(): Point2D;
```

Defined in: [src/stores/Frame/FrameStore.ts:502](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L502)

##### Returns

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

***

### fovSizeWCS

#### Get Signature

```ts
get fovSizeWCS(): WCSPoint2D;
```

Defined in: [src/stores/Frame/FrameStore.ts:506](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L506)

##### Returns

[`WCSPoint2D`](https://cartavis.org/carta-frontend/next/api/models/classes/WCSPoint2D.md)

***

### hasLinearStokes

#### Get Signature

```ts
get hasLinearStokes(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1404](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L1404)

##### Returns

`boolean`

***

### hasSharedRegions

#### Get Signature

```ts
get hasSharedRegions(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:363](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L363)

##### Returns

`boolean`

***

### hasSquarePixels

#### Get Signature

```ts
get hasSquarePixels(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:395](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L395)

##### Returns

`boolean`

***

### hasStokes

#### Get Signature

```ts
get hasStokes(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1273](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L1273)

##### Returns

`boolean`

***

### hasVisibleBeam

#### Get Signature

```ts
get hasVisibleBeam(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:692](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L692)

##### Returns

`boolean`

***

### headerRestFreq

#### Get Signature

```ts
get headerRestFreq(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:1478](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L1478)

##### Returns

`number`

***

### headerUnit

#### Get Signature

```ts
get headerUnit(): string | undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:576](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L576)

##### Returns

`string` | `undefined`

***

### id

#### Get Signature

```ts
get id(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:339](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L339)

The unique identifier of the frame.

##### Returns

`number`

***

### intensityConfig

#### Get Signature

```ts
get intensityConfig(): IntensityConfig;
```

Defined in: [src/stores/Frame/FrameStore.ts:827](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L827)

##### Returns

[`IntensityConfig`](https://cartavis.org/carta-frontend/next/api/models/index.md#intensityconfig)

***

### isAxisZoomable

#### Get Signature

```ts
get isAxisZoomable(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:347](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L347)

##### Returns

`boolean`

***

### isCoordChannel

#### Get Signature

```ts
get isCoordChannel(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1232](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L1232)

##### Returns

`boolean`

***

### isCoordChannelSecondary

#### Get Signature

```ts
get isCoordChannelSecondary(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1236](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L1236)

##### Returns

`boolean`

***

### isCoordVelocity

#### Get Signature

```ts
get isCoordVelocity(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1240](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L1240)

##### Returns

`boolean`

***

### isCursorValueCurrent

#### Get Signature

```ts
get isCursorValueCurrent(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1323](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L1323)

##### Returns

`boolean`

***

### isNormalImage

#### Get Signature

```ts
get isNormalImage(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:391](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L391)

##### Returns

`boolean`

***

### isPreview

#### Get Signature

```ts
get isPreview(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1495](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L1495)

##### Returns

`boolean`

***

### isPVImage

#### Get Signature

```ts
get isPVImage(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:789](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L789)

##### Returns

`boolean`

***

### isRenderable

#### Get Signature

```ts
get isRenderable(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:572](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L572)

##### Returns

`boolean`

***

### isRestFrameActive

#### Get Signature

```ts
get isRestFrameActive(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1187](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L1187)

##### Returns

`boolean`

***

### isRestFrameSupported

#### Get Signature

```ts
get isRestFrameSupported(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1183](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L1183)

##### Returns

`boolean`

***

### isRestFreqEditable

#### Get Signature

```ts
get isRestFreqEditable(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1225](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L1225)

##### Returns

`boolean`

***

### isSecondarySpectralPropsEqual

#### Get Signature

```ts
get isSecondarySpectralPropsEqual(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1214](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L1214)

##### Returns

`boolean`

***

### isSpectralAxisNonlinear

#### Get Signature

```ts
get isSpectralAxisNonlinear(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1172](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L1172)

##### Returns

`boolean`

***

### isSpectralChannel

#### Get Signature

```ts
get isSpectralChannel(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:966](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L966)

##### Returns

`boolean`

***

### isSpectralCoordinateConvertible

#### Get Signature

```ts
get isSpectralCoordinateConvertible(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1158](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L1158)

##### Returns

`boolean`

***

### isSpectralPropsEqual

#### Get Signature

```ts
get isSpectralPropsEqual(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1203](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L1203)

##### Returns

`boolean`

***

### isSpectralSystemConvertible

#### Get Signature

```ts
get isSpectralSystemConvertible(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1165](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L1165)

##### Returns

`boolean`

***

### isStretchedToView

#### Get Signature

```ts
get isStretchedToView(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:387](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L387)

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

Defined in: [src/stores/Frame/FrameStore.ts:962](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L962)

##### Returns

`boolean`

***

### isUVImage

#### Get Signature

```ts
get isUVImage(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1104](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L1104)

##### Returns

`boolean`

***

### isXY

#### Get Signature

```ts
get isXY(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:954](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L954)

##### Returns

`boolean`

***

### isYX

#### Get Signature

```ts
get isYX(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:958](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L958)

##### Returns

`boolean`

***

### maxMip

#### Get Signature

```ts
get maxMip(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:367](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L367)

##### Returns

`number`

***

### nativeSpectralCoordinate

#### Get Signature

```ts
get nativeSpectralCoordinate(): string | undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:1244](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L1244)

##### Returns

`string` | `undefined`

***

### numChannels

#### Get Signature

```ts
get numChannels(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:1277](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L1277)

##### Returns

`number`

***

### obsTimeMjdUtc

#### Get Signature

```ts
get obsTimeMjdUtc(): number | undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:1007](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L1007)

##### Returns

`number` | `undefined`

***

### offsetCenterWCS

#### Get Signature

```ts
get offsetCenterWCS(): WCSPoint2D;
```

Defined in: [src/stores/Frame/FrameStore.ts:2941](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L2941)

##### Returns

[`WCSPoint2D`](https://cartavis.org/carta-frontend/next/api/models/classes/WCSPoint2D.md)

***

### polarizationInfo

#### Get Signature

```ts
get polarizationInfo(): string[];
```

Defined in: [src/stores/Frame/FrameStore.ts:1444](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L1444)

##### Returns

`string`\[]

***

### polarizations

#### Get Signature

```ts
get polarizations(): Polarizations[];
```

Defined in: [src/stores/Frame/FrameStore.ts:1418](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L1418)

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

Defined in: [src/stores/Frame/FrameStore.ts:1499](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L1499)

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

Defined in: [src/stores/Frame/FrameStore.ts:355](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L355)

##### Returns

[`RegionSetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionSetStore.md)

***

### renderConfigSiblings

#### Get Signature

```ts
get renderConfigSiblings(): FrameStore[];
```

Defined in: [src/stores/Frame/FrameStore.ts:1312](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L1312)

##### Returns

`FrameStore`\[]

***

### renderedAxesNumbers

#### Get Signature

```ts
get renderedAxesNumbers(): [number, number];
```

Defined in: [src/stores/Frame/FrameStore.ts:928](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L928)

##### Returns

\[`number`, `number`]

***

### renderHeight

#### Get Signature

```ts
get renderHeight(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:568](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L568)

##### Returns

`number`

***

### renderWidth

#### Get Signature

```ts
get renderWidth(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:564](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L564)

##### Returns

`number`

***

### requiredFrameView

#### Get Signature

```ts
get requiredFrameView(): FrameView;
```

Defined in: [src/stores/Frame/FrameStore.ts:423](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L423)

##### Returns

[`FrameView`](https://cartavis.org/carta-frontend/next/api/models/interfaces/FrameView.md)

***

### requiredPolarization

#### Get Signature

```ts
get requiredPolarization(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:1462](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L1462)

##### Returns

`number`

***

### requiredPolarizationIndex

#### Get Signature

```ts
get requiredPolarizationIndex(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:1470](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L1470)

##### Returns

`number`

***

### requiredPolarizationInfo

#### Get Signature

```ts
get requiredPolarizationInfo(): string;
```

Defined in: [src/stores/Frame/FrameStore.ts:1466](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L1466)

##### Returns

`string`

***

### requiredTiles

#### Get Signature

```ts
get requiredTiles(): [TileCoordinate[], Point2D];
```

Defined in: [src/stores/Frame/FrameStore.ts:481](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L481)

##### Returns

\[[`TileCoordinate`](https://cartavis.org/carta-frontend/next/api/models/classes/TileCoordinate.md)\[], [`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)]

***

### requiredUnit

#### Get Signature

```ts
get requiredUnit(): string | undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:590](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L590)

##### Returns

`string` | `undefined`

***

### restFrameFactor

#### Get Signature

```ts
get restFrameFactor(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:1195](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L1195)

##### Returns

`number`

***

### restFrameRadialVelocity

#### Get Signature

```ts
get restFrameRadialVelocity(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:1199](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L1199)

##### Returns

`number`

***

### shouldShowBeamForAllChannels

#### Get Signature

```ts
get shouldShowBeamForAllChannels(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:603](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L603)

##### Returns

`boolean`

***

### spatialSiblings

#### Get Signature

```ts
get spatialSiblings(): FrameStore[];
```

Defined in: [src/stores/Frame/FrameStore.ts:1301](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L1301)

##### Returns

`FrameStore`\[]

***

### spatialTransform

#### Get Signature

```ts
get spatialTransform(): Transform2D | null;
```

Defined in: [src/stores/Frame/FrameStore.ts:518](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L518)

##### Returns

[`Transform2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Transform2D.md) | `null`

***

### spectral

#### Get Signature

```ts
get spectral(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:950](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L950)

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

Defined in: [src/stores/Frame/FrameStore.ts:1122](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L1122)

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

Defined in: [src/stores/Frame/FrameStore.ts:1248](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L1248)

##### Returns

`string`

***

### spectralCoordinateSecondary

#### Get Signature

```ts
get spectralCoordinateSecondary(): string;
```

Defined in: [src/stores/Frame/FrameStore.ts:1252](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L1252)

##### Returns

`string`

***

### spectralInfo

#### Get Signature

```ts
get spectralInfo(): SpectralInfo;
```

Defined in: [src/stores/Frame/FrameStore.ts:762](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L762)

##### Returns

[`SpectralInfo`](https://cartavis.org/carta-frontend/next/api/models/interfaces/SpectralInfo.md)

***

### spectralLabel

#### Get Signature

```ts
get spectralLabel(): string | undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:1256](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L1256)

##### Returns

`string` | `undefined`

***

### spectralNumber

#### Get Signature

```ts
get spectralNumber(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:908](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L908)

##### Returns

`number`

***

### spectralSiblings

#### Get Signature

```ts
get spectralSiblings(): FrameStore[];
```

Defined in: [src/stores/Frame/FrameStore.ts:1290](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L1290)

##### Returns

`FrameStore`\[]

***

### spectralUnitStr

#### Get Signature

```ts
get spectralUnitStr(): string;
```

Defined in: [src/stores/Frame/FrameStore.ts:1265](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L1265)

##### Returns

`string`

***

### stokesInfo

#### Get Signature

```ts
get stokesInfo(): string[];
```

Defined in: [src/stores/Frame/FrameStore.ts:1411](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L1411)

##### Returns

`string`\[]

***

### stokesNumber

#### Get Signature

```ts
get stokesNumber(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:913](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L913)

##### Returns

`number`

***

### stokesOptions

#### Get Signature

```ts
get stokesOptions(): object[];
```

Defined in: [src/stores/Frame/FrameStore.ts:1377](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L1377)

##### Returns

`object`\[]

***

### transformedWcsInfo

#### Get Signature

```ts
get transformedWcsInfo(): any;
```

Defined in: [src/stores/Frame/FrameStore.ts:532](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L532)

##### Returns

`any`

***

### unitFrameView

#### Get Signature

```ts
get unitFrameView(): FrameView;
```

Defined in: [src/stores/Frame/FrameStore.ts:403](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L403)

##### Returns

[`FrameView`](https://cartavis.org/carta-frontend/next/api/models/interfaces/FrameView.md)

***

### uvAxis

#### Get Signature

```ts
get uvAxis(): number | undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:1108](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L1108)

##### Returns

`number` | `undefined`

## Methods

### addFittingModelImage()

```ts
addFittingModelImage(frame): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:4097](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L4097)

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

Defined in: [src/stores/Frame/FrameStore.ts:4103](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L4103)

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

Defined in: [src/stores/Frame/FrameStore.ts:4027](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L4027)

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

Defined in: [src/stores/Frame/FrameStore.ts:4054](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L4054)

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

Defined in: [src/stores/Frame/FrameStore.ts:4017](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L4017)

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

Defined in: [src/stores/Frame/FrameStore.ts:3906](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L3906)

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

Defined in: [src/stores/Frame/FrameStore.ts:3983](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L3983)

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

Defined in: [src/stores/Frame/FrameStore.ts:3664](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L3664)

#### Returns

`void`

***

### applyPVWcsSettings()

```ts
applyPVWcsSettings(): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:2070](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L2070)

#### Returns

`void`

***

### applyVectorOverlay()

```ts
applyVectorOverlay(): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:3707](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L3707)

#### Returns

`void`

***

### clearContours()

```ts
clearContours(shouldUpdateBackend?): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:3692](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L3692)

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

Defined in: [src/stores/Frame/FrameStore.ts:4010](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L4010)

#### Returns

`void`

***

### clearSpatialReference()

```ts
clearSpatialReference(shouldMoveRegions?): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:3857](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L3857)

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

Defined in: [src/stores/Frame/FrameStore.ts:3971](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L3971)

#### Returns

`void`

***

### clearVectorOverlay()

```ts
clearVectorOverlay(shouldUpdateBackend?): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:3739](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L3739)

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

Defined in: [src/stores/Frame/FrameStore.ts:2534](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L2534)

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

Defined in: [src/stores/Frame/FrameStore.ts:2538](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L2538)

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

Defined in: [src/stores/Frame/FrameStore.ts:1975](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L1975)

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

Defined in: [src/stores/Frame/FrameStore.ts:1956](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L1956)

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

Defined in: [src/stores/Frame/FrameStore.ts:2542](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L2542)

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

Defined in: [src/stores/Frame/FrameStore.ts:2546](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L2546)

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

Defined in: [src/stores/Frame/FrameStore.ts:2530](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L2530)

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

Defined in: [src/stores/Frame/FrameStore.ts:1821](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L1821)

#### Returns

`void`

***

### endMoving()

```ts
endMoving(): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:3660](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L3660)

#### Returns

`void`

***

### findChannelIndexByValue()

```ts
findChannelIndexByValue(x): number | undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:2699](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L2699)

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

Defined in: [src/stores/Frame/FrameStore.ts:2709](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L2709)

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

Defined in: [src/stores/Frame/FrameStore.ts:2734](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L2734)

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

Defined in: [src/stores/Frame/FrameStore.ts:3601](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L3601)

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

Defined in: [src/stores/Frame/FrameStore.ts:2786](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L2786)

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

Defined in: [src/stores/Frame/FrameStore.ts:611](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L611)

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

Defined in: [src/stores/Frame/FrameStore.ts:2653](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L2653)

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

Defined in: [src/stores/Frame/FrameStore.ts:2628](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L2628)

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

Defined in: [src/stores/Frame/FrameStore.ts:2550](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L2550)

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

Defined in: [src/stores/Frame/FrameStore.ts:855](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L855)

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

Defined in: [src/stores/Frame/FrameStore.ts:2509](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L2509)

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

Defined in: [src/stores/Frame/FrameStore.ts:2685](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L2685)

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

Defined in: [src/stores/Frame/FrameStore.ts:2692](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L2692)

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

Defined in: [src/stores/Frame/FrameStore.ts:831](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L831)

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

Defined in: [src/stores/Frame/FrameStore.ts:2526](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L2526)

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

Defined in: [src/stores/Frame/FrameStore.ts:2758](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L2758)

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

Defined in: [src/stores/Frame/FrameStore.ts:2522](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L2522)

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

Defined in: [src/stores/Frame/FrameStore.ts:2678](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L2678)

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

Defined in: [src/stores/Frame/FrameStore.ts:3341](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L3341)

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

Defined in: [src/stores/Frame/FrameStore.ts:3643](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L3643)

Fits the zoom again after the size of the view changes, to the same image as the last time. Keeps a zoom that was
set after the last fit. Does nothing for a matched image, because it follows its reference.

#### Returns

`void`

***

### refreshCursorInfo()

```ts
refreshCursorInfo(): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:2614](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L2614)

Formats the cursor position again, in the current system and number format.

#### Returns

`void`

***

### removeCatalogControlMap()

```ts
removeCatalogControlMap(frame): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:2668](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L2668)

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

Defined in: [src/stores/Frame/FrameStore.ts:2643](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L2643)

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

Defined in: [src/stores/Frame/FrameStore.ts:4033](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L4033)

#### Returns

`void`

***

### removePvImage()

```ts
removePvImage(): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:4060](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L4060)

#### Returns

`void`

***

### removeSecondaryRasterScalingImage()

```ts
removeSecondaryRasterScalingImage(frame): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:4023](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L4023)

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

Defined in: [src/stores/Frame/FrameStore.ts:3912](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L3912)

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

Defined in: [src/stores/Frame/FrameStore.ts:3989](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L3989)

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

Defined in: [src/stores/Frame/FrameStore.ts:4109](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L4109)

#### Returns

`void`

***

### resetMomentRequestState()

```ts
resetMomentRequestState(): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:4045](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L4045)

#### Returns

`void`

***

### resetPvRequestState()

```ts
resetPvRequestState(): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:4072](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L4072)

#### Returns

`void`

***

### setAnimationRange()

```ts
setAnimationRange(range): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:3652](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L3652)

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

Defined in: [src/stores/Frame/FrameStore.ts:3373](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L3373)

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

Defined in: [src/stores/Frame/FrameStore.ts:3469](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L3469)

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

Defined in: [src/stores/Frame/FrameStore.ts:3500](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L3500)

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

Defined in: [src/stores/Frame/FrameStore.ts:3267](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L3267)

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

Defined in: [src/stores/Frame/FrameStore.ts:3308](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L3308)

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

Defined in: [src/stores/Frame/FrameStore.ts:2620](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L2620)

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

Defined in: [src/stores/Frame/FrameStore.ts:3513](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L3513)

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

Defined in: [src/stores/Frame/FrameStore.ts:3542](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L3542)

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

Defined in: [src/stores/Frame/FrameStore.ts:4093](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L4093)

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

Defined in: [src/stores/Frame/FrameStore.ts:4085](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L4085)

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

Defined in: [src/stores/Frame/FrameStore.ts:4089](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L4089)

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

Defined in: [src/stores/Frame/FrameStore.ts:4177](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L4177)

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

Defined in: [src/stores/Frame/FrameStore.ts:4077](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L4077)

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

Defined in: [src/stores/Frame/FrameStore.ts:4125](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L4125)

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

Defined in: [src/stores/Frame/FrameStore.ts:4037](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L4037)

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

Defined in: [src/stores/Frame/FrameStore.ts:4064](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L4064)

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

Defined in: [src/stores/Frame/FrameStore.ts:4081](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L4081)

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

Defined in: [src/stores/Frame/FrameStore.ts:2962](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L2962)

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

Defined in: [src/stores/Frame/FrameStore.ts:3001](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L3001)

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

Defined in: [src/stores/Frame/FrameStore.ts:4117](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L4117)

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

Defined in: [src/stores/Frame/FrameStore.ts:3993](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L3993)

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

Defined in: [src/stores/Frame/FrameStore.ts:3160](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L3160)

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

Defined in: [src/stores/Frame/FrameStore.ts:3196](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L3196)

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

Defined in: [src/stores/Frame/FrameStore.ts:3168](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L3168)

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

Defined in: [src/stores/Frame/FrameStore.ts:3203](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L3203)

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

Defined in: [src/stores/Frame/FrameStore.ts:3189](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L3189)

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

Defined in: [src/stores/Frame/FrameStore.ts:3175](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L3175)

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

Defined in: [src/stores/Frame/FrameStore.ts:3182](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L3182)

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

Defined in: [src/stores/Frame/FrameStore.ts:2880](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L2880)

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

Defined in: [src/stores/Frame/FrameStore.ts:3756](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L3756)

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

Defined in: [src/stores/Frame/FrameStore.ts:3113](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L3113)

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

Defined in: [src/stores/Frame/FrameStore.ts:3132](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L3132)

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

Defined in: [src/stores/Frame/FrameStore.ts:3106](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L3106)

#### Returns

`void`

***

### setSpectralReference()

```ts
setSpectralReference(frame): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:3917](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L3917)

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

Defined in: [src/stores/Frame/FrameStore.ts:3146](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L3146)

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

Defined in: [src/stores/Frame/FrameStore.ts:3277](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L3277)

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

Defined in: [src/stores/Frame/FrameStore.ts:3291](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L3291)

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

Defined in: [src/stores/Frame/FrameStore.ts:4050](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L4050)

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

Defined in: [src/stores/Frame/FrameStore.ts:2624](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L2624)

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

Defined in: [src/stores/Frame/FrameStore.ts:3360](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L3360)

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

Defined in: [src/stores/Frame/FrameStore.ts:3380](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L3380)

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

Defined in: [src/stores/Frame/FrameStore.ts:3656](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L3656)

#### Returns

`void`

***

### toggleOffsetCoord()

```ts
toggleOffsetCoord(): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:2868](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L2868)

Toggle of the offset coordinates. This function initially sets the current view center (instead of the image center) as the offset center.
The offset coordinates stay off when that center is outside the sky.

#### Returns

`void`

***

### updateCursorRegion()

```ts
updateCursorRegion(pos): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:3546](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L3546)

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

Defined in: [src/stores/Frame/FrameStore.ts:3213](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L3213)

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

Defined in: [src/stores/Frame/FrameStore.ts:3252](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L3252)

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

Defined in: [src/stores/Frame/FrameStore.ts:2935](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L2935)

#### Returns

`void`

***

### updatePreviewData()

```ts
updatePreviewData(previewData): Generator<void, void, unknown>;
```

Defined in: [src/stores/Frame/FrameStore.ts:4132](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L4132)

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

Defined in: [src/stores/Frame/FrameStore.ts:4041](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L4041)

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

Defined in: [src/stores/Frame/FrameStore.ts:4068](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L4068)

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

Defined in: [src/stores/Frame/FrameStore.ts:1845](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L1845)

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

Defined in: [src/stores/Frame/FrameStore.ts:3582](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L3582)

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

Defined in: [src/stores/Frame/FrameStore.ts:3394](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L3394)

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

Defined in: [src/stores/Frame/FrameStore.ts:3387](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L3387)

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

Defined in: [src/stores/Frame/FrameStore.ts:3413](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L3413)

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

Defined in: [src/stores/Frame/FrameStore.ts:3428](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L3428)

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

Defined in: [src/stores/Frame/FrameStore.ts:3437](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L3437)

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

Defined in: [src/stores/Frame/FrameStore.ts:3452](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/Frame/FrameStore.ts#L3452)

#### Parameters

##### wcsY

`string`

#### Returns

`boolean`
