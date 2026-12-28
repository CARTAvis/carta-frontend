> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: FrameStore

Defined in: [src/stores/Frame/FrameStore.ts:191](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L191)

## Constructors

### Constructor

```ts
new FrameStore(frameInfo, pvGeneratorWidget?): FrameStore;
```

Defined in: [src/stores/Frame/FrameStore.ts:1520](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L1520)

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

Defined in: [src/stores/Frame/FrameStore.ts:279](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L279)

***

### axisZoomLevel

```ts
axisZoomLevel: Point2D;
```

Defined in: [src/stores/Frame/FrameStore.ts:273](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L273)

***

### center

```ts
center: Point2D;
```

Defined in: [src/stores/Frame/FrameStore.ts:264](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L264)

View center in pixel coordinates

***

### channel

```ts
channel: number = 0;
```

Defined in: [src/stores/Frame/FrameStore.ts:276](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L276)

***

### channelMapInnerOverlayStore

```ts
readonly channelMapInnerOverlayStore: ChannelMapInnerOverlayStore;
```

Defined in: [src/stores/Frame/FrameStore.ts:227](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L227)

***

### channelMapOuterOverlayStore

```ts
readonly channelMapOuterOverlayStore: ChannelMapOuterOverlayStore;
```

Defined in: [src/stores/Frame/FrameStore.ts:226](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L226)

***

### channelSecondaryValues

```ts
channelSecondaryValues: number[] = [];
```

Defined in: [src/stores/Frame/FrameStore.ts:260](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L260)

***

### channelSelectionToken

```ts
channelSelectionToken: object = {};
```

Defined in: [src/stores/Frame/FrameStore.ts:327](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L327)

Identity token used to invalidate delayed channel input after a later selection.

***

### channelValues

```ts
channelValues: number[] = [];
```

Defined in: [src/stores/Frame/FrameStore.ts:259](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L259)

***

### colorbarLabelCustomText

```ts
colorbarLabelCustomText: string = "arbitrary units";
```

Defined in: [src/stores/Frame/FrameStore.ts:286](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L286)

***

### colorbarStore

```ts
readonly colorbarStore: ColorbarStore;
```

Defined in: [src/stores/Frame/FrameStore.ts:228](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L228)

***

### contourConfig

```ts
readonly contourConfig: ContourConfigStore;
```

Defined in: [src/stores/Frame/FrameStore.ts:240](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L240)

***

### contourStores

```ts
contourStores: Map<number, ContourStore>;
```

Defined in: [src/stores/Frame/FrameStore.ts:282](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L282)

***

### currentCompressionQuality

```ts
currentCompressionQuality: number = 100;
```

Defined in: [src/stores/Frame/FrameStore.ts:281](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L281)

***

### currentFrameView

```ts
currentFrameView: FrameView | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:280](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L280)

***

### cursorInfo

```ts
cursorInfo: CursorInfo | undefined = undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:269](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L269)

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

Defined in: [src/stores/Frame/FrameStore.ts:270](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L270)

***

### defaultColorbarLabelText

```ts
readonly defaultColorbarLabelText: string;
```

Defined in: [src/stores/Frame/FrameStore.ts:289](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L289)

The colorbar label text that the image starts with.

***

### defaultTitleText

```ts
readonly defaultTitleText: string;
```

Defined in: [src/stores/Frame/FrameStore.ts:291](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L291)

The title text that the image starts with.

***

### defaultWcsEpoch

```ts
readonly defaultWcsEpoch: string;
```

Defined in: [src/stores/Frame/FrameStore.ts:223](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L223)

***

### defaultWcsEquinox

```ts
readonly defaultWcsEquinox: string;
```

Defined in: [src/stores/Frame/FrameStore.ts:222](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L222)

***

### defaultWcsSystem

```ts
readonly defaultWcsSystem: SystemType;
```

Defined in: [src/stores/Frame/FrameStore.ts:221](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L221)

***

### fittingLog

```ts
fittingLog: string = "";
```

Defined in: [src/stores/Frame/FrameStore.ts:308](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L308)

***

### fittingModelImage

```ts
fittingModelImage: FrameStore | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:309](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L309)

***

### fittingResidualImage

```ts
fittingResidualImage: FrameStore | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:310](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L310)

***

### fittingResult

```ts
fittingResult: string = "";
```

Defined in: [src/stores/Frame/FrameStore.ts:306](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L306)

***

### fittingResultRegionParams

```ts
fittingResultRegionParams: object[] = [];
```

Defined in: [src/stores/Frame/FrameStore.ts:307](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L307)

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

Defined in: [src/stores/Frame/FrameStore.ts:224](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L224)

***

### generatedPVRegionId

```ts
generatedPVRegionId: number = 0;
```

Defined in: [src/stores/Frame/FrameStore.ts:305](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L305)

***

### generation

```ts
generation: ImageGeneration | undefined = undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:302](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L302)

How a moment, PV, HiPS or image fitting image was made, so that a workspace can make it again.

***

### hasAipsBeamSupport

```ts
hasAipsBeamSupport: boolean | undefined = undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:304](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L304)

Whether the backend opened the image with AIPS beam support. It is undefined for an image that is not opened from a file.

***

### intensityUnit

```ts
intensityUnit: string | undefined = undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:321](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L321)

***

### isCursorMoving

```ts
isCursorMoving: boolean = false;
```

Defined in: [src/stores/Frame/FrameStore.ts:271](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L271)

***

### isDisposed

```ts
isDisposed: boolean = false;
```

Defined in: [src/stores/Frame/FrameStore.ts:235](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L235)

***

### isMoving

```ts
isMoving: boolean = false;
```

Defined in: [src/stores/Frame/FrameStore.ts:283](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L283)

***

### isOffsetCoord

```ts
isOffsetCoord: boolean = false;
```

Defined in: [src/stores/Frame/FrameStore.ts:323](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L323)

***

### isRequestingMoments

```ts
isRequestingMoments: boolean = false;
```

Defined in: [src/stores/Frame/FrameStore.ts:312](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L312)

***

### isRequestingPV

```ts
isRequestingPV: boolean = false;
```

Defined in: [src/stores/Frame/FrameStore.ts:314](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L314)

***

### isRequestPVCancelling

```ts
isRequestPVCancelling: boolean = false;
```

Defined in: [src/stores/Frame/FrameStore.ts:316](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L316)

***

### isRestFrameEnabled

```ts
isRestFrameEnabled: boolean = false;
```

Defined in: [src/stores/Frame/FrameStore.ts:254](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L254)

***

### isRestFrameShiftInputValid

```ts
isRestFrameShiftInputValid: boolean = true;
```

Defined in: [src/stores/Frame/FrameStore.ts:258](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L258)

***

### isValidWcs

```ts
readonly isValidWcs: boolean = false;
```

Defined in: [src/stores/Frame/FrameStore.ts:220](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L220)

***

### isZooming

```ts
isZooming: boolean = false;
```

Defined in: [src/stores/Frame/FrameStore.ts:284](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L284)

***

### momentImages

```ts
momentImages: FrameStore[] = [];
```

Defined in: [src/stores/Frame/FrameStore.ts:299](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L299)

***

### offsetCenter

```ts
offsetCenter: Point2D | undefined = undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:268](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L268)

View center for the relative coordinate in pixel coordinates

***

### overlayBeamSettings

```ts
overlayBeamSettings: OverlayBeamStore;
```

Defined in: [src/stores/Frame/FrameStore.ts:292](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L292)

***

### overlayStore

```ts
readonly overlayStore: OverlayStore;
```

Defined in: [src/stores/Frame/FrameStore.ts:225](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L225)

***

### pixelUnitSizeArcsec

```ts
readonly pixelUnitSizeArcsec: Point2D | null;
```

Defined in: [src/stores/Frame/FrameStore.ts:203](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L203)

***

### pointShapeCache

```ts
pointShapeCache: PointAnnotationShape;
```

Defined in: [src/stores/Frame/FrameStore.ts:244](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L244)

***

### previewPVRasterData

```ts
previewPVRasterData: Float32Array;
```

Defined in: [src/stores/Frame/FrameStore.ts:320](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L320)

***

### pvImages

```ts
pvImages: FrameStore[] = [];
```

Defined in: [src/stores/Frame/FrameStore.ts:300](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L300)

***

### rasterScalingReference

```ts
rasterScalingReference: FrameStore | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:295](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L295)

***

### renderConfig

```ts
readonly renderConfig: RenderConfigStore;
```

Defined in: [src/stores/Frame/FrameStore.ts:239](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L239)

***

### requestingMomentsProgress

```ts
requestingMomentsProgress: number = 0;
```

Defined in: [src/stores/Frame/FrameStore.ts:313](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L313)

***

### requestingPVProgress

```ts
requestingPVProgress: number = 0;
```

Defined in: [src/stores/Frame/FrameStore.ts:315](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L315)

***

### requiredChannel

```ts
requiredChannel: number = 0;
```

Defined in: [src/stores/Frame/FrameStore.ts:278](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L278)

***

### requiredFrameViewForRegionRender

```ts
requiredFrameViewForRegionRender: FrameView;
```

Defined in: [src/stores/Frame/FrameStore.ts:214](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L214)

***

### requiredStokes

```ts
requiredStokes: number = 0;
```

Defined in: [src/stores/Frame/FrameStore.ts:277](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L277)

***

### restFrameRedshift

```ts
restFrameRedshift: number = 0;
```

Defined in: [src/stores/Frame/FrameStore.ts:255](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L255)

***

### restFrameShiftMode

```ts
restFrameShiftMode: RestFrameShiftMode = PreferenceStore.Instance.imageViewRestFrameShiftMode;
```

Defined in: [src/stores/Frame/FrameStore.ts:256](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L256)

***

### restFrameVelocityConvention

```ts
restFrameVelocityConvention: VelocityConvention = PreferenceStore.Instance.imageViewRestFrameVelocityConvention;
```

Defined in: [src/stores/Frame/FrameStore.ts:257](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L257)

***

### restFreqStore

```ts
restFreqStore: RestFreqStore;
```

Defined in: [src/stores/Frame/FrameStore.ts:237](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L237)

***

### secondaryRasterScalingImages

```ts
secondaryRasterScalingImages: FrameStore[] = [];
```

Defined in: [src/stores/Frame/FrameStore.ts:298](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L298)

***

### secondarySpatialImages

```ts
secondarySpatialImages: FrameStore[] = [];
```

Defined in: [src/stores/Frame/FrameStore.ts:296](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L296)

***

### secondarySpectralImages

```ts
secondarySpectralImages: FrameStore[] = [];
```

Defined in: [src/stores/Frame/FrameStore.ts:297](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L297)

***

### skyRefIs

```ts
skyRefIs: SkyRefIs = SkyRefIs.Origin;
```

Defined in: [src/stores/Frame/FrameStore.ts:324](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L324)

***

### spatialReference

```ts
spatialReference: FrameStore | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:293](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L293)

***

### spatialTransformAST

```ts
spatialTransformAST: any = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:232](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L232)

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

Defined in: [src/stores/Frame/FrameStore.ts:230](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L230)

***

### spectralReference

```ts
spectralReference: FrameStore | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:294](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L294)

***

### spectralSystem

```ts
spectralSystem: SpectralSystem | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:253](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L253)

***

### spectralSystemsSupported

```ts
spectralSystemsSupported: SpectralSystem[] | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:231](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L231)

***

### spectralType

```ts
spectralType: SpectralType | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:249](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L249)

***

### spectralTypeSecondary

```ts
spectralTypeSecondary: SpectralType | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:251](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L251)

***

### spectralUnit

```ts
spectralUnit: SpectralUnit | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:250](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L250)

***

### spectralUnitSecondary

```ts
spectralUnitSecondary: SpectralUnit | null = null;
```

Defined in: [src/stores/Frame/FrameStore.ts:252](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L252)

***

### stokes

```ts
stokes: number = 0;
```

Defined in: [src/stores/Frame/FrameStore.ts:275](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L275)

***

### stokesFiles

```ts
stokesFiles: StokesFile[] = [];
```

Defined in: [src/stores/Frame/FrameStore.ts:318](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L318)

***

### titleCustomText

```ts
titleCustomText: string = "";
```

Defined in: [src/stores/Frame/FrameStore.ts:287](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L287)

***

### updatePreviewDataGenerator

```ts
updatePreviewDataGenerator: Generator;
```

Defined in: [src/stores/Frame/FrameStore.ts:4105](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L4105)

***

### vectorOverlayConfig

```ts
readonly vectorOverlayConfig: VectorOverlayConfigStore;
```

Defined in: [src/stores/Frame/FrameStore.ts:241](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L241)

***

### vectorOverlayStore

```ts
readonly vectorOverlayStore: VectorOverlayStore;
```

Defined in: [src/stores/Frame/FrameStore.ts:242](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L242)

***

### wcsInfo

```ts
wcsInfo: FrameSet;
```

Defined in: [src/stores/Frame/FrameStore.ts:216](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L216)

***

### wcsInfo3D

```ts
readonly wcsInfo3D: FrameSet;
```

Defined in: [src/stores/Frame/FrameStore.ts:219](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L219)

***

### wcsInfoForTransformation

```ts
readonly wcsInfoForTransformation: FrameSet;
```

Defined in: [src/stores/Frame/FrameStore.ts:217](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L217)

***

### wcsInfoOffset

```ts
wcsInfoOffset: any = undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:218](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L218)

***

### zoomAxis

```ts
zoomAxis: ZoomAxis = "x";
```

Defined in: [src/stores/Frame/FrameStore.ts:274](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L274)

***

### zoomLevel

```ts
zoomLevel: number = 1;
```

Defined in: [src/stores/Frame/FrameStore.ts:272](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L272)

## Accessors

### aspectRatio

#### Get Signature

```ts
get aspectRatio(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:373](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L373)

##### Returns

`number`

***

### beamAllChannels

#### Get Signature

```ts
get beamAllChannels(): $Properties[];
```

Defined in: [src/stores/Frame/FrameStore.ts:641](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L641)

##### Returns

`$Properties`\[]

***

### beamProperties

#### Get Signature

```ts
get beamProperties(): BeamProperties | null;
```

Defined in: [src/stores/Frame/FrameStore.ts:605](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L605)

##### Returns

`BeamProperties` | `null`

***

### centerMovement

#### Get Signature

```ts
get centerMovement(): Point2D;
```

Defined in: [src/stores/Frame/FrameStore.ts:341](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L341)

##### Returns

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

***

### centerWCS

#### Get Signature

```ts
get centerWCS(): WCSPoint2D | null;
```

Defined in: [src/stores/Frame/FrameStore.ts:1480](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L1480)

##### Returns

[`WCSPoint2D`](https://cartavis.org/carta-frontend/next/api/models/classes/WCSPoint2D.md) | `null`

***

### channelInfo

#### Get Signature

```ts
get channelInfo(): ChannelInfo | undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:694](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L694)

##### Returns

[`ChannelInfo`](https://cartavis.org/carta-frontend/next/api/models/interfaces/ChannelInfo.md) | `undefined`

***

### channelType

#### Get Signature

```ts
get channelType(): string;
```

Defined in: [src/stores/Frame/FrameStore.ts:968](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L968)

##### Returns

`string`

***

### channelValueBounds

#### Get Signature

```ts
get channelValueBounds(): any;
```

Defined in: [src/stores/Frame/FrameStore.ts:1279](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L1279)

##### Returns

`any`

***

### contourProgress

#### Get Signature

```ts
get contourProgress(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:1354](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L1354)

##### Returns

`number`

***

### coordinateOptions

#### Get Signature

```ts
get coordinateOptions(): object[];
```

Defined in: [src/stores/Frame/FrameStore.ts:1448](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L1448)

##### Returns

`object`\[]

***

### coordinateOptionsZ

#### Get Signature

```ts
get coordinateOptionsZ(): object[];
```

Defined in: [src/stores/Frame/FrameStore.ts:1454](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L1454)

##### Returns

`object`\[]

***

### defaultZoomAxis

#### Get Signature

```ts
get defaultZoomAxis(): ZoomAxis;
```

Defined in: [src/stores/Frame/FrameStore.ts:802](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L802)

##### Returns

[`ZoomAxis`](https://cartavis.org/carta-frontend/next/api/stores/index.md#zoomaxis)

***

### depthAxisInfo

#### Get Signature

```ts
get depthAxisInfo(): string;
```

Defined in: [src/stores/Frame/FrameStore.ts:1062](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L1062)

##### Returns

`string`

***

### depthNumber

#### Get Signature

```ts
get depthNumber(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:916](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L916)

##### Returns

`number`

***

### dimension

#### Get Signature

```ts
get dimension(): string;
```

Defined in: [src/stores/Frame/FrameStore.ts:921](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L921)

##### Returns

`string`

***

### dirX

#### Get Signature

```ts
get dirX(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:938](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L938)

##### Returns

`number`

***

### dirXLabel

#### Get Signature

```ts
get dirXLabel(): string;
```

Defined in: [src/stores/Frame/FrameStore.ts:1029](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L1029)

##### Returns

`string`

***

### dirXNumber

#### Get Signature

```ts
get dirXNumber(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:896](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L896)

##### Returns

`number`

***

### dirY

#### Get Signature

```ts
get dirY(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:943](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L943)

##### Returns

`number`

***

### dirYLabel

#### Get Signature

```ts
get dirYLabel(): string;
```

Defined in: [src/stores/Frame/FrameStore.ts:1033](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L1033)

##### Returns

`string`

***

### dirYNumber

#### Get Signature

```ts
get dirYNumber(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:901](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L901)

##### Returns

`number`

***

### dynamicLayout

#### Get Signature

```ts
get dynamicLayout(): object;
```

Defined in: [src/stores/Frame/FrameStore.ts:1510](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L1510)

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

Defined in: [src/stores/Frame/FrameStore.ts:1189](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L1189)

##### Returns

`number`

***

### effectiveZoomLevel

#### Get Signature

```ts
get effectiveZoomLevel(): Point2D;
```

Defined in: [src/stores/Frame/FrameStore.ts:349](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L349)

##### Returns

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

***

### filename

#### Get Signature

```ts
get filename(): string;
```

Defined in: [src/stores/Frame/FrameStore.ts:329](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L329)

##### Returns

`string`

***

### fovSize

#### Get Signature

```ts
get fovSize(): Point2D;
```

Defined in: [src/stores/Frame/FrameStore.ts:500](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L500)

##### Returns

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

***

### fovSizeWCS

#### Get Signature

```ts
get fovSizeWCS(): WCSPoint2D;
```

Defined in: [src/stores/Frame/FrameStore.ts:504](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L504)

##### Returns

[`WCSPoint2D`](https://cartavis.org/carta-frontend/next/api/models/classes/WCSPoint2D.md)

***

### hasLinearStokes

#### Get Signature

```ts
get hasLinearStokes(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1402](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L1402)

##### Returns

`boolean`

***

### hasSharedRegions

#### Get Signature

```ts
get hasSharedRegions(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:361](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L361)

##### Returns

`boolean`

***

### hasSquarePixels

#### Get Signature

```ts
get hasSquarePixels(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:393](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L393)

##### Returns

`boolean`

***

### hasStokes

#### Get Signature

```ts
get hasStokes(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1271](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L1271)

##### Returns

`boolean`

***

### hasVisibleBeam

#### Get Signature

```ts
get hasVisibleBeam(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:690](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L690)

##### Returns

`boolean`

***

### headerRestFreq

#### Get Signature

```ts
get headerRestFreq(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:1476](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L1476)

##### Returns

`number`

***

### headerUnit

#### Get Signature

```ts
get headerUnit(): string | undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:574](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L574)

##### Returns

`string` | `undefined`

***

### id

#### Get Signature

```ts
get id(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:337](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L337)

The unique identifier of the frame.

##### Returns

`number`

***

### intensityConfig

#### Get Signature

```ts
get intensityConfig(): IntensityConfig;
```

Defined in: [src/stores/Frame/FrameStore.ts:825](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L825)

##### Returns

[`IntensityConfig`](https://cartavis.org/carta-frontend/next/api/models/index.md#intensityconfig)

***

### isAxisZoomable

#### Get Signature

```ts
get isAxisZoomable(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:345](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L345)

##### Returns

`boolean`

***

### isCoordChannel

#### Get Signature

```ts
get isCoordChannel(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1230](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L1230)

##### Returns

`boolean`

***

### isCoordChannelSecondary

#### Get Signature

```ts
get isCoordChannelSecondary(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1234](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L1234)

##### Returns

`boolean`

***

### isCoordVelocity

#### Get Signature

```ts
get isCoordVelocity(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1238](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L1238)

##### Returns

`boolean`

***

### isCursorValueCurrent

#### Get Signature

```ts
get isCursorValueCurrent(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1321](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L1321)

##### Returns

`boolean`

***

### isNormalImage

#### Get Signature

```ts
get isNormalImage(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:389](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L389)

##### Returns

`boolean`

***

### isPreview

#### Get Signature

```ts
get isPreview(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1493](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L1493)

##### Returns

`boolean`

***

### isPVImage

#### Get Signature

```ts
get isPVImage(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:787](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L787)

##### Returns

`boolean`

***

### isRenderable

#### Get Signature

```ts
get isRenderable(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:570](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L570)

##### Returns

`boolean`

***

### isRestFrameActive

#### Get Signature

```ts
get isRestFrameActive(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1185](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L1185)

##### Returns

`boolean`

***

### isRestFrameSupported

#### Get Signature

```ts
get isRestFrameSupported(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1181](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L1181)

##### Returns

`boolean`

***

### isRestFreqEditable

#### Get Signature

```ts
get isRestFreqEditable(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1223](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L1223)

##### Returns

`boolean`

***

### isSecondarySpectralPropsEqual

#### Get Signature

```ts
get isSecondarySpectralPropsEqual(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1212](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L1212)

##### Returns

`boolean`

***

### isSpectralAxisNonlinear

#### Get Signature

```ts
get isSpectralAxisNonlinear(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1170](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L1170)

##### Returns

`boolean`

***

### isSpectralChannel

#### Get Signature

```ts
get isSpectralChannel(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:964](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L964)

##### Returns

`boolean`

***

### isSpectralCoordinateConvertible

#### Get Signature

```ts
get isSpectralCoordinateConvertible(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1156](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L1156)

##### Returns

`boolean`

***

### isSpectralPropsEqual

#### Get Signature

```ts
get isSpectralPropsEqual(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1201](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L1201)

##### Returns

`boolean`

***

### isSpectralSystemConvertible

#### Get Signature

```ts
get isSpectralSystemConvertible(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1163](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L1163)

##### Returns

`boolean`

***

### isStretchedToView

#### Get Signature

```ts
get isStretchedToView(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:385](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L385)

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

Defined in: [src/stores/Frame/FrameStore.ts:960](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L960)

##### Returns

`boolean`

***

### isUVImage

#### Get Signature

```ts
get isUVImage(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:1102](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L1102)

##### Returns

`boolean`

***

### isXY

#### Get Signature

```ts
get isXY(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:952](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L952)

##### Returns

`boolean`

***

### isYX

#### Get Signature

```ts
get isYX(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:956](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L956)

##### Returns

`boolean`

***

### maxMip

#### Get Signature

```ts
get maxMip(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:365](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L365)

##### Returns

`number`

***

### nativeSpectralCoordinate

#### Get Signature

```ts
get nativeSpectralCoordinate(): string | undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:1242](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L1242)

##### Returns

`string` | `undefined`

***

### numChannels

#### Get Signature

```ts
get numChannels(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:1275](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L1275)

##### Returns

`number`

***

### obsTimeMjdUtc

#### Get Signature

```ts
get obsTimeMjdUtc(): number | undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:1005](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L1005)

##### Returns

`number` | `undefined`

***

### offsetCenterWCS

#### Get Signature

```ts
get offsetCenterWCS(): WCSPoint2D;
```

Defined in: [src/stores/Frame/FrameStore.ts:2938](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L2938)

##### Returns

[`WCSPoint2D`](https://cartavis.org/carta-frontend/next/api/models/classes/WCSPoint2D.md)

***

### polarizationInfo

#### Get Signature

```ts
get polarizationInfo(): string[];
```

Defined in: [src/stores/Frame/FrameStore.ts:1442](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L1442)

##### Returns

`string`\[]

***

### polarizations

#### Get Signature

```ts
get polarizations(): Polarizations[];
```

Defined in: [src/stores/Frame/FrameStore.ts:1416](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L1416)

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

Defined in: [src/stores/Frame/FrameStore.ts:1497](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L1497)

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

Defined in: [src/stores/Frame/FrameStore.ts:353](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L353)

##### Returns

[`RegionSetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionSetStore.md)

***

### renderConfigSiblings

#### Get Signature

```ts
get renderConfigSiblings(): FrameStore[];
```

Defined in: [src/stores/Frame/FrameStore.ts:1310](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L1310)

##### Returns

`FrameStore`\[]

***

### renderedAxesNumbers

#### Get Signature

```ts
get renderedAxesNumbers(): [number, number];
```

Defined in: [src/stores/Frame/FrameStore.ts:926](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L926)

##### Returns

\[`number`, `number`]

***

### renderHeight

#### Get Signature

```ts
get renderHeight(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:566](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L566)

##### Returns

`number`

***

### renderWidth

#### Get Signature

```ts
get renderWidth(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:562](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L562)

##### Returns

`number`

***

### requiredFrameView

#### Get Signature

```ts
get requiredFrameView(): FrameView;
```

Defined in: [src/stores/Frame/FrameStore.ts:421](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L421)

##### Returns

[`FrameView`](https://cartavis.org/carta-frontend/next/api/models/interfaces/FrameView.md)

***

### requiredPolarization

#### Get Signature

```ts
get requiredPolarization(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:1460](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L1460)

##### Returns

`number`

***

### requiredPolarizationIndex

#### Get Signature

```ts
get requiredPolarizationIndex(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:1468](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L1468)

##### Returns

`number`

***

### requiredPolarizationInfo

#### Get Signature

```ts
get requiredPolarizationInfo(): string;
```

Defined in: [src/stores/Frame/FrameStore.ts:1464](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L1464)

##### Returns

`string`

***

### requiredTiles

#### Get Signature

```ts
get requiredTiles(): [TileCoordinate[], Point2D];
```

Defined in: [src/stores/Frame/FrameStore.ts:479](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L479)

##### Returns

\[[`TileCoordinate`](https://cartavis.org/carta-frontend/next/api/models/classes/TileCoordinate.md)\[], [`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)]

***

### requiredUnit

#### Get Signature

```ts
get requiredUnit(): string | undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:588](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L588)

##### Returns

`string` | `undefined`

***

### restFrameFactor

#### Get Signature

```ts
get restFrameFactor(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:1193](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L1193)

##### Returns

`number`

***

### restFrameRadialVelocity

#### Get Signature

```ts
get restFrameRadialVelocity(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:1197](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L1197)

##### Returns

`number`

***

### shouldShowBeamForAllChannels

#### Get Signature

```ts
get shouldShowBeamForAllChannels(): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:601](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L601)

##### Returns

`boolean`

***

### spatialSiblings

#### Get Signature

```ts
get spatialSiblings(): FrameStore[];
```

Defined in: [src/stores/Frame/FrameStore.ts:1299](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L1299)

##### Returns

`FrameStore`\[]

***

### spatialTransform

#### Get Signature

```ts
get spatialTransform(): Transform2D | null;
```

Defined in: [src/stores/Frame/FrameStore.ts:516](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L516)

##### Returns

[`Transform2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Transform2D.md) | `null`

***

### spectral

#### Get Signature

```ts
get spectral(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:948](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L948)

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

Defined in: [src/stores/Frame/FrameStore.ts:1120](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L1120)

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

Defined in: [src/stores/Frame/FrameStore.ts:1246](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L1246)

##### Returns

`string`

***

### spectralCoordinateSecondary

#### Get Signature

```ts
get spectralCoordinateSecondary(): string;
```

Defined in: [src/stores/Frame/FrameStore.ts:1250](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L1250)

##### Returns

`string`

***

### spectralInfo

#### Get Signature

```ts
get spectralInfo(): SpectralInfo;
```

Defined in: [src/stores/Frame/FrameStore.ts:760](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L760)

##### Returns

[`SpectralInfo`](https://cartavis.org/carta-frontend/next/api/models/interfaces/SpectralInfo.md)

***

### spectralLabel

#### Get Signature

```ts
get spectralLabel(): string | undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:1254](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L1254)

##### Returns

`string` | `undefined`

***

### spectralNumber

#### Get Signature

```ts
get spectralNumber(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:906](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L906)

##### Returns

`number`

***

### spectralSiblings

#### Get Signature

```ts
get spectralSiblings(): FrameStore[];
```

Defined in: [src/stores/Frame/FrameStore.ts:1288](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L1288)

##### Returns

`FrameStore`\[]

***

### spectralUnitStr

#### Get Signature

```ts
get spectralUnitStr(): string;
```

Defined in: [src/stores/Frame/FrameStore.ts:1263](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L1263)

##### Returns

`string`

***

### stokesInfo

#### Get Signature

```ts
get stokesInfo(): string[];
```

Defined in: [src/stores/Frame/FrameStore.ts:1409](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L1409)

##### Returns

`string`\[]

***

### stokesNumber

#### Get Signature

```ts
get stokesNumber(): number;
```

Defined in: [src/stores/Frame/FrameStore.ts:911](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L911)

##### Returns

`number`

***

### stokesOptions

#### Get Signature

```ts
get stokesOptions(): object[];
```

Defined in: [src/stores/Frame/FrameStore.ts:1375](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L1375)

##### Returns

`object`\[]

***

### transformedWcsInfo

#### Get Signature

```ts
get transformedWcsInfo(): any;
```

Defined in: [src/stores/Frame/FrameStore.ts:530](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L530)

##### Returns

`any`

***

### unitFrameView

#### Get Signature

```ts
get unitFrameView(): FrameView;
```

Defined in: [src/stores/Frame/FrameStore.ts:401](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L401)

##### Returns

[`FrameView`](https://cartavis.org/carta-frontend/next/api/models/interfaces/FrameView.md)

***

### uvAxis

#### Get Signature

```ts
get uvAxis(): number | undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:1106](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L1106)

##### Returns

`number` | `undefined`

## Methods

### addFittingModelImage()

```ts
addFittingModelImage(frame): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:4073](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L4073)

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

Defined in: [src/stores/Frame/FrameStore.ts:4079](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L4079)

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

Defined in: [src/stores/Frame/FrameStore.ts:4003](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L4003)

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

Defined in: [src/stores/Frame/FrameStore.ts:4030](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L4030)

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

Defined in: [src/stores/Frame/FrameStore.ts:3993](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L3993)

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

Defined in: [src/stores/Frame/FrameStore.ts:3882](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L3882)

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

Defined in: [src/stores/Frame/FrameStore.ts:3959](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L3959)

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

Defined in: [src/stores/Frame/FrameStore.ts:3646](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L3646)

#### Returns

`void`

***

### applyPVWcsSettings()

```ts
applyPVWcsSettings(): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:2067](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L2067)

#### Returns

`void`

***

### applyVectorOverlay()

```ts
applyVectorOverlay(): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:3689](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L3689)

#### Returns

`void`

***

### clearContours()

```ts
clearContours(shouldUpdateBackend?): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:3674](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L3674)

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

Defined in: [src/stores/Frame/FrameStore.ts:3986](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L3986)

#### Returns

`void`

***

### clearSpatialReference()

```ts
clearSpatialReference(shouldMoveRegions?): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:3833](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L3833)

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

Defined in: [src/stores/Frame/FrameStore.ts:3947](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L3947)

#### Returns

`void`

***

### clearVectorOverlay()

```ts
clearVectorOverlay(shouldUpdateBackend?): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:3721](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L3721)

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

Defined in: [src/stores/Frame/FrameStore.ts:2531](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L2531)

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

Defined in: [src/stores/Frame/FrameStore.ts:2535](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L2535)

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

Defined in: [src/stores/Frame/FrameStore.ts:1972](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L1972)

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

Defined in: [src/stores/Frame/FrameStore.ts:1953](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L1953)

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

Defined in: [src/stores/Frame/FrameStore.ts:2539](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L2539)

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

Defined in: [src/stores/Frame/FrameStore.ts:2543](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L2543)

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

Defined in: [src/stores/Frame/FrameStore.ts:2527](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L2527)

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

Defined in: [src/stores/Frame/FrameStore.ts:1818](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L1818)

#### Returns

`void`

***

### endMoving()

```ts
endMoving(): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:3642](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L3642)

#### Returns

`void`

***

### findChannelIndexByValue()

```ts
findChannelIndexByValue(x): number | undefined;
```

Defined in: [src/stores/Frame/FrameStore.ts:2696](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L2696)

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

Defined in: [src/stores/Frame/FrameStore.ts:2706](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L2706)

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

Defined in: [src/stores/Frame/FrameStore.ts:2731](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L2731)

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

Defined in: [src/stores/Frame/FrameStore.ts:3598](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L3598)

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

Defined in: [src/stores/Frame/FrameStore.ts:2783](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L2783)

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

Defined in: [src/stores/Frame/FrameStore.ts:609](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L609)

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

Defined in: [src/stores/Frame/FrameStore.ts:2650](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L2650)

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

Defined in: [src/stores/Frame/FrameStore.ts:2625](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L2625)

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

Defined in: [src/stores/Frame/FrameStore.ts:2547](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L2547)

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

Defined in: [src/stores/Frame/FrameStore.ts:853](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L853)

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

Defined in: [src/stores/Frame/FrameStore.ts:2506](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L2506)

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

Defined in: [src/stores/Frame/FrameStore.ts:2682](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L2682)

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

Defined in: [src/stores/Frame/FrameStore.ts:2689](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L2689)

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

Defined in: [src/stores/Frame/FrameStore.ts:829](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L829)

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

Defined in: [src/stores/Frame/FrameStore.ts:2523](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L2523)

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

Defined in: [src/stores/Frame/FrameStore.ts:2755](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L2755)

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

Defined in: [src/stores/Frame/FrameStore.ts:2519](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L2519)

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

Defined in: [src/stores/Frame/FrameStore.ts:2675](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L2675)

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

Defined in: [src/stores/Frame/FrameStore.ts:3338](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L3338)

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

Defined in: [src/stores/Frame/FrameStore.ts:2611](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L2611)

Formats the cursor position again, in the current system and number format.

#### Returns

`void`

***

### removeCatalogControlMap()

```ts
removeCatalogControlMap(frame): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:2665](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L2665)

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

Defined in: [src/stores/Frame/FrameStore.ts:2640](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L2640)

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

Defined in: [src/stores/Frame/FrameStore.ts:4009](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L4009)

#### Returns

`void`

***

### removePvImage()

```ts
removePvImage(): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:4036](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L4036)

#### Returns

`void`

***

### removeSecondaryRasterScalingImage()

```ts
removeSecondaryRasterScalingImage(frame): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:3999](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L3999)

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

Defined in: [src/stores/Frame/FrameStore.ts:3888](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L3888)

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

Defined in: [src/stores/Frame/FrameStore.ts:3965](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L3965)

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

Defined in: [src/stores/Frame/FrameStore.ts:4085](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L4085)

#### Returns

`void`

***

### resetMomentRequestState()

```ts
resetMomentRequestState(): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:4021](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L4021)

#### Returns

`void`

***

### resetPvRequestState()

```ts
resetPvRequestState(): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:4048](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L4048)

#### Returns

`void`

***

### setAnimationRange()

```ts
setAnimationRange(range): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:3634](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L3634)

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

Defined in: [src/stores/Frame/FrameStore.ts:3370](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L3370)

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

Defined in: [src/stores/Frame/FrameStore.ts:3466](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L3466)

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

Defined in: [src/stores/Frame/FrameStore.ts:3497](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L3497)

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

Defined in: [src/stores/Frame/FrameStore.ts:3264](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L3264)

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

Defined in: [src/stores/Frame/FrameStore.ts:3305](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L3305)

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

Defined in: [src/stores/Frame/FrameStore.ts:2617](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L2617)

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

Defined in: [src/stores/Frame/FrameStore.ts:3510](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L3510)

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

Defined in: [src/stores/Frame/FrameStore.ts:3539](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L3539)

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

Defined in: [src/stores/Frame/FrameStore.ts:4069](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L4069)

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

Defined in: [src/stores/Frame/FrameStore.ts:4061](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L4061)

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

Defined in: [src/stores/Frame/FrameStore.ts:4065](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L4065)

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

Defined in: [src/stores/Frame/FrameStore.ts:4153](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L4153)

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

Defined in: [src/stores/Frame/FrameStore.ts:4053](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L4053)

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

Defined in: [src/stores/Frame/FrameStore.ts:4101](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L4101)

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

Defined in: [src/stores/Frame/FrameStore.ts:4013](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L4013)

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

Defined in: [src/stores/Frame/FrameStore.ts:4040](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L4040)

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

Defined in: [src/stores/Frame/FrameStore.ts:4057](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L4057)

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

Defined in: [src/stores/Frame/FrameStore.ts:2959](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L2959)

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

Defined in: [src/stores/Frame/FrameStore.ts:2998](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L2998)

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

Defined in: [src/stores/Frame/FrameStore.ts:4093](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L4093)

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

Defined in: [src/stores/Frame/FrameStore.ts:3969](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L3969)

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

Defined in: [src/stores/Frame/FrameStore.ts:3157](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L3157)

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

Defined in: [src/stores/Frame/FrameStore.ts:3193](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L3193)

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

Defined in: [src/stores/Frame/FrameStore.ts:3165](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L3165)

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

Defined in: [src/stores/Frame/FrameStore.ts:3200](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L3200)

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

Defined in: [src/stores/Frame/FrameStore.ts:3186](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L3186)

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

Defined in: [src/stores/Frame/FrameStore.ts:3172](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L3172)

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

Defined in: [src/stores/Frame/FrameStore.ts:3179](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L3179)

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

Defined in: [src/stores/Frame/FrameStore.ts:2877](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L2877)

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

Defined in: [src/stores/Frame/FrameStore.ts:3738](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L3738)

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

Defined in: [src/stores/Frame/FrameStore.ts:3110](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L3110)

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

Defined in: [src/stores/Frame/FrameStore.ts:3129](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L3129)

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

Defined in: [src/stores/Frame/FrameStore.ts:3103](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L3103)

#### Returns

`void`

***

### setSpectralReference()

```ts
setSpectralReference(frame): boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:3893](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L3893)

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

Defined in: [src/stores/Frame/FrameStore.ts:3143](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L3143)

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

Defined in: [src/stores/Frame/FrameStore.ts:3274](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L3274)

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

Defined in: [src/stores/Frame/FrameStore.ts:3288](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L3288)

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

Defined in: [src/stores/Frame/FrameStore.ts:4026](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L4026)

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

Defined in: [src/stores/Frame/FrameStore.ts:2621](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L2621)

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

Defined in: [src/stores/Frame/FrameStore.ts:3357](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L3357)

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

Defined in: [src/stores/Frame/FrameStore.ts:3377](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L3377)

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

Defined in: [src/stores/Frame/FrameStore.ts:3638](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L3638)

#### Returns

`void`

***

### toggleOffsetCoord()

```ts
toggleOffsetCoord(): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:2865](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L2865)

Toggle of the offset coordinates. This function initially sets the current view center (instead of the image center) as the offset center.
The offset coordinates stay off when that center is outside the sky.

#### Returns

`void`

***

### updateCursorRegion()

```ts
updateCursorRegion(pos): void;
```

Defined in: [src/stores/Frame/FrameStore.ts:3543](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L3543)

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

Defined in: [src/stores/Frame/FrameStore.ts:3210](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L3210)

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

Defined in: [src/stores/Frame/FrameStore.ts:3249](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L3249)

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

Defined in: [src/stores/Frame/FrameStore.ts:2932](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L2932)

#### Returns

`void`

***

### updatePreviewData()

```ts
updatePreviewData(previewData): Generator<void, void, unknown>;
```

Defined in: [src/stores/Frame/FrameStore.ts:4108](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L4108)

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

Defined in: [src/stores/Frame/FrameStore.ts:4017](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L4017)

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

Defined in: [src/stores/Frame/FrameStore.ts:4044](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L4044)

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

Defined in: [src/stores/Frame/FrameStore.ts:1842](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L1842)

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

Defined in: [src/stores/Frame/FrameStore.ts:3579](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L3579)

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

Defined in: [src/stores/Frame/FrameStore.ts:3391](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L3391)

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

Defined in: [src/stores/Frame/FrameStore.ts:3384](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L3384)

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

Defined in: [src/stores/Frame/FrameStore.ts:3410](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L3410)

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

Defined in: [src/stores/Frame/FrameStore.ts:3425](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L3425)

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

Defined in: [src/stores/Frame/FrameStore.ts:3434](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L3434)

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

Defined in: [src/stores/Frame/FrameStore.ts:3449](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/Frame/FrameStore.ts#L3449)

#### Parameters

##### wcsY

`string`

#### Returns

`boolean`
