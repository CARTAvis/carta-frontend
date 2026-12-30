> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: FrameStore

Defined in: [src/stores/Frame/FrameStore.ts:192](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L192)

## Constructors

### Constructor

```ts
new FrameStore(frameInfo, pvGeneratorWidget?): FrameStore;
```

Defined in: [src/stores/Frame/FrameStore.ts:1531](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L1531)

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

Defined in: [src/stores/Frame/FrameStore.ts:282](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L282)

***

### axisZoomLevel

```ts
axisZoomLevel: Point2D;
```

Defined in: [src/stores/Frame/FrameStore.ts:276](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L276)

***

### center

```ts
center: Point2D;
```

Defined in: [src/stores/Frame/FrameStore.ts:267](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L267)

View center in pixel coordinates

***

### channel

```ts
channel: number = 0;
```

Defined in: [src/stores/Frame/FrameStore.ts:279](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L279)

***

### channelMapInnerOverlayStore

```ts
readonly channelMapInnerOverlayStore: ChannelMapInnerOverlayStore;
```

Defined in: [src/stores/Frame/FrameStore.ts:230](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L230)

***

### channelMapOuterOverlayStore

```ts
readonly channelMapOuterOverlayStore: ChannelMapOuterOverlayStore;
```

Defined in: [src/stores/Frame/FrameStore.ts:229](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L229)

***

### channelSecondaryValues

```ts
channelSecondaryValues: number[] = [];
```

Defined in: [src/stores/Frame/FrameStore.ts:263](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L263)

***

### channelSelectionToken

```ts
channelSelectionToken: object = {};
```

Defined in: [src/stores/Frame/FrameStore.ts:330](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L330)

Identity token used to invalidate delayed channel input after a later selection.

***

### channelValues

```ts
channelValues: number[] = [];
```

Defined in: [src/stores/Frame/FrameStore.ts:262](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L262)

***

### colorbarLabelCustomText

```ts
colorbarLabelCustomText: string = "arbitrary units";
```

Defined in: [src/stores/Frame/FrameStore.ts:289](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L289)

***

### colorbarStore

```ts
readonly colorbarStore: ColorbarStore;
```

Defined in: [src/stores/Frame/FrameStore.ts:231](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L231)

***

### contourConfig

```ts
readonly contourConfig: ContourConfigStore;
```

Defined in: [src/stores/Frame/FrameStore.ts:243](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L243)

***

### contourStores

```ts
contourStores: Map<number, ContourStore>;
```

Defined in: [src/stores/Frame/FrameStore.ts:285](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L285)

***

### currentCompressionQuality

```ts
currentCompressionQuality: number = 100;
```

Defined in: [src/stores/Frame/FrameStore.ts:284](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L284)

***

### currentFrameView

```ts
currentFrameView: FrameView | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:283](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L283)

***

### cursorInfo

```ts
cursorInfo: CursorInfo | undefined = undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:272](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L272)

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

Defined in: [src/stores/Frame/FrameStore.ts:273](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L273)

***

### defaultColorbarLabelText

```ts
readonly defaultColorbarLabelText: string;
```

Defined in: [src/stores/Frame/FrameStore.ts:292](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L292)

The colorbar label text that the image starts with.

***

### defaultTitleText

```ts
readonly defaultTitleText: string;
```

Defined in: [src/stores/Frame/FrameStore.ts:294](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L294)

The title text that the image starts with.

***

### defaultWcsEpoch

```ts
readonly defaultWcsEpoch: string;
```

Defined in: [src/stores/Frame/FrameStore.ts:226](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L226)

***

### defaultWcsEquinox

```ts
readonly defaultWcsEquinox: string;
```

Defined in: [src/stores/Frame/FrameStore.ts:225](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L225)

***

### defaultWcsSystem

```ts
readonly defaultWcsSystem: SystemType;
```

Defined in: [src/stores/Frame/FrameStore.ts:224](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L224)

***

### fittingLog

```ts
fittingLog: string = "";
```

Defined in: [src/stores/Frame/FrameStore.ts:311](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L311)

***

### fittingModelImage

```ts
fittingModelImage: FrameStore | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:312](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L312)

***

### fittingResidualImage

```ts
fittingResidualImage: FrameStore | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:313](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L313)

***

### fittingResult

```ts
fittingResult: string = "";
```

Defined in: [src/stores/Frame/FrameStore.ts:309](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L309)

***

### fittingResultRegionParams

```ts
fittingResultRegionParams: object[] = [];
```

Defined in: [src/stores/Frame/FrameStore.ts:310](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L310)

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

Defined in: [src/stores/Frame/FrameStore.ts:227](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L227)

***

### generatedPVRegionId

```ts
generatedPVRegionId: number = 0;
```

Defined in: [src/stores/Frame/FrameStore.ts:308](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L308)

***

### generation

```ts
generation: ImageGeneration | undefined = undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:305](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L305)

How a moment, PV, HiPS or image fitting image was made, so that a workspace can make it again.

***

### hasAipsBeamSupport

```ts
hasAipsBeamSupport: boolean | undefined = undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:307](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L307)

Whether the backend opened the image with AIPS beam support. It is undefined for an image that is not opened from a file.

***

### intensityUnit

```ts
intensityUnit: string | undefined = undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:324](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L324)

***

### isCursorMoving

```ts
isCursorMoving: boolean = false;
```

Defined in: [src/stores/Frame/FrameStore.ts:274](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L274)

***

### isDisposed

```ts
isDisposed: boolean = false;
```

Defined in: [src/stores/Frame/FrameStore.ts:238](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L238)

***

### isMoving

```ts
isMoving: boolean = false;
```

Defined in: [src/stores/Frame/FrameStore.ts:286](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L286)

***

### isOffsetCoord

```ts
isOffsetCoord: boolean = false;
```

Defined in: [src/stores/Frame/FrameStore.ts:326](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L326)

***

### isRequestingMoments

```ts
isRequestingMoments: boolean = false;
```

Defined in: [src/stores/Frame/FrameStore.ts:315](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L315)

***

### isRequestingPV

```ts
isRequestingPV: boolean = false;
```

Defined in: [src/stores/Frame/FrameStore.ts:317](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L317)

***

### isRequestPVCancelling

```ts
isRequestPVCancelling: boolean = false;
```

Defined in: [src/stores/Frame/FrameStore.ts:319](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L319)

***

### isRestFrameEnabled

```ts
isRestFrameEnabled: boolean = false;
```

Defined in: [src/stores/Frame/FrameStore.ts:257](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L257)

***

### isRestFrameShiftInputValid

```ts
isRestFrameShiftInputValid: boolean = true;
```

Defined in: [src/stores/Frame/FrameStore.ts:261](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L261)

***

### isValidWcs

```ts
readonly isValidWcs: boolean = false;
```

Defined in: [src/stores/Frame/FrameStore.ts:223](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L223)

***

### isZooming

```ts
isZooming: boolean = false;
```

Defined in: [src/stores/Frame/FrameStore.ts:287](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L287)

***

### momentImages

```ts
momentImages: FrameStore[] = [];
```

Defined in: [src/stores/Frame/FrameStore.ts:302](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L302)

***

### offsetCenter

```ts
offsetCenter: Point2D | undefined = undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:271](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L271)

View center for the relative coordinate in pixel coordinates

***

### overlayBeamSettings

```ts
overlayBeamSettings: OverlayBeamStore;
```

Defined in: [src/stores/Frame/FrameStore.ts:295](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L295)

***

### overlayStore

```ts
readonly overlayStore: OverlayStore;
```

Defined in: [src/stores/Frame/FrameStore.ts:228](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L228)

***

### pixelUnitSizeArcsec

```ts
readonly pixelUnitSizeArcsec: Point2D | null;
```

Defined in: [src/stores/Frame/FrameStore.ts:204](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L204)

***

### pointShapeCache

```ts
pointShapeCache: PointAnnotationShape;
```

Defined in: [src/stores/Frame/FrameStore.ts:247](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L247)

***

### previewPVRasterData

```ts
previewPVRasterData: Float32Array;
```

Defined in: [src/stores/Frame/FrameStore.ts:323](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L323)

***

### pvImages

```ts
pvImages: FrameStore[] = [];
```

Defined in: [src/stores/Frame/FrameStore.ts:303](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L303)

***

### rasterScalingReference

```ts
rasterScalingReference: FrameStore | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:298](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L298)

***

### renderConfig

```ts
readonly renderConfig: RenderConfigStore;
```

Defined in: [src/stores/Frame/FrameStore.ts:242](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L242)

***

### requestingMomentsProgress

```ts
requestingMomentsProgress: number = 0;
```

Defined in: [src/stores/Frame/FrameStore.ts:316](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L316)

***

### requestingPVProgress

```ts
requestingPVProgress: number = 0;
```

Defined in: [src/stores/Frame/FrameStore.ts:318](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L318)

***

### requiredChannel

```ts
requiredChannel: number = 0;
```

Defined in: [src/stores/Frame/FrameStore.ts:281](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L281)

***

### requiredFrameViewForRegionRender

```ts
requiredFrameViewForRegionRender: FrameView;
```

Defined in: [src/stores/Frame/FrameStore.ts:217](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L217)

***

### requiredStokes

```ts
requiredStokes: number = 0;
```

Defined in: [src/stores/Frame/FrameStore.ts:280](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L280)

***

### restFrameRedshift

```ts
restFrameRedshift: number = 0;
```

Defined in: [src/stores/Frame/FrameStore.ts:258](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L258)

***

### restFrameShiftMode

```ts
restFrameShiftMode: RestFrameShiftMode = PreferenceStore.Instance.imageViewRestFrameShiftMode;
```

Defined in: [src/stores/Frame/FrameStore.ts:259](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L259)

***

### restFrameVelocityConvention

```ts
restFrameVelocityConvention: VelocityConvention = PreferenceStore.Instance.imageViewRestFrameVelocityConvention;
```

Defined in: [src/stores/Frame/FrameStore.ts:260](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L260)

***

### restFreqStore

```ts
restFreqStore: RestFreqStore;
```

Defined in: [src/stores/Frame/FrameStore.ts:240](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L240)

***

### secondaryRasterScalingImages

```ts
secondaryRasterScalingImages: FrameStore[] = [];
```

Defined in: [src/stores/Frame/FrameStore.ts:301](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L301)

***

### secondarySpatialImages

```ts
secondarySpatialImages: FrameStore[] = [];
```

Defined in: [src/stores/Frame/FrameStore.ts:299](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L299)

***

### secondarySpectralImages

```ts
secondarySpectralImages: FrameStore[] = [];
```

Defined in: [src/stores/Frame/FrameStore.ts:300](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L300)

***

### skyRefIs

```ts
skyRefIs: SkyRefIs = SkyRefIs.Origin;
```

Defined in: [src/stores/Frame/FrameStore.ts:327](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L327)

***

### spatialReference

```ts
spatialReference: FrameStore | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:296](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L296)

***

### spatialTransformAST

```ts
spatialTransformAST: any = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:235](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L235)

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

Defined in: [src/stores/Frame/FrameStore.ts:233](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L233)

***

### spectralReference

```ts
spectralReference: FrameStore | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:297](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L297)

***

### spectralSystem

```ts
spectralSystem: SpectralSystem | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:256](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L256)

***

### spectralSystemsSupported

```ts
spectralSystemsSupported: SpectralSystem[] | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:234](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L234)

***

### spectralType

```ts
spectralType: SpectralType | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:252](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L252)

***

### spectralTypeSecondary

```ts
spectralTypeSecondary: SpectralType | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:254](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L254)

***

### spectralUnit

```ts
spectralUnit: SpectralUnit | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:253](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L253)

***

### spectralUnitSecondary

```ts
spectralUnitSecondary: SpectralUnit | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:255](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L255)

***

### stokes

```ts
stokes: number = 0;
```

Defined in: [src/stores/Frame/FrameStore.ts:278](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L278)

***

### stokesFiles

```ts
stokesFiles: StokesFile[] = [];
```

Defined in: [src/stores/Frame/FrameStore.ts:321](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L321)

***

### titleCustomText

```ts
titleCustomText: string = "";
```

Defined in: [src/stores/Frame/FrameStore.ts:290](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L290)

***

### updatePreviewDataGenerator

```ts
updatePreviewDataGenerator: Generator;
```

Defined in: [src/stores/Frame/FrameStore.ts:4149](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L4149)

***

### vectorOverlayConfig

```ts
readonly vectorOverlayConfig: VectorOverlayConfigStore;
```

Defined in: [src/stores/Frame/FrameStore.ts:244](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L244)

***

### vectorOverlayStore

```ts
readonly vectorOverlayStore: VectorOverlayStore;
```

Defined in: [src/stores/Frame/FrameStore.ts:245](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L245)

***

### wcsInfo

```ts
wcsInfo: FrameSet;
```

Defined in: [src/stores/Frame/FrameStore.ts:219](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L219)

***

### wcsInfo3D

```ts
readonly wcsInfo3D: FrameSet;
```

Defined in: [src/stores/Frame/FrameStore.ts:222](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L222)

***

### wcsInfoForTransformation

```ts
readonly wcsInfoForTransformation: FrameSet;
```

Defined in: [src/stores/Frame/FrameStore.ts:220](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L220)

***

### wcsInfoOffset

```ts
wcsInfoOffset: any = undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:221](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L221)

***

### zoomAxis

```ts
zoomAxis: ZoomAxis = "x";
```

Defined in: [src/stores/Frame/FrameStore.ts:277](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L277)

***

### zoomLevel

```ts
zoomLevel: number = 1;
```

Defined in: [src/stores/Frame/FrameStore.ts:275](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L275)

## Accessors

### aspectRatio

#### Get Signature

```ts
get aspectRatio(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:376](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L376)

##### Returns

`number`

***

### beamAllChannels

#### Get Signature

```ts
get beamAllChannels(): $Properties[];
```

Defined in: [src/stores/Frame/FrameStore.ts:644](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L644)

##### Returns

`$Properties`\[]

***

### beamProperties

#### Get Signature

```ts
get beamProperties(): BeamProperties | null;
```

Defined in: [src/stores/Frame/FrameStore.ts:608](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L608)

##### Returns

`BeamProperties` | `null`

***

### centerMovement

#### Get Signature

```ts
get centerMovement(): Point2D;
```

Defined in: [src/stores/Frame/FrameStore.ts:344](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L344)

##### Returns

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

***

### centerWCS

#### Get Signature

```ts
get centerWCS(): WCSPoint2D | null;
```

Defined in: [src/stores/Frame/FrameStore.ts:1491](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L1491)

##### Returns

[`WCSPoint2D`](https://cartavis.org/carta-frontend/next/api/models/classes/WCSPoint2D.md) | `null`

***

### channelInfo

#### Get Signature

```ts
get channelInfo(): ChannelInfo | undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:697](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L697)

##### Returns

[`ChannelInfo`](https://cartavis.org/carta-frontend/next/api/models/interfaces/ChannelInfo.md) | `undefined`

***

### channelType

#### Get Signature

```ts
get channelType(): string;
```

Defined in: [src/stores/Frame/FrameStore.ts:979](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L979)

##### Returns

`string`

***

### channelValueBounds

#### Get Signature

```ts
get channelValueBounds(): any;
```

Defined in: [src/stores/Frame/FrameStore.ts:1290](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L1290)

##### Returns

`any`

***

### contourProgress

#### Get Signature

```ts
get contourProgress(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:1365](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L1365)

##### Returns

`number`

***

### coordinateOptions

#### Get Signature

```ts
get coordinateOptions(): object[];
```

Defined in: [src/stores/Frame/FrameStore.ts:1459](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L1459)

##### Returns

`object`\[]

***

### coordinateOptionsZ

#### Get Signature

```ts
get coordinateOptionsZ(): object[];
```

Defined in: [src/stores/Frame/FrameStore.ts:1465](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L1465)

##### Returns

`object`\[]

***

### defaultZoomAxis

#### Get Signature

```ts
get defaultZoomAxis(): ZoomAxis;
```

Defined in: [src/stores/Frame/FrameStore.ts:805](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L805)

##### Returns

[`ZoomAxis`](https://cartavis.org/carta-frontend/next/api/stores/index.md#zoomaxis)

***

### depthAxisInfo

#### Get Signature

```ts
get depthAxisInfo(): string;
```

Defined in: [src/stores/Frame/FrameStore.ts:1073](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L1073)

##### Returns

`string`

***

### depthNumber

#### Get Signature

```ts
get depthNumber(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:927](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L927)

##### Returns

`number`

***

### dimension

#### Get Signature

```ts
get dimension(): string;
```

Defined in: [src/stores/Frame/FrameStore.ts:932](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L932)

##### Returns

`string`

***

### dirX

#### Get Signature

```ts
get dirX(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:949](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L949)

##### Returns

`number`

***

### dirXLabel

#### Get Signature

```ts
get dirXLabel(): string;
```

Defined in: [src/stores/Frame/FrameStore.ts:1040](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L1040)

##### Returns

`string`

***

### dirXNumber

#### Get Signature

```ts
get dirXNumber(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:907](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L907)

##### Returns

`number`

***

### dirY

#### Get Signature

```ts
get dirY(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:954](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L954)

##### Returns

`number`

***

### dirYLabel

#### Get Signature

```ts
get dirYLabel(): string;
```

Defined in: [src/stores/Frame/FrameStore.ts:1044](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L1044)

##### Returns

`string`

***

### dirYNumber

#### Get Signature

```ts
get dirYNumber(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:912](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L912)

##### Returns

`number`

***

### dynamicLayout

#### Get Signature

```ts
get dynamicLayout(): object;
```

Defined in: [src/stores/Frame/FrameStore.ts:1521](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L1521)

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

Defined in: [src/stores/Frame/FrameStore.ts:1200](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L1200)

##### Returns

`number`

***

### effectiveZoomLevel

#### Get Signature

```ts
get effectiveZoomLevel(): Point2D;
```

Defined in: [src/stores/Frame/FrameStore.ts:352](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L352)

##### Returns

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

***

### filename

#### Get Signature

```ts
get filename(): string;
```

Defined in: [src/stores/Frame/FrameStore.ts:332](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L332)

##### Returns

`string`

***

### fovSize

#### Get Signature

```ts
get fovSize(): Point2D;
```

Defined in: [src/stores/Frame/FrameStore.ts:503](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L503)

##### Returns

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

***

### fovSizeWCS

#### Get Signature

```ts
get fovSizeWCS(): WCSPoint2D;
```

Defined in: [src/stores/Frame/FrameStore.ts:507](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L507)

##### Returns

[`WCSPoint2D`](https://cartavis.org/carta-frontend/next/api/models/classes/WCSPoint2D.md)

***

### hasLinearStokes

#### Get Signature

```ts
get hasLinearStokes(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1413](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L1413)

##### Returns

`boolean`

***

### hasSharedRegions

#### Get Signature

```ts
get hasSharedRegions(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:364](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L364)

##### Returns

`boolean`

***

### hasSquarePixels

#### Get Signature

```ts
get hasSquarePixels(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:396](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L396)

##### Returns

`boolean`

***

### hasStokes

#### Get Signature

```ts
get hasStokes(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1282](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L1282)

##### Returns

`boolean`

***

### hasVisibleBeam

#### Get Signature

```ts
get hasVisibleBeam(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:693](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L693)

##### Returns

`boolean`

***

### headerRestFreq

#### Get Signature

```ts
get headerRestFreq(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:1487](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L1487)

##### Returns

`number`

***

### headerUnit

#### Get Signature

```ts
get headerUnit(): string | undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:577](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L577)

##### Returns

`string` | `undefined`

***

### id

#### Get Signature

```ts
get id(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:340](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L340)

The unique identifier of the frame.

##### Returns

`number`

***

### intensityConfig

#### Get Signature

```ts
get intensityConfig(): IntensityConfig;
```

Defined in: [src/stores/Frame/FrameStore.ts:828](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L828)

##### Returns

[`IntensityConfig`](https://cartavis.org/carta-frontend/next/api/models/index.md#intensityconfig)

***

### isAxisZoomable

#### Get Signature

```ts
get isAxisZoomable(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:348](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L348)

##### Returns

`boolean`

***

### isCoordChannel

#### Get Signature

```ts
get isCoordChannel(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1241](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L1241)

##### Returns

`boolean`

***

### isCoordChannelSecondary

#### Get Signature

```ts
get isCoordChannelSecondary(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1245](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L1245)

##### Returns

`boolean`

***

### isCoordVelocity

#### Get Signature

```ts
get isCoordVelocity(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1249](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L1249)

##### Returns

`boolean`

***

### isCursorValueCurrent

#### Get Signature

```ts
get isCursorValueCurrent(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1332](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L1332)

##### Returns

`boolean`

***

### isNormalImage

#### Get Signature

```ts
get isNormalImage(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:392](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L392)

##### Returns

`boolean`

***

### isPreview

#### Get Signature

```ts
get isPreview(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1504](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L1504)

##### Returns

`boolean`

***

### isPVImage

#### Get Signature

```ts
get isPVImage(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:790](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L790)

##### Returns

`boolean`

***

### isRenderable

#### Get Signature

```ts
get isRenderable(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:573](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L573)

##### Returns

`boolean`

***

### isRestFrameActive

#### Get Signature

```ts
get isRestFrameActive(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1196](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L1196)

##### Returns

`boolean`

***

### isRestFrameSupported

#### Get Signature

```ts
get isRestFrameSupported(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1192](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L1192)

##### Returns

`boolean`

***

### isRestFreqEditable

#### Get Signature

```ts
get isRestFreqEditable(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1234](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L1234)

##### Returns

`boolean`

***

### isSecondarySpectralPropsEqual

#### Get Signature

```ts
get isSecondarySpectralPropsEqual(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1223](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L1223)

##### Returns

`boolean`

***

### isSpectralAxisNonlinear

#### Get Signature

```ts
get isSpectralAxisNonlinear(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1181](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L1181)

##### Returns

`boolean`

***

### isSpectralChannel

#### Get Signature

```ts
get isSpectralChannel(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:975](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L975)

##### Returns

`boolean`

***

### isSpectralCoordinateConvertible

#### Get Signature

```ts
get isSpectralCoordinateConvertible(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1167](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L1167)

##### Returns

`boolean`

***

### isSpectralPropsEqual

#### Get Signature

```ts
get isSpectralPropsEqual(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1212](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L1212)

##### Returns

`boolean`

***

### isSpectralSystemConvertible

#### Get Signature

```ts
get isSpectralSystemConvertible(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1174](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L1174)

##### Returns

`boolean`

***

### isStretchedToView

#### Get Signature

```ts
get isStretchedToView(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:388](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L388)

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

Defined in: [src/stores/Frame/FrameStore.ts:971](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L971)

##### Returns

`boolean`

***

### isUVImage

#### Get Signature

```ts
get isUVImage(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1113](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L1113)

##### Returns

`boolean`

***

### isXY

#### Get Signature

```ts
get isXY(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:963](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L963)

##### Returns

`boolean`

***

### isYX

#### Get Signature

```ts
get isYX(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:967](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L967)

##### Returns

`boolean`

***

### maxMip

#### Get Signature

```ts
get maxMip(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:368](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L368)

##### Returns

`number`

***

### nativeSpectralCoordinate

#### Get Signature

```ts
get nativeSpectralCoordinate(): string | undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:1253](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L1253)

##### Returns

`string` | `undefined`

***

### numChannels

#### Get Signature

```ts
get numChannels(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:1286](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L1286)

##### Returns

`number`

***

### obsTimeMjdUtc

#### Get Signature

```ts
get obsTimeMjdUtc(): number | undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:1016](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L1016)

##### Returns

`number` | `undefined`

***

### offsetCenterWCS

#### Get Signature

```ts
get offsetCenterWCS(): WCSPoint2D;
```

Defined in: [src/stores/Frame/FrameStore.ts:2950](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L2950)

##### Returns

[`WCSPoint2D`](https://cartavis.org/carta-frontend/next/api/models/classes/WCSPoint2D.md)

***

### polarizationInfo

#### Get Signature

```ts
get polarizationInfo(): string[];
```

Defined in: [src/stores/Frame/FrameStore.ts:1453](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L1453)

##### Returns

`string`\[]

***

### polarizations

#### Get Signature

```ts
get polarizations(): Polarizations[];
```

Defined in: [src/stores/Frame/FrameStore.ts:1427](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L1427)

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

Defined in: [src/stores/Frame/FrameStore.ts:1508](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L1508)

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

Defined in: [src/stores/Frame/FrameStore.ts:356](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L356)

##### Returns

[`RegionSetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionSetStore.md)

***

### renderConfigSiblings

#### Get Signature

```ts
get renderConfigSiblings(): FrameStore[];
```

Defined in: [src/stores/Frame/FrameStore.ts:1321](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L1321)

##### Returns

`FrameStore`\[]

***

### renderedAxesNumbers

#### Get Signature

```ts
get renderedAxesNumbers(): [number, number];
```

Defined in: [src/stores/Frame/FrameStore.ts:937](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L937)

##### Returns

\[`number`, `number`]

***

### renderHeight

#### Get Signature

```ts
get renderHeight(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:569](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L569)

##### Returns

`number`

***

### renderWidth

#### Get Signature

```ts
get renderWidth(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:565](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L565)

##### Returns

`number`

***

### requiredFrameView

#### Get Signature

```ts
get requiredFrameView(): FrameView;
```

Defined in: [src/stores/Frame/FrameStore.ts:424](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L424)

##### Returns

[`FrameView`](https://cartavis.org/carta-frontend/next/api/models/interfaces/FrameView.md)

***

### requiredPolarization

#### Get Signature

```ts
get requiredPolarization(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:1471](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L1471)

##### Returns

`number`

***

### requiredPolarizationIndex

#### Get Signature

```ts
get requiredPolarizationIndex(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:1479](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L1479)

##### Returns

`number`

***

### requiredPolarizationInfo

#### Get Signature

```ts
get requiredPolarizationInfo(): string;
```

Defined in: [src/stores/Frame/FrameStore.ts:1475](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L1475)

##### Returns

`string`

***

### requiredTiles

#### Get Signature

```ts
get requiredTiles(): [TileCoordinate[], Point2D];
```

Defined in: [src/stores/Frame/FrameStore.ts:482](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L482)

##### Returns

\[[`TileCoordinate`](https://cartavis.org/carta-frontend/next/api/models/classes/TileCoordinate.md)\[], [`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)]

***

### requiredUnit

#### Get Signature

```ts
get requiredUnit(): string | undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:591](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L591)

##### Returns

`string` | `undefined`

***

### restFrameFactor

#### Get Signature

```ts
get restFrameFactor(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:1204](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L1204)

##### Returns

`number`

***

### restFrameRadialVelocity

#### Get Signature

```ts
get restFrameRadialVelocity(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:1208](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L1208)

##### Returns

`number`

***

### shouldShowBeamForAllChannels

#### Get Signature

```ts
get shouldShowBeamForAllChannels(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:604](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L604)

##### Returns

`boolean`

***

### spatialSiblings

#### Get Signature

```ts
get spatialSiblings(): FrameStore[];
```

Defined in: [src/stores/Frame/FrameStore.ts:1310](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L1310)

##### Returns

`FrameStore`\[]

***

### spatialTransform

#### Get Signature

```ts
get spatialTransform(): Transform2D | null;
```

Defined in: [src/stores/Frame/FrameStore.ts:519](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L519)

##### Returns

[`Transform2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Transform2D.md) | `null`

***

### spectral

#### Get Signature

```ts
get spectral(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:959](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L959)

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

Defined in: [src/stores/Frame/FrameStore.ts:1131](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L1131)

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

Defined in: [src/stores/Frame/FrameStore.ts:1257](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L1257)

##### Returns

`string`

***

### spectralCoordinateSecondary

#### Get Signature

```ts
get spectralCoordinateSecondary(): string;
```

Defined in: [src/stores/Frame/FrameStore.ts:1261](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L1261)

##### Returns

`string`

***

### spectralInfo

#### Get Signature

```ts
get spectralInfo(): SpectralInfo;
```

Defined in: [src/stores/Frame/FrameStore.ts:763](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L763)

##### Returns

[`SpectralInfo`](https://cartavis.org/carta-frontend/next/api/models/interfaces/SpectralInfo.md)

***

### spectralLabel

#### Get Signature

```ts
get spectralLabel(): string | undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:1265](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L1265)

##### Returns

`string` | `undefined`

***

### spectralNumber

#### Get Signature

```ts
get spectralNumber(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:917](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L917)

##### Returns

`number`

***

### spectralSiblings

#### Get Signature

```ts
get spectralSiblings(): FrameStore[];
```

Defined in: [src/stores/Frame/FrameStore.ts:1299](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L1299)

##### Returns

`FrameStore`\[]

***

### spectralUnitStr

#### Get Signature

```ts
get spectralUnitStr(): string;
```

Defined in: [src/stores/Frame/FrameStore.ts:1274](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L1274)

##### Returns

`string`

***

### stokesInfo

#### Get Signature

```ts
get stokesInfo(): string[];
```

Defined in: [src/stores/Frame/FrameStore.ts:1420](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L1420)

##### Returns

`string`\[]

***

### stokesNumber

#### Get Signature

```ts
get stokesNumber(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:922](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L922)

##### Returns

`number`

***

### stokesOptions

#### Get Signature

```ts
get stokesOptions(): object[];
```

Defined in: [src/stores/Frame/FrameStore.ts:1386](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L1386)

##### Returns

`object`\[]

***

### transformedWcsInfo

#### Get Signature

```ts
get transformedWcsInfo(): any;
```

Defined in: [src/stores/Frame/FrameStore.ts:533](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L533)

##### Returns

`any`

***

### unitFrameView

#### Get Signature

```ts
get unitFrameView(): FrameView;
```

Defined in: [src/stores/Frame/FrameStore.ts:404](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L404)

##### Returns

[`FrameView`](https://cartavis.org/carta-frontend/next/api/models/interfaces/FrameView.md)

***

### uvAxis

#### Get Signature

```ts
get uvAxis(): number | undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:1117](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L1117)

##### Returns

`number` | `undefined`

## Methods

### addFittingModelImage()

```ts
addFittingModelImage(frame): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:4117](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L4117)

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

Defined in: [src/stores/Frame/FrameStore.ts:4123](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L4123)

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

Defined in: [src/stores/Frame/FrameStore.ts:4047](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L4047)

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

Defined in: [src/stores/Frame/FrameStore.ts:4074](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L4074)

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

Defined in: [src/stores/Frame/FrameStore.ts:4037](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L4037)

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

Defined in: [src/stores/Frame/FrameStore.ts:3926](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L3926)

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

Defined in: [src/stores/Frame/FrameStore.ts:4003](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L4003)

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

Defined in: [src/stores/Frame/FrameStore.ts:3676](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L3676)

#### Returns

`void`

***

### applyPVWcsSettings()

```ts
applyPVWcsSettings(): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:2079](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L2079)

#### Returns

`void`

***

### applyVectorOverlay()

```ts
applyVectorOverlay(): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:3719](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L3719)

#### Returns

`void`

***

### clearContours()

```ts
clearContours(shouldUpdateBackend?): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:3704](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L3704)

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

Defined in: [src/stores/Frame/FrameStore.ts:4030](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L4030)

#### Returns

`void`

***

### clearSpatialReference()

```ts
clearSpatialReference(shouldMoveRegions?): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:3873](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L3873)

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

Defined in: [src/stores/Frame/FrameStore.ts:3991](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L3991)

#### Returns

`void`

***

### clearVectorOverlay()

```ts
clearVectorOverlay(shouldUpdateBackend?): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:3751](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L3751)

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

Defined in: [src/stores/Frame/FrameStore.ts:2543](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L2543)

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

Defined in: [src/stores/Frame/FrameStore.ts:2547](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L2547)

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

Defined in: [src/stores/Frame/FrameStore.ts:1984](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L1984)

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

Defined in: [src/stores/Frame/FrameStore.ts:1965](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L1965)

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

Defined in: [src/stores/Frame/FrameStore.ts:2551](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L2551)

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

Defined in: [src/stores/Frame/FrameStore.ts:2555](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L2555)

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

Defined in: [src/stores/Frame/FrameStore.ts:2539](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L2539)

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

Defined in: [src/stores/Frame/FrameStore.ts:1830](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L1830)

#### Returns

`void`

***

### endMoving()

```ts
endMoving(): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:3672](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L3672)

#### Returns

`void`

***

### findChannelIndexByValue()

```ts
findChannelIndexByValue(x): number | undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:2708](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L2708)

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

Defined in: [src/stores/Frame/FrameStore.ts:2718](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L2718)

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

Defined in: [src/stores/Frame/FrameStore.ts:2743](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L2743)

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

Defined in: [src/stores/Frame/FrameStore.ts:3613](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L3613)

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

Defined in: [src/stores/Frame/FrameStore.ts:2795](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L2795)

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

Defined in: [src/stores/Frame/FrameStore.ts:612](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L612)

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

Defined in: [src/stores/Frame/FrameStore.ts:2662](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L2662)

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

Defined in: [src/stores/Frame/FrameStore.ts:2637](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L2637)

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

Defined in: [src/stores/Frame/FrameStore.ts:2559](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L2559)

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

Defined in: [src/stores/Frame/FrameStore.ts:858](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L858)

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

Defined in: [src/stores/Frame/FrameStore.ts:2518](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L2518)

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

Defined in: [src/stores/Frame/FrameStore.ts:2694](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L2694)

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

Defined in: [src/stores/Frame/FrameStore.ts:2701](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L2701)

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

Defined in: [src/stores/Frame/FrameStore.ts:832](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L832)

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

Defined in: [src/stores/Frame/FrameStore.ts:2535](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L2535)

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

Defined in: [src/stores/Frame/FrameStore.ts:2767](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L2767)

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

Defined in: [src/stores/Frame/FrameStore.ts:2531](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L2531)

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

Defined in: [src/stores/Frame/FrameStore.ts:2687](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L2687)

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

Defined in: [src/stores/Frame/FrameStore.ts:3350](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L3350)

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

Defined in: [src/stores/Frame/FrameStore.ts:3655](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L3655)

Fits the zoom again after the size of the view changes, to the same image as the last time. Keeps a zoom that was
set after the last fit. Does nothing for a matched image, because it follows its reference.

#### Returns

`void`

***

### refreshCursorInfo()

```ts
refreshCursorInfo(): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:2623](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L2623)

Formats the cursor position again, in the current system and number format.

#### Returns

`void`

***

### removeCatalogControlMap()

```ts
removeCatalogControlMap(frame): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:2677](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L2677)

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

Defined in: [src/stores/Frame/FrameStore.ts:2652](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L2652)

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

Defined in: [src/stores/Frame/FrameStore.ts:4053](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L4053)

#### Returns

`void`

***

### removePvImage()

```ts
removePvImage(): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:4080](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L4080)

#### Returns

`void`

***

### removeSecondaryRasterScalingImage()

```ts
removeSecondaryRasterScalingImage(frame): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:4043](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L4043)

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

Defined in: [src/stores/Frame/FrameStore.ts:3932](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L3932)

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

Defined in: [src/stores/Frame/FrameStore.ts:4009](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L4009)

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

Defined in: [src/stores/Frame/FrameStore.ts:4129](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L4129)

#### Returns

`void`

***

### resetMomentRequestState()

```ts
resetMomentRequestState(): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:4065](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L4065)

#### Returns

`void`

***

### resetPvRequestState()

```ts
resetPvRequestState(): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:4092](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L4092)

#### Returns

`void`

***

### setAnimationRange()

```ts
setAnimationRange(range): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:3664](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L3664)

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

Defined in: [src/stores/Frame/FrameStore.ts:3382](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L3382)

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

Defined in: [src/stores/Frame/FrameStore.ts:3478](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L3478)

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

Defined in: [src/stores/Frame/FrameStore.ts:3509](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L3509)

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

Defined in: [src/stores/Frame/FrameStore.ts:3276](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L3276)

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

Defined in: [src/stores/Frame/FrameStore.ts:3317](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L3317)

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

Defined in: [src/stores/Frame/FrameStore.ts:2629](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L2629)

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

Defined in: [src/stores/Frame/FrameStore.ts:3522](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L3522)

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

Defined in: [src/stores/Frame/FrameStore.ts:3551](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L3551)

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

Defined in: [src/stores/Frame/FrameStore.ts:4113](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L4113)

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

Defined in: [src/stores/Frame/FrameStore.ts:4105](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L4105)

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

Defined in: [src/stores/Frame/FrameStore.ts:4109](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L4109)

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

Defined in: [src/stores/Frame/FrameStore.ts:4197](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L4197)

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

Defined in: [src/stores/Frame/FrameStore.ts:4097](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L4097)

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

Defined in: [src/stores/Frame/FrameStore.ts:4145](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L4145)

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

Defined in: [src/stores/Frame/FrameStore.ts:4057](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L4057)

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

Defined in: [src/stores/Frame/FrameStore.ts:4084](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L4084)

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

Defined in: [src/stores/Frame/FrameStore.ts:4101](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L4101)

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

Defined in: [src/stores/Frame/FrameStore.ts:2971](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L2971)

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

Defined in: [src/stores/Frame/FrameStore.ts:3010](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L3010)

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

Defined in: [src/stores/Frame/FrameStore.ts:4137](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L4137)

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

Defined in: [src/stores/Frame/FrameStore.ts:4013](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L4013)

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

Defined in: [src/stores/Frame/FrameStore.ts:3169](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L3169)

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

Defined in: [src/stores/Frame/FrameStore.ts:3205](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L3205)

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

Defined in: [src/stores/Frame/FrameStore.ts:3177](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L3177)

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

Defined in: [src/stores/Frame/FrameStore.ts:3212](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L3212)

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

Defined in: [src/stores/Frame/FrameStore.ts:3198](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L3198)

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

Defined in: [src/stores/Frame/FrameStore.ts:3184](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L3184)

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

Defined in: [src/stores/Frame/FrameStore.ts:3191](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L3191)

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

Defined in: [src/stores/Frame/FrameStore.ts:2889](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L2889)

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

Defined in: [src/stores/Frame/FrameStore.ts:3768](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L3768)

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

Defined in: [src/stores/Frame/FrameStore.ts:3122](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L3122)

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

Defined in: [src/stores/Frame/FrameStore.ts:3141](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L3141)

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

Defined in: [src/stores/Frame/FrameStore.ts:3115](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L3115)

#### Returns

`void`

***

### setSpectralReference()

```ts
setSpectralReference(frame): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:3937](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L3937)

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

Defined in: [src/stores/Frame/FrameStore.ts:3155](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L3155)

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

Defined in: [src/stores/Frame/FrameStore.ts:3286](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L3286)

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

Defined in: [src/stores/Frame/FrameStore.ts:3300](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L3300)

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

Defined in: [src/stores/Frame/FrameStore.ts:4070](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L4070)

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

Defined in: [src/stores/Frame/FrameStore.ts:2633](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L2633)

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

Defined in: [src/stores/Frame/FrameStore.ts:3369](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L3369)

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

Defined in: [src/stores/Frame/FrameStore.ts:3389](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L3389)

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

Defined in: [src/stores/Frame/FrameStore.ts:3668](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L3668)

#### Returns

`void`

***

### toggleOffsetCoord()

```ts
toggleOffsetCoord(): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:2877](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L2877)

Toggle of the offset coordinates. This function initially sets the current view center (instead of the image center) as the offset center.
The offset coordinates stay off when that center is outside the sky.

#### Returns

`void`

***

### updateCursorRegion()

```ts
updateCursorRegion(pos): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:3560](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L3560)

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

Defined in: [src/stores/Frame/FrameStore.ts:3222](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L3222)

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

Defined in: [src/stores/Frame/FrameStore.ts:3261](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L3261)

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

Defined in: [src/stores/Frame/FrameStore.ts:2944](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L2944)

#### Returns

`void`

***

### updatePreviewData()

```ts
updatePreviewData(previewData): Generator<void, void, unknown>;
```

Defined in: [src/stores/Frame/FrameStore.ts:4152](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L4152)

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

Defined in: [src/stores/Frame/FrameStore.ts:4061](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L4061)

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

Defined in: [src/stores/Frame/FrameStore.ts:4088](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L4088)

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

Defined in: [src/stores/Frame/FrameStore.ts:1854](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L1854)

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

Defined in: [src/stores/Frame/FrameStore.ts:3594](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L3594)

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

Defined in: [src/stores/Frame/FrameStore.ts:3403](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L3403)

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

Defined in: [src/stores/Frame/FrameStore.ts:3396](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L3396)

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

Defined in: [src/stores/Frame/FrameStore.ts:3422](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L3422)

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

Defined in: [src/stores/Frame/FrameStore.ts:3437](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L3437)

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

Defined in: [src/stores/Frame/FrameStore.ts:3446](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L3446)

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

Defined in: [src/stores/Frame/FrameStore.ts:3461](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L3461)

#### Parameters

##### wcsY

`string`

#### Returns

`boolean`
