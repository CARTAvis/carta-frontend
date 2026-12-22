> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: FrameStore

Defined in: [src/stores/Frame/FrameStore.ts:186](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L186)

## Constructors

### Constructor

```ts
new FrameStore(frameInfo, pvGeneratorWidget?): FrameStore;
```

Defined in: [src/stores/Frame/FrameStore.ts:1515](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L1515)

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

Defined in: [src/stores/Frame/FrameStore.ts:274](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L274)

***

### axisZoomLevel

```ts
axisZoomLevel: Point2D;
```

Defined in: [src/stores/Frame/FrameStore.ts:268](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L268)

***

### center

```ts
center: Point2D;
```

Defined in: [src/stores/Frame/FrameStore.ts:259](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L259)

View center in pixel coordinates

***

### channel

```ts
channel: number = 0;
```

Defined in: [src/stores/Frame/FrameStore.ts:271](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L271)

***

### channelMapInnerOverlayStore

```ts
readonly channelMapInnerOverlayStore: ChannelMapInnerOverlayStore;
```

Defined in: [src/stores/Frame/FrameStore.ts:222](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L222)

***

### channelMapOuterOverlayStore

```ts
readonly channelMapOuterOverlayStore: ChannelMapOuterOverlayStore;
```

Defined in: [src/stores/Frame/FrameStore.ts:221](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L221)

***

### channelSecondaryValues

```ts
channelSecondaryValues: number[] = [];
```

Defined in: [src/stores/Frame/FrameStore.ts:255](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L255)

***

### channelSelectionToken

```ts
channelSelectionToken: object = {};
```

Defined in: [src/stores/Frame/FrameStore.ts:322](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L322)

Identity token used to invalidate delayed channel input after a later selection.

***

### channelValues

```ts
channelValues: number[] = [];
```

Defined in: [src/stores/Frame/FrameStore.ts:254](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L254)

***

### colorbarLabelCustomText

```ts
colorbarLabelCustomText: string = "arbitrary units";
```

Defined in: [src/stores/Frame/FrameStore.ts:281](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L281)

***

### colorbarStore

```ts
readonly colorbarStore: ColorbarStore;
```

Defined in: [src/stores/Frame/FrameStore.ts:223](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L223)

***

### contourConfig

```ts
readonly contourConfig: ContourConfigStore;
```

Defined in: [src/stores/Frame/FrameStore.ts:235](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L235)

***

### contourStores

```ts
contourStores: Map<number, ContourStore>;
```

Defined in: [src/stores/Frame/FrameStore.ts:277](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L277)

***

### currentCompressionQuality

```ts
currentCompressionQuality: number = 100;
```

Defined in: [src/stores/Frame/FrameStore.ts:276](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L276)

***

### currentFrameView

```ts
currentFrameView: FrameView | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:275](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L275)

***

### cursorInfo

```ts
cursorInfo: CursorInfo | undefined = undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:264](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L264)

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

Defined in: [src/stores/Frame/FrameStore.ts:265](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L265)

***

### defaultColorbarLabelText

```ts
readonly defaultColorbarLabelText: string;
```

Defined in: [src/stores/Frame/FrameStore.ts:284](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L284)

The colorbar label text that the image starts with.

***

### defaultTitleText

```ts
readonly defaultTitleText: string;
```

Defined in: [src/stores/Frame/FrameStore.ts:286](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L286)

The title text that the image starts with.

***

### defaultWcsEpoch

```ts
readonly defaultWcsEpoch: string;
```

Defined in: [src/stores/Frame/FrameStore.ts:218](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L218)

***

### defaultWcsEquinox

```ts
readonly defaultWcsEquinox: string;
```

Defined in: [src/stores/Frame/FrameStore.ts:217](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L217)

***

### defaultWcsSystem

```ts
readonly defaultWcsSystem: SystemType;
```

Defined in: [src/stores/Frame/FrameStore.ts:216](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L216)

***

### fittingLog

```ts
fittingLog: string = "";
```

Defined in: [src/stores/Frame/FrameStore.ts:303](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L303)

***

### fittingModelImage

```ts
fittingModelImage: FrameStore | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:304](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L304)

***

### fittingResidualImage

```ts
fittingResidualImage: FrameStore | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:305](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L305)

***

### fittingResult

```ts
fittingResult: string = "";
```

Defined in: [src/stores/Frame/FrameStore.ts:301](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L301)

***

### fittingResultRegionParams

```ts
fittingResultRegionParams: object[] = [];
```

Defined in: [src/stores/Frame/FrameStore.ts:302](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L302)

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

Defined in: [src/stores/Frame/FrameStore.ts:219](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L219)

***

### generatedPVRegionId

```ts
generatedPVRegionId: number = 0;
```

Defined in: [src/stores/Frame/FrameStore.ts:300](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L300)

***

### generation

```ts
generation: ImageGeneration | undefined = undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:297](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L297)

How a moment, PV, HiPS or image fitting image was made, so that a workspace can make it again.

***

### hasAipsBeamSupport

```ts
hasAipsBeamSupport: boolean | undefined = undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:299](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L299)

Whether the backend opened the image with AIPS beam support. It is undefined for an image that is not opened from a file.

***

### intensityUnit

```ts
intensityUnit: string | undefined = undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:316](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L316)

***

### isCursorMoving

```ts
isCursorMoving: boolean = false;
```

Defined in: [src/stores/Frame/FrameStore.ts:266](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L266)

***

### isDisposed

```ts
isDisposed: boolean = false;
```

Defined in: [src/stores/Frame/FrameStore.ts:230](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L230)

***

### isMoving

```ts
isMoving: boolean = false;
```

Defined in: [src/stores/Frame/FrameStore.ts:278](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L278)

***

### isOffsetCoord

```ts
isOffsetCoord: boolean = false;
```

Defined in: [src/stores/Frame/FrameStore.ts:318](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L318)

***

### isRequestingMoments

```ts
isRequestingMoments: boolean = false;
```

Defined in: [src/stores/Frame/FrameStore.ts:307](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L307)

***

### isRequestingPV

```ts
isRequestingPV: boolean = false;
```

Defined in: [src/stores/Frame/FrameStore.ts:309](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L309)

***

### isRequestPVCancelling

```ts
isRequestPVCancelling: boolean = false;
```

Defined in: [src/stores/Frame/FrameStore.ts:311](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L311)

***

### isRestFrameEnabled

```ts
isRestFrameEnabled: boolean = false;
```

Defined in: [src/stores/Frame/FrameStore.ts:249](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L249)

***

### isRestFrameShiftInputValid

```ts
isRestFrameShiftInputValid: boolean = true;
```

Defined in: [src/stores/Frame/FrameStore.ts:253](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L253)

***

### isValidWcs

```ts
readonly isValidWcs: boolean = false;
```

Defined in: [src/stores/Frame/FrameStore.ts:215](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L215)

***

### isZooming

```ts
isZooming: boolean = false;
```

Defined in: [src/stores/Frame/FrameStore.ts:279](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L279)

***

### momentImages

```ts
momentImages: FrameStore[] = [];
```

Defined in: [src/stores/Frame/FrameStore.ts:294](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L294)

***

### offsetCenter

```ts
offsetCenter: Point2D | undefined = undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:263](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L263)

View center for the relative coordinate in pixel coordinates

***

### overlayBeamSettings

```ts
overlayBeamSettings: OverlayBeamStore;
```

Defined in: [src/stores/Frame/FrameStore.ts:287](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L287)

***

### overlayStore

```ts
readonly overlayStore: OverlayStore;
```

Defined in: [src/stores/Frame/FrameStore.ts:220](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L220)

***

### pixelUnitSizeArcsec

```ts
readonly pixelUnitSizeArcsec: Point2D | null;
```

Defined in: [src/stores/Frame/FrameStore.ts:198](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L198)

***

### pointShapeCache

```ts
pointShapeCache: PointAnnotationShape;
```

Defined in: [src/stores/Frame/FrameStore.ts:239](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L239)

***

### previewPVRasterData

```ts
previewPVRasterData: Float32Array;
```

Defined in: [src/stores/Frame/FrameStore.ts:315](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L315)

***

### pvImages

```ts
pvImages: FrameStore[] = [];
```

Defined in: [src/stores/Frame/FrameStore.ts:295](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L295)

***

### rasterScalingReference

```ts
rasterScalingReference: FrameStore | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:290](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L290)

***

### renderConfig

```ts
readonly renderConfig: RenderConfigStore;
```

Defined in: [src/stores/Frame/FrameStore.ts:234](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L234)

***

### requestingMomentsProgress

```ts
requestingMomentsProgress: number = 0;
```

Defined in: [src/stores/Frame/FrameStore.ts:308](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L308)

***

### requestingPVProgress

```ts
requestingPVProgress: number = 0;
```

Defined in: [src/stores/Frame/FrameStore.ts:310](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L310)

***

### requiredChannel

```ts
requiredChannel: number = 0;
```

Defined in: [src/stores/Frame/FrameStore.ts:273](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L273)

***

### requiredFrameViewForRegionRender

```ts
requiredFrameViewForRegionRender: FrameView;
```

Defined in: [src/stores/Frame/FrameStore.ts:209](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L209)

***

### requiredStokes

```ts
requiredStokes: number = 0;
```

Defined in: [src/stores/Frame/FrameStore.ts:272](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L272)

***

### restFrameRedshift

```ts
restFrameRedshift: number = 0;
```

Defined in: [src/stores/Frame/FrameStore.ts:250](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L250)

***

### restFrameShiftMode

```ts
restFrameShiftMode: RestFrameShiftMode = PreferenceStore.Instance.imageViewRestFrameShiftMode;
```

Defined in: [src/stores/Frame/FrameStore.ts:251](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L251)

***

### restFrameVelocityConvention

```ts
restFrameVelocityConvention: VelocityConvention = PreferenceStore.Instance.imageViewRestFrameVelocityConvention;
```

Defined in: [src/stores/Frame/FrameStore.ts:252](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L252)

***

### restFreqStore

```ts
restFreqStore: RestFreqStore;
```

Defined in: [src/stores/Frame/FrameStore.ts:232](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L232)

***

### secondaryRasterScalingImages

```ts
secondaryRasterScalingImages: FrameStore[] = [];
```

Defined in: [src/stores/Frame/FrameStore.ts:293](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L293)

***

### secondarySpatialImages

```ts
secondarySpatialImages: FrameStore[] = [];
```

Defined in: [src/stores/Frame/FrameStore.ts:291](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L291)

***

### secondarySpectralImages

```ts
secondarySpectralImages: FrameStore[] = [];
```

Defined in: [src/stores/Frame/FrameStore.ts:292](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L292)

***

### skyRefIs

```ts
skyRefIs: SkyRefIs = SkyRefIs.Origin;
```

Defined in: [src/stores/Frame/FrameStore.ts:319](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L319)

***

### spatialReference

```ts
spatialReference: FrameStore | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:288](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L288)

***

### spatialTransformAST

```ts
spatialTransformAST: any = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:227](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L227)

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

Defined in: [src/stores/Frame/FrameStore.ts:225](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L225)

***

### spectralReference

```ts
spectralReference: FrameStore | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:289](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L289)

***

### spectralSystem

```ts
spectralSystem: SpectralSystem | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:248](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L248)

***

### spectralSystemsSupported

```ts
spectralSystemsSupported: SpectralSystem[] | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:226](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L226)

***

### spectralType

```ts
spectralType: SpectralType | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:244](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L244)

***

### spectralTypeSecondary

```ts
spectralTypeSecondary: SpectralType | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:246](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L246)

***

### spectralUnit

```ts
spectralUnit: SpectralUnit | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:245](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L245)

***

### spectralUnitSecondary

```ts
spectralUnitSecondary: SpectralUnit | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:247](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L247)

***

### stokes

```ts
stokes: number = 0;
```

Defined in: [src/stores/Frame/FrameStore.ts:270](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L270)

***

### stokesFiles

```ts
stokesFiles: StokesFile[] = [];
```

Defined in: [src/stores/Frame/FrameStore.ts:313](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L313)

***

### titleCustomText

```ts
titleCustomText: string = "";
```

Defined in: [src/stores/Frame/FrameStore.ts:282](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L282)

***

### updatePreviewDataGenerator

```ts
updatePreviewDataGenerator: Generator;
```

Defined in: [src/stores/Frame/FrameStore.ts:4057](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L4057)

***

### vectorOverlayConfig

```ts
readonly vectorOverlayConfig: VectorOverlayConfigStore;
```

Defined in: [src/stores/Frame/FrameStore.ts:236](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L236)

***

### vectorOverlayStore

```ts
readonly vectorOverlayStore: VectorOverlayStore;
```

Defined in: [src/stores/Frame/FrameStore.ts:237](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L237)

***

### wcsInfo

```ts
wcsInfo: FrameSet;
```

Defined in: [src/stores/Frame/FrameStore.ts:211](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L211)

***

### wcsInfo3D

```ts
readonly wcsInfo3D: FrameSet;
```

Defined in: [src/stores/Frame/FrameStore.ts:214](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L214)

***

### wcsInfoForTransformation

```ts
readonly wcsInfoForTransformation: FrameSet;
```

Defined in: [src/stores/Frame/FrameStore.ts:212](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L212)

***

### wcsInfoOffset

```ts
wcsInfoOffset: any = undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:213](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L213)

***

### zoomAxis

```ts
zoomAxis: ZoomAxis = "x";
```

Defined in: [src/stores/Frame/FrameStore.ts:269](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L269)

***

### zoomLevel

```ts
zoomLevel: number = 1;
```

Defined in: [src/stores/Frame/FrameStore.ts:267](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L267)

## Accessors

### aspectRatio

#### Get Signature

```ts
get aspectRatio(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:368](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L368)

##### Returns

`number`

***

### beamAllChannels

#### Get Signature

```ts
get beamAllChannels(): $Properties[];
```

Defined in: [src/stores/Frame/FrameStore.ts:636](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L636)

##### Returns

`$Properties`\[]

***

### beamProperties

#### Get Signature

```ts
get beamProperties(): BeamProperties | null;
```

Defined in: [src/stores/Frame/FrameStore.ts:600](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L600)

##### Returns

`BeamProperties` | `null`

***

### centerMovement

#### Get Signature

```ts
get centerMovement(): Point2D;
```

Defined in: [src/stores/Frame/FrameStore.ts:336](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L336)

##### Returns

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

***

### centerWCS

#### Get Signature

```ts
get centerWCS(): WCSPoint2D | null;
```

Defined in: [src/stores/Frame/FrameStore.ts:1475](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L1475)

##### Returns

[`WCSPoint2D`](https://cartavis.org/carta-frontend/next/api/models/classes/WCSPoint2D.md) | `null`

***

### channelInfo

#### Get Signature

```ts
get channelInfo(): ChannelInfo | undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:689](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L689)

##### Returns

[`ChannelInfo`](https://cartavis.org/carta-frontend/next/api/models/interfaces/ChannelInfo.md) | `undefined`

***

### channelType

#### Get Signature

```ts
get channelType(): string;
```

Defined in: [src/stores/Frame/FrameStore.ts:963](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L963)

##### Returns

`string`

***

### channelValueBounds

#### Get Signature

```ts
get channelValueBounds(): any;
```

Defined in: [src/stores/Frame/FrameStore.ts:1274](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L1274)

##### Returns

`any`

***

### contourProgress

#### Get Signature

```ts
get contourProgress(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:1349](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L1349)

##### Returns

`number`

***

### coordinateOptions

#### Get Signature

```ts
get coordinateOptions(): object[];
```

Defined in: [src/stores/Frame/FrameStore.ts:1443](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L1443)

##### Returns

`object`\[]

***

### coordinateOptionsZ

#### Get Signature

```ts
get coordinateOptionsZ(): object[];
```

Defined in: [src/stores/Frame/FrameStore.ts:1449](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L1449)

##### Returns

`object`\[]

***

### defaultZoomAxis

#### Get Signature

```ts
get defaultZoomAxis(): ZoomAxis;
```

Defined in: [src/stores/Frame/FrameStore.ts:797](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L797)

##### Returns

[`ZoomAxis`](https://cartavis.org/carta-frontend/next/api/stores/index.md#zoomaxis)

***

### depthAxisInfo

#### Get Signature

```ts
get depthAxisInfo(): string;
```

Defined in: [src/stores/Frame/FrameStore.ts:1057](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L1057)

##### Returns

`string`

***

### depthNumber

#### Get Signature

```ts
get depthNumber(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:911](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L911)

##### Returns

`number`

***

### dimension

#### Get Signature

```ts
get dimension(): string;
```

Defined in: [src/stores/Frame/FrameStore.ts:916](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L916)

##### Returns

`string`

***

### dirX

#### Get Signature

```ts
get dirX(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:933](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L933)

##### Returns

`number`

***

### dirXLabel

#### Get Signature

```ts
get dirXLabel(): string;
```

Defined in: [src/stores/Frame/FrameStore.ts:1024](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L1024)

##### Returns

`string`

***

### dirXNumber

#### Get Signature

```ts
get dirXNumber(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:891](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L891)

##### Returns

`number`

***

### dirY

#### Get Signature

```ts
get dirY(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:938](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L938)

##### Returns

`number`

***

### dirYLabel

#### Get Signature

```ts
get dirYLabel(): string;
```

Defined in: [src/stores/Frame/FrameStore.ts:1028](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L1028)

##### Returns

`string`

***

### dirYNumber

#### Get Signature

```ts
get dirYNumber(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:896](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L896)

##### Returns

`number`

***

### dynamicLayout

#### Get Signature

```ts
get dynamicLayout(): object;
```

Defined in: [src/stores/Frame/FrameStore.ts:1505](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L1505)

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

Defined in: [src/stores/Frame/FrameStore.ts:1184](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L1184)

##### Returns

`number`

***

### effectiveZoomLevel

#### Get Signature

```ts
get effectiveZoomLevel(): Point2D;
```

Defined in: [src/stores/Frame/FrameStore.ts:344](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L344)

##### Returns

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

***

### filename

#### Get Signature

```ts
get filename(): string;
```

Defined in: [src/stores/Frame/FrameStore.ts:324](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L324)

##### Returns

`string`

***

### fovSize

#### Get Signature

```ts
get fovSize(): Point2D;
```

Defined in: [src/stores/Frame/FrameStore.ts:495](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L495)

##### Returns

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

***

### fovSizeWCS

#### Get Signature

```ts
get fovSizeWCS(): WCSPoint2D;
```

Defined in: [src/stores/Frame/FrameStore.ts:499](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L499)

##### Returns

[`WCSPoint2D`](https://cartavis.org/carta-frontend/next/api/models/classes/WCSPoint2D.md)

***

### hasLinearStokes

#### Get Signature

```ts
get hasLinearStokes(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1397](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L1397)

##### Returns

`boolean`

***

### hasSharedRegions

#### Get Signature

```ts
get hasSharedRegions(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:356](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L356)

##### Returns

`boolean`

***

### hasSquarePixels

#### Get Signature

```ts
get hasSquarePixels(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:388](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L388)

##### Returns

`boolean`

***

### hasStokes

#### Get Signature

```ts
get hasStokes(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1266](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L1266)

##### Returns

`boolean`

***

### hasVisibleBeam

#### Get Signature

```ts
get hasVisibleBeam(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:685](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L685)

##### Returns

`boolean`

***

### headerRestFreq

#### Get Signature

```ts
get headerRestFreq(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:1471](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L1471)

##### Returns

`number`

***

### headerUnit

#### Get Signature

```ts
get headerUnit(): string | undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:569](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L569)

##### Returns

`string` | `undefined`

***

### id

#### Get Signature

```ts
get id(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:332](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L332)

The unique identifier of the frame.

##### Returns

`number`

***

### intensityConfig

#### Get Signature

```ts
get intensityConfig(): IntensityConfig;
```

Defined in: [src/stores/Frame/FrameStore.ts:820](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L820)

##### Returns

[`IntensityConfig`](https://cartavis.org/carta-frontend/next/api/models/index.md#intensityconfig)

***

### isAxisZoomable

#### Get Signature

```ts
get isAxisZoomable(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:340](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L340)

##### Returns

`boolean`

***

### isCoordChannel

#### Get Signature

```ts
get isCoordChannel(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1225](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L1225)

##### Returns

`boolean`

***

### isCoordChannelSecondary

#### Get Signature

```ts
get isCoordChannelSecondary(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1229](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L1229)

##### Returns

`boolean`

***

### isCoordVelocity

#### Get Signature

```ts
get isCoordVelocity(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1233](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L1233)

##### Returns

`boolean`

***

### isCursorValueCurrent

#### Get Signature

```ts
get isCursorValueCurrent(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1316](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L1316)

##### Returns

`boolean`

***

### isNormalImage

#### Get Signature

```ts
get isNormalImage(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:384](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L384)

##### Returns

`boolean`

***

### isPreview

#### Get Signature

```ts
get isPreview(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1488](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L1488)

##### Returns

`boolean`

***

### isPVImage

#### Get Signature

```ts
get isPVImage(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:782](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L782)

##### Returns

`boolean`

***

### isRenderable

#### Get Signature

```ts
get isRenderable(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:565](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L565)

##### Returns

`boolean`

***

### isRestFrameActive

#### Get Signature

```ts
get isRestFrameActive(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1180](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L1180)

##### Returns

`boolean`

***

### isRestFrameSupported

#### Get Signature

```ts
get isRestFrameSupported(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1176](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L1176)

##### Returns

`boolean`

***

### isRestFreqEditable

#### Get Signature

```ts
get isRestFreqEditable(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1218](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L1218)

##### Returns

`boolean`

***

### isSecondarySpectralPropsEqual

#### Get Signature

```ts
get isSecondarySpectralPropsEqual(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1207](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L1207)

##### Returns

`boolean`

***

### isSpectralAxisNonlinear

#### Get Signature

```ts
get isSpectralAxisNonlinear(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1165](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L1165)

##### Returns

`boolean`

***

### isSpectralChannel

#### Get Signature

```ts
get isSpectralChannel(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:959](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L959)

##### Returns

`boolean`

***

### isSpectralCoordinateConvertible

#### Get Signature

```ts
get isSpectralCoordinateConvertible(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1151](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L1151)

##### Returns

`boolean`

***

### isSpectralPropsEqual

#### Get Signature

```ts
get isSpectralPropsEqual(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1196](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L1196)

##### Returns

`boolean`

***

### isSpectralSystemConvertible

#### Get Signature

```ts
get isSpectralSystemConvertible(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1158](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L1158)

##### Returns

`boolean`

***

### isStretchedToView

#### Get Signature

```ts
get isStretchedToView(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:380](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L380)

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

Defined in: [src/stores/Frame/FrameStore.ts:955](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L955)

##### Returns

`boolean`

***

### isUVImage

#### Get Signature

```ts
get isUVImage(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1097](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L1097)

##### Returns

`boolean`

***

### isXY

#### Get Signature

```ts
get isXY(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:947](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L947)

##### Returns

`boolean`

***

### isYX

#### Get Signature

```ts
get isYX(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:951](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L951)

##### Returns

`boolean`

***

### maxMip

#### Get Signature

```ts
get maxMip(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:360](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L360)

##### Returns

`number`

***

### nativeSpectralCoordinate

#### Get Signature

```ts
get nativeSpectralCoordinate(): string | undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:1237](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L1237)

##### Returns

`string` | `undefined`

***

### numChannels

#### Get Signature

```ts
get numChannels(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:1270](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L1270)

##### Returns

`number`

***

### obsTimeMjdUtc

#### Get Signature

```ts
get obsTimeMjdUtc(): number | undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:1000](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L1000)

##### Returns

`number` | `undefined`

***

### offsetCenterWCS

#### Get Signature

```ts
get offsetCenterWCS(): WCSPoint2D;
```

Defined in: [src/stores/Frame/FrameStore.ts:2914](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L2914)

##### Returns

[`WCSPoint2D`](https://cartavis.org/carta-frontend/next/api/models/classes/WCSPoint2D.md)

***

### polarizationInfo

#### Get Signature

```ts
get polarizationInfo(): string[];
```

Defined in: [src/stores/Frame/FrameStore.ts:1437](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L1437)

##### Returns

`string`\[]

***

### polarizations

#### Get Signature

```ts
get polarizations(): Polarizations[];
```

Defined in: [src/stores/Frame/FrameStore.ts:1411](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L1411)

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

Defined in: [src/stores/Frame/FrameStore.ts:1492](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L1492)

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

Defined in: [src/stores/Frame/FrameStore.ts:348](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L348)

##### Returns

[`RegionSetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionSetStore.md)

***

### renderConfigSiblings

#### Get Signature

```ts
get renderConfigSiblings(): FrameStore[];
```

Defined in: [src/stores/Frame/FrameStore.ts:1305](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L1305)

##### Returns

`FrameStore`\[]

***

### renderedAxesNumbers

#### Get Signature

```ts
get renderedAxesNumbers(): [number, number];
```

Defined in: [src/stores/Frame/FrameStore.ts:921](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L921)

##### Returns

\[`number`, `number`]

***

### renderHeight

#### Get Signature

```ts
get renderHeight(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:561](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L561)

##### Returns

`number`

***

### renderWidth

#### Get Signature

```ts
get renderWidth(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:557](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L557)

##### Returns

`number`

***

### requiredFrameView

#### Get Signature

```ts
get requiredFrameView(): FrameView;
```

Defined in: [src/stores/Frame/FrameStore.ts:416](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L416)

##### Returns

[`FrameView`](https://cartavis.org/carta-frontend/next/api/models/interfaces/FrameView.md)

***

### requiredPolarization

#### Get Signature

```ts
get requiredPolarization(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:1455](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L1455)

##### Returns

`number`

***

### requiredPolarizationIndex

#### Get Signature

```ts
get requiredPolarizationIndex(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:1463](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L1463)

##### Returns

`number`

***

### requiredPolarizationInfo

#### Get Signature

```ts
get requiredPolarizationInfo(): string;
```

Defined in: [src/stores/Frame/FrameStore.ts:1459](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L1459)

##### Returns

`string`

***

### requiredTiles

#### Get Signature

```ts
get requiredTiles(): [TileCoordinate[], Point2D];
```

Defined in: [src/stores/Frame/FrameStore.ts:474](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L474)

##### Returns

\[[`TileCoordinate`](https://cartavis.org/carta-frontend/next/api/models/classes/TileCoordinate.md)\[], [`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)]

***

### requiredUnit

#### Get Signature

```ts
get requiredUnit(): string | undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:583](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L583)

##### Returns

`string` | `undefined`

***

### restFrameFactor

#### Get Signature

```ts
get restFrameFactor(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:1188](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L1188)

##### Returns

`number`

***

### restFrameRadialVelocity

#### Get Signature

```ts
get restFrameRadialVelocity(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:1192](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L1192)

##### Returns

`number`

***

### shouldShowBeamForAllChannels

#### Get Signature

```ts
get shouldShowBeamForAllChannels(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:596](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L596)

##### Returns

`boolean`

***

### spatialSiblings

#### Get Signature

```ts
get spatialSiblings(): FrameStore[];
```

Defined in: [src/stores/Frame/FrameStore.ts:1294](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L1294)

##### Returns

`FrameStore`\[]

***

### spatialTransform

#### Get Signature

```ts
get spatialTransform(): Transform2D | null;
```

Defined in: [src/stores/Frame/FrameStore.ts:511](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L511)

##### Returns

[`Transform2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Transform2D.md) | `null`

***

### spectral

#### Get Signature

```ts
get spectral(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:943](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L943)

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

Defined in: [src/stores/Frame/FrameStore.ts:1115](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L1115)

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

Defined in: [src/stores/Frame/FrameStore.ts:1241](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L1241)

##### Returns

`string`

***

### spectralCoordinateSecondary

#### Get Signature

```ts
get spectralCoordinateSecondary(): string;
```

Defined in: [src/stores/Frame/FrameStore.ts:1245](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L1245)

##### Returns

`string`

***

### spectralInfo

#### Get Signature

```ts
get spectralInfo(): SpectralInfo;
```

Defined in: [src/stores/Frame/FrameStore.ts:755](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L755)

##### Returns

[`SpectralInfo`](https://cartavis.org/carta-frontend/next/api/models/interfaces/SpectralInfo.md)

***

### spectralLabel

#### Get Signature

```ts
get spectralLabel(): string | undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:1249](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L1249)

##### Returns

`string` | `undefined`

***

### spectralNumber

#### Get Signature

```ts
get spectralNumber(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:901](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L901)

##### Returns

`number`

***

### spectralSiblings

#### Get Signature

```ts
get spectralSiblings(): FrameStore[];
```

Defined in: [src/stores/Frame/FrameStore.ts:1283](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L1283)

##### Returns

`FrameStore`\[]

***

### spectralUnitStr

#### Get Signature

```ts
get spectralUnitStr(): string;
```

Defined in: [src/stores/Frame/FrameStore.ts:1258](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L1258)

##### Returns

`string`

***

### stokesInfo

#### Get Signature

```ts
get stokesInfo(): string[];
```

Defined in: [src/stores/Frame/FrameStore.ts:1404](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L1404)

##### Returns

`string`\[]

***

### stokesNumber

#### Get Signature

```ts
get stokesNumber(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:906](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L906)

##### Returns

`number`

***

### stokesOptions

#### Get Signature

```ts
get stokesOptions(): object[];
```

Defined in: [src/stores/Frame/FrameStore.ts:1370](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L1370)

##### Returns

`object`\[]

***

### transformedWcsInfo

#### Get Signature

```ts
get transformedWcsInfo(): any;
```

Defined in: [src/stores/Frame/FrameStore.ts:525](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L525)

##### Returns

`any`

***

### unitFrameView

#### Get Signature

```ts
get unitFrameView(): FrameView;
```

Defined in: [src/stores/Frame/FrameStore.ts:396](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L396)

##### Returns

[`FrameView`](https://cartavis.org/carta-frontend/next/api/models/interfaces/FrameView.md)

***

### uvAxis

#### Get Signature

```ts
get uvAxis(): number | undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:1101](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L1101)

##### Returns

`number` | `undefined`

## Methods

### addFittingModelImage()

```ts
addFittingModelImage(frame): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:4025](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L4025)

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

Defined in: [src/stores/Frame/FrameStore.ts:4031](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L4031)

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

Defined in: [src/stores/Frame/FrameStore.ts:3955](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L3955)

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

Defined in: [src/stores/Frame/FrameStore.ts:3982](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L3982)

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

Defined in: [src/stores/Frame/FrameStore.ts:3945](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L3945)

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

Defined in: [src/stores/Frame/FrameStore.ts:3834](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L3834)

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

Defined in: [src/stores/Frame/FrameStore.ts:3911](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L3911)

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

Defined in: [src/stores/Frame/FrameStore.ts:3598](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L3598)

#### Returns

`void`

***

### applyPVWcsSettings()

```ts
applyPVWcsSettings(): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:2061](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L2061)

#### Returns

`void`

***

### applyVectorOverlay()

```ts
applyVectorOverlay(): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:3641](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L3641)

#### Returns

`void`

***

### clearContours()

```ts
clearContours(shouldUpdateBackend?): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:3626](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L3626)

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

Defined in: [src/stores/Frame/FrameStore.ts:3938](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L3938)

#### Returns

`void`

***

### clearSpatialReference()

```ts
clearSpatialReference(shouldMoveRegions?): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:3785](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L3785)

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

Defined in: [src/stores/Frame/FrameStore.ts:3899](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L3899)

#### Returns

`void`

***

### clearVectorOverlay()

```ts
clearVectorOverlay(shouldUpdateBackend?): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:3673](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L3673)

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

Defined in: [src/stores/Frame/FrameStore.ts:2511](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L2511)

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

Defined in: [src/stores/Frame/FrameStore.ts:2515](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L2515)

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

Defined in: [src/stores/Frame/FrameStore.ts:1966](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L1966)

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

Defined in: [src/stores/Frame/FrameStore.ts:1947](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L1947)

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

Defined in: [src/stores/Frame/FrameStore.ts:2519](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L2519)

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

Defined in: [src/stores/Frame/FrameStore.ts:2523](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L2523)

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

Defined in: [src/stores/Frame/FrameStore.ts:2507](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L2507)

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

Defined in: [src/stores/Frame/FrameStore.ts:1813](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L1813)

#### Returns

`void`

***

### endMoving()

```ts
endMoving(): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:3594](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L3594)

#### Returns

`void`

***

### findChannelIndexByValue()

```ts
findChannelIndexByValue(x): number | undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:2676](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L2676)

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

Defined in: [src/stores/Frame/FrameStore.ts:2686](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L2686)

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

Defined in: [src/stores/Frame/FrameStore.ts:2711](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L2711)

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

Defined in: [src/stores/Frame/FrameStore.ts:3550](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L3550)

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

Defined in: [src/stores/Frame/FrameStore.ts:2763](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L2763)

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

Defined in: [src/stores/Frame/FrameStore.ts:604](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L604)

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

Defined in: [src/stores/Frame/FrameStore.ts:2630](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L2630)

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

Defined in: [src/stores/Frame/FrameStore.ts:2605](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L2605)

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

Defined in: [src/stores/Frame/FrameStore.ts:2527](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L2527)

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

Defined in: [src/stores/Frame/FrameStore.ts:848](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L848)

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

Defined in: [src/stores/Frame/FrameStore.ts:2486](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L2486)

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

Defined in: [src/stores/Frame/FrameStore.ts:2662](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L2662)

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

Defined in: [src/stores/Frame/FrameStore.ts:2669](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L2669)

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

Defined in: [src/stores/Frame/FrameStore.ts:824](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L824)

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

Defined in: [src/stores/Frame/FrameStore.ts:2503](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L2503)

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

Defined in: [src/stores/Frame/FrameStore.ts:2735](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L2735)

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

Defined in: [src/stores/Frame/FrameStore.ts:2499](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L2499)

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

Defined in: [src/stores/Frame/FrameStore.ts:2655](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L2655)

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

Defined in: [src/stores/Frame/FrameStore.ts:3309](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L3309)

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

### refreshCursorInfo()

```ts
refreshCursorInfo(): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:2591](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L2591)

Formats the cursor position again, in the current system and number format.

#### Returns

`void`

***

### removeCatalogControlMap()

```ts
removeCatalogControlMap(frame): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:2645](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L2645)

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

Defined in: [src/stores/Frame/FrameStore.ts:2620](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L2620)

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

Defined in: [src/stores/Frame/FrameStore.ts:3961](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L3961)

#### Returns

`void`

***

### removePvImage()

```ts
removePvImage(): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:3988](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L3988)

#### Returns

`void`

***

### removeSecondaryRasterScalingImage()

```ts
removeSecondaryRasterScalingImage(frame): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:3951](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L3951)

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

Defined in: [src/stores/Frame/FrameStore.ts:3840](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L3840)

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

Defined in: [src/stores/Frame/FrameStore.ts:3917](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L3917)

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

Defined in: [src/stores/Frame/FrameStore.ts:4037](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L4037)

#### Returns

`void`

***

### resetMomentRequestState()

```ts
resetMomentRequestState(): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:3973](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L3973)

#### Returns

`void`

***

### resetPvRequestState()

```ts
resetPvRequestState(): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:4000](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L4000)

#### Returns

`void`

***

### setAnimationRange()

```ts
setAnimationRange(range): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:3586](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L3586)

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

Defined in: [src/stores/Frame/FrameStore.ts:3341](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L3341)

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

Defined in: [src/stores/Frame/FrameStore.ts:3437](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L3437)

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

Defined in: [src/stores/Frame/FrameStore.ts:3468](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L3468)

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

Defined in: [src/stores/Frame/FrameStore.ts:3235](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L3235)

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

Defined in: [src/stores/Frame/FrameStore.ts:3276](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L3276)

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

Defined in: [src/stores/Frame/FrameStore.ts:2597](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L2597)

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

Defined in: [src/stores/Frame/FrameStore.ts:3481](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L3481)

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

Defined in: [src/stores/Frame/FrameStore.ts:3504](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L3504)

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

Defined in: [src/stores/Frame/FrameStore.ts:4021](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L4021)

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

Defined in: [src/stores/Frame/FrameStore.ts:4013](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L4013)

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

Defined in: [src/stores/Frame/FrameStore.ts:4017](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L4017)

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

Defined in: [src/stores/Frame/FrameStore.ts:4105](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L4105)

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

Defined in: [src/stores/Frame/FrameStore.ts:4005](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L4005)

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

Defined in: [src/stores/Frame/FrameStore.ts:4053](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L4053)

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

Defined in: [src/stores/Frame/FrameStore.ts:3965](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L3965)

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

Defined in: [src/stores/Frame/FrameStore.ts:3992](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L3992)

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

Defined in: [src/stores/Frame/FrameStore.ts:4009](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L4009)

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

Defined in: [src/stores/Frame/FrameStore.ts:2935](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L2935)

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

Defined in: [src/stores/Frame/FrameStore.ts:2969](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L2969)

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

Defined in: [src/stores/Frame/FrameStore.ts:4045](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L4045)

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

Defined in: [src/stores/Frame/FrameStore.ts:3921](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L3921)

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

Defined in: [src/stores/Frame/FrameStore.ts:3128](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L3128)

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

Defined in: [src/stores/Frame/FrameStore.ts:3164](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L3164)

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

Defined in: [src/stores/Frame/FrameStore.ts:3136](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L3136)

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

Defined in: [src/stores/Frame/FrameStore.ts:3171](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L3171)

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

Defined in: [src/stores/Frame/FrameStore.ts:3157](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L3157)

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

Defined in: [src/stores/Frame/FrameStore.ts:3143](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L3143)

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

Defined in: [src/stores/Frame/FrameStore.ts:3150](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L3150)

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

Defined in: [src/stores/Frame/FrameStore.ts:2853](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L2853)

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

Defined in: [src/stores/Frame/FrameStore.ts:3690](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L3690)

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

Defined in: [src/stores/Frame/FrameStore.ts:3081](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L3081)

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

Defined in: [src/stores/Frame/FrameStore.ts:3100](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L3100)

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

Defined in: [src/stores/Frame/FrameStore.ts:3074](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L3074)

#### Returns

`void`

***

### setSpectralReference()

```ts
setSpectralReference(frame): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:3845](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L3845)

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

Defined in: [src/stores/Frame/FrameStore.ts:3114](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L3114)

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

Defined in: [src/stores/Frame/FrameStore.ts:3245](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L3245)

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

Defined in: [src/stores/Frame/FrameStore.ts:3259](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L3259)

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

Defined in: [src/stores/Frame/FrameStore.ts:3978](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L3978)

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

Defined in: [src/stores/Frame/FrameStore.ts:2601](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L2601)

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

Defined in: [src/stores/Frame/FrameStore.ts:3328](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L3328)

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

Defined in: [src/stores/Frame/FrameStore.ts:3348](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L3348)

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

Defined in: [src/stores/Frame/FrameStore.ts:3590](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L3590)

#### Returns

`void`

***

### toggleOffsetCoord()

```ts
toggleOffsetCoord(): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:2844](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L2844)

Toggle of the offset coordinates. This function initially sets the current view center (instead of the image center) as the offset center.

#### Returns

`void`

***

### updateCursorRegion()

```ts
updateCursorRegion(pos): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:3508](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L3508)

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

Defined in: [src/stores/Frame/FrameStore.ts:3181](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L3181)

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

Defined in: [src/stores/Frame/FrameStore.ts:3220](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L3220)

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

Defined in: [src/stores/Frame/FrameStore.ts:2908](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L2908)

#### Returns

`void`

***

### updatePreviewData()

```ts
updatePreviewData(previewData): Generator<void, void, unknown>;
```

Defined in: [src/stores/Frame/FrameStore.ts:4060](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L4060)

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

Defined in: [src/stores/Frame/FrameStore.ts:3969](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L3969)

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

Defined in: [src/stores/Frame/FrameStore.ts:3996](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L3996)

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

Defined in: [src/stores/Frame/FrameStore.ts:1837](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L1837)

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

Defined in: [src/stores/Frame/FrameStore.ts:3531](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L3531)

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

Defined in: [src/stores/Frame/FrameStore.ts:3362](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L3362)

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

Defined in: [src/stores/Frame/FrameStore.ts:3355](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L3355)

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

Defined in: [src/stores/Frame/FrameStore.ts:3381](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L3381)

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

Defined in: [src/stores/Frame/FrameStore.ts:3396](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L3396)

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

Defined in: [src/stores/Frame/FrameStore.ts:3405](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L3405)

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

Defined in: [src/stores/Frame/FrameStore.ts:3420](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L3420)

#### Parameters

##### wcsY

`string`

#### Returns

`boolean`
