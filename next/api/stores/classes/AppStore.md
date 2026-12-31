> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: AppStore

Defined in: [src/stores/AppStore/AppStore.ts:268](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L268)

## Properties

### activeImage

```ts
activeImage: ImageItem | null = null;
```

Defined in: [src/stores/AppStore/AppStore.ts:313](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L313)

The active image, which can be a loaded image, a color blended image, or a PV preivew.

***

### activeLayer

```ts
activeLayer: ImageViewLayer = ImageViewLayer.RegionMoving;
```

Defined in: [src/stores/AppStore/AppStore.ts:334](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L334)

***

### activeWorkspace

```ts
activeWorkspace: Workspace | undefined = undefined;
```

Defined in: [src/stores/AppStore/AppStore.ts:318](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L318)

***

### alertStore

```ts
readonly alertStore: AlertStore;
```

Defined in: [src/stores/AppStore/AppStore.ts:283](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L283)

***

### animatorStore

```ts
readonly animatorStore: AnimatorStore;
```

Defined in: [src/stores/AppStore/AppStore.ts:284](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L284)

***

### apiService

```ts
readonly apiService: ApiService;
```

Defined in: [src/stores/AppStore/AppStore.ts:279](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L279)

***

### backendService

```ts
readonly backendService: BackendService;
```

Defined in: [src/stores/AppStore/AppStore.ts:276](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L276)

***

### catalogStore

```ts
readonly catalogStore: CatalogStore;
```

Defined in: [src/stores/AppStore/AppStore.ts:285](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L285)

***

### channelMapStore

```ts
readonly channelMapStore: ChannelMapStore;
```

Defined in: [src/stores/AppStore/AppStore.ts:297](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L297)

***

### contourDataSource

```ts
contourDataSource: FrameStore | null = null;
```

Defined in: [src/stores/AppStore/AppStore.ts:315](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L315)

***

### devicePixelRatio

```ts
devicePixelRatio: number;
```

Defined in: [src/stores/AppStore/AppStore.ts:342](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L342)

The device pixel ratio of the screen. Unlike `pixelRatio`, it does not include the `imageRatio` of an image export.

***

### dialogStore

```ts
readonly dialogStore: DialogStore;
```

Defined in: [src/stores/AppStore/AppStore.ts:286](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L286)

***

### dynamicLayoutStore

```ts
readonly dynamicLayoutStore: DynamicLayoutStore;
```

Defined in: [src/stores/AppStore/AppStore.ts:290](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L290)

***

### fileBrowserStore

```ts
readonly fileBrowserStore: FileBrowserStore;
```

Defined in: [src/stores/AppStore/AppStore.ts:287](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L287)

***

### fullViewHeight

```ts
fullViewHeight: number = 1;
```

Defined in: [src/stores/AppStore/AppStore.ts:371](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L371)

***

### fullViewWidth

```ts
fullViewWidth: number = 1;
```

Defined in: [src/stores/AppStore/AppStore.ts:370](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L370)

***

### helpStore

```ts
readonly helpStore: HelpStore;
```

Defined in: [src/stores/AppStore/AppStore.ts:288](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L288)

***

### hipsQueryStore

```ts
readonly hipsQueryStore: HipsQueryStore = HipsQueryStore.Instance;
```

Defined in: [src/stores/AppStore/AppStore.ts:301](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L301)

Management of HiPS data queries.

***

### hoveredFrame

```ts
hoveredFrame: FrameStore | null = null;
```

Defined in: [src/stores/AppStore/AppStore.ts:314](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L314)

***

### imageFittingStore

```ts
readonly imageFittingStore: ImageFittingStore;
```

Defined in: [src/stores/AppStore/AppStore.ts:296](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L296)

***

### imageGenerationJobs

```ts
readonly imageGenerationJobs: ImageGenerationJobStore;
```

Defined in: [src/stores/AppStore/AppStore.ts:305](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L305)

The jobs that make moment images and PV images for scripts.

***

### imageRatio

```ts
imageRatio: number = 1;
```

Defined in: [src/stores/AppStore/AppStore.ts:338](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L338)

***

### imageViewConfigStore

```ts
readonly imageViewConfigStore: ImageViewConfigStore = ImageViewConfigStore.Instance;
```

Defined in: [src/stores/AppStore/AppStore.ts:303](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L303)

Configuration of the images in the image view widget.

***

### isAstReady

```ts
isAstReady: boolean = false;
```

Defined in: [src/stores/AppStore/AppStore.ts:308](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L308)

***

### isCartaComputeReady

```ts
isCartaComputeReady: boolean = false;
```

Defined in: [src/stores/AppStore/AppStore.ts:309](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L309)

***

### isCursorFrozen

```ts
isCursorFrozen: boolean = false;
```

Defined in: [src/stores/AppStore/AppStore.ts:335](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L335)

***

### isCursorMirrored

```ts
isCursorMirrored: boolean = false;
```

Defined in: [src/stores/AppStore/AppStore.ts:336](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L336)

***

### isExportingImage

```ts
isExportingImage: boolean = false;
```

Defined in: [src/stores/AppStore/AppStore.ts:339](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L339)

***

### isFileLoading

```ts
isFileLoading: boolean = false;
```

Defined in: [src/stores/AppStore/AppStore.ts:521](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L521)

***

### isFileSaving

```ts
isFileSaving: boolean = false;
```

Defined in: [src/stores/AppStore/AppStore.ts:527](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L527)

***

### isLoadingMultipleFiles

```ts
isLoadingMultipleFiles: boolean = false;
```

Defined in: [src/stores/AppStore/AppStore.ts:391](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L391)

***

### isLoadingWorkspace

```ts
isLoadingWorkspace: boolean = false;
```

Defined in: [src/stores/AppStore/AppStore.ts:529](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L529)

***

### isResumingSession

```ts
isResumingSession: boolean = false;
```

Defined in: [src/stores/AppStore/AppStore.ts:528](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L528)

***

### isSplashScreenVisible

```ts
isSplashScreenVisible: boolean = true;
```

Defined in: [src/stores/AppStore/AppStore.ts:361](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L361)

***

### isToolbarExpanded

```ts
isToolbarExpanded: boolean = true;
```

Defined in: [src/stores/AppStore/AppStore.ts:337](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L337)

***

### layoutStore

```ts
readonly layoutStore: LayoutStore;
```

Defined in: [src/stores/AppStore/AppStore.ts:289](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L289)

***

### loadingWorkspaceName

```ts
loadingWorkspaceName: string = "";
```

Defined in: [src/stores/AppStore/AppStore.ts:533](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L533)

The name of the workspace that is loading, as the user knows it.

***

### logStore

```ts
readonly logStore: LogStore;
```

Defined in: [src/stores/AppStore/AppStore.ts:292](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L292)

***

### newRelease

```ts
newRelease: string = "";
```

Defined in: [src/stores/AppStore/AppStore.ts:398](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L398)

***

### overlaySettings

```ts
readonly overlaySettings: OverlaySettings;
```

Defined in: [src/stores/AppStore/AppStore.ts:293](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L293)

***

### preferenceStore

```ts
readonly preferenceStore: PreferenceStore;
```

Defined in: [src/stores/AppStore/AppStore.ts:294](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L294)

***

### previewFrames

```ts
previewFrames: ObservableMap<number, FrameStore>;
```

Defined in: [src/stores/AppStore/AppStore.ts:311](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L311)

***

### rasterScalingReference

```ts
rasterScalingReference: FrameStore | null = null;
```

Defined in: [src/stores/AppStore/AppStore.ts:331](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L331)

***

### regionClipboard

```ts
regionClipboard: 
  | RegionClipboardData
  | null = null;
```

Defined in: [src/stores/AppStore/AppStore.ts:326](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L326)

***

### regionHistograms

```ts
regionHistograms: Map<number, ObservableMap<number, ObservableMap<number, ObservableMap<string, $Properties>>>>;
```

Defined in: [src/stores/AppStore/AppStore.ts:325](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L325)

The histograms by file ID, region ID, Stokes and the key of their configuration. Widgets can ask for several configurations of one region.

***

### regionStats

```ts
regionStats: Map<number, ObservableMap<number, ObservableMap<number, RegionStatsData>>>;
```

Defined in: [src/stores/AppStore/AppStore.ts:323](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L323)

***

### scriptingService

```ts
readonly scriptingService: ScriptingService;
```

Defined in: [src/stores/AppStore/AppStore.ts:278](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L278)

***

### shouldMatchMoment

```ts
shouldMatchMoment: boolean = true;
```

Defined in: [src/stores/AppStore/AppStore.ts:613](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L613)

***

### shouldShowNewRelease

```ts
shouldShowNewRelease: boolean = false;
```

Defined in: [src/stores/AppStore/AppStore.ts:397](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L397)

***

### shouldSyncContourToFrame

```ts
shouldSyncContourToFrame: boolean = true;
```

Defined in: [src/stores/AppStore/AppStore.ts:316](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L316)

***

### shouldSyncFrameToContour

```ts
shouldSyncFrameToContour: boolean = true;
```

Defined in: [src/stores/AppStore/AppStore.ts:317](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L317)

***

### snippetStore

```ts
readonly snippetStore: SnippetStore;
```

Defined in: [src/stores/AppStore/AppStore.ts:291](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L291)

***

### spatialProfiles

```ts
spatialProfiles: Map<string, SpatialProfileStore>;
```

Defined in: [src/stores/AppStore/AppStore.ts:321](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L321)

***

### spatialReference

```ts
spatialReference: FrameStore | null = null;
```

Defined in: [src/stores/AppStore/AppStore.ts:329](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L329)

***

### spectralMatchingType

```ts
spectralMatchingType: SpectralType = SpectralType.VRAD;
```

Defined in: [src/stores/AppStore/AppStore.ts:610](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L610)

***

### spectralProfiles

```ts
spectralProfiles: Map<number, ObservableMap<number, SpectralProfileStore>>;
```

Defined in: [src/stores/AppStore/AppStore.ts:322](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L322)

***

### spectralReference

```ts
spectralReference: FrameStore | null = null;
```

Defined in: [src/stores/AppStore/AppStore.ts:330](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L330)

***

### systemTheme

```ts
systemTheme: string = "";
```

Defined in: [src/stores/AppStore/AppStore.ts:598](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L598)

***

### taskCurrentTime

```ts
taskCurrentTime: number = 0;
```

Defined in: [src/stores/AppStore/AppStore.ts:520](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L520)

***

### taskProgress

```ts
taskProgress: number = 0;
```

Defined in: [src/stores/AppStore/AppStore.ts:518](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L518)

***

### taskStartTime

```ts
taskStartTime: number = 0;
```

Defined in: [src/stores/AppStore/AppStore.ts:519](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L519)

***

### telemetryService

```ts
readonly telemetryService: TelemetryService;
```

Defined in: [src/stores/AppStore/AppStore.ts:280](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L280)

***

### tileService

```ts
readonly tileService: TileService;
```

Defined in: [src/stores/AppStore/AppStore.ts:277](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L277)

***

### timeSeriesStore

```ts
readonly timeSeriesStore: TimeSeriesStore;
```

Defined in: [src/stores/AppStore/AppStore.ts:299](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L299)

Management of the virtual time-series axis.

***

### username

```ts
username: string = "";
```

Defined in: [src/stores/AppStore/AppStore.ts:385](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L385)

***

### widgetsStore

```ts
readonly widgetsStore: WidgetsStore;
```

Defined in: [src/stores/AppStore/AppStore.ts:295](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L295)

***

### workspaceLoadingStep

```ts
workspaceLoadingStep: 
  | WorkspaceLoadingStep
  | undefined = undefined;
```

Defined in: [src/stores/AppStore/AppStore.ts:531](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L531)

The step that a workspace load is waiting for, with its progress and its Skip. It is undefined when the load waits for nothing.

***

### workspaceRecovery

```ts
workspaceRecovery: WorkspaceRecoveryStore | undefined = undefined;
```

Defined in: [src/stores/AppStore/AppStore.ts:538](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L538)

The items of a restore stage that failed, while the restore waits for the user to choose what to do with them.

***

### workspaceRestoreProgress

```ts
workspaceRestoreProgress: 
  | WorkspaceRestoreProgress
  | undefined = undefined;
```

Defined in: [src/stores/AppStore/AppStore.ts:534](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L534)

***

### workspaceRestoreReport

```ts
workspaceRestoreReport: 
  | WorkspaceRestoreReport
  | undefined = undefined;
```

Defined in: [src/stores/AppStore/AppStore.ts:536](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L536)

The report of the last restore, while the report dialog is open.

***

### workspaceWriteBack

```ts
workspaceWriteBack: WorkspaceWriteBackState = "none";
```

Defined in: [src/stores/AppStore/AppStore.ts:540](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L540)

The state of writing the new locations of the last report to the stored workspace.

***

### workspaceWriteBackSkipped

```ts
workspaceWriteBackSkipped: 
  | WorkspaceSourceChanges
  | undefined = undefined;
```

Defined in: [src/stores/AppStore/AppStore.ts:542](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L542)

The new locations that the last write-back of the report skipped. Set when `workspaceWriteBack` is "partial".

***

### zIndexManager

```ts
zIndexManager: FloatingObjzIndexManager;
```

Defined in: [src/stores/AppStore/AppStore.ts:345](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L345)

## Accessors

### activeFrame

#### Get Signature

```ts
get activeFrame(): FrameStore | null;
```

Defined in: [src/stores/AppStore/AppStore.ts:3650](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L3650)

The active frame. If the active image is a loaded image or a PV preview, returns the corresponding frame.
If the active image is a color blended image, returns the base frame.

##### Returns

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md) | `null`

***

### activeFrameFileId

#### Get Signature

```ts
get activeFrameFileId(): number | undefined;
```

Defined in: [src/stores/AppStore/AppStore.ts:649](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L649)

##### Returns

`number` | `undefined`

***

### activeFrameIndex

#### Get Signature

```ts
get activeFrameIndex(): number;
```

Defined in: [src/stores/AppStore/AppStore.ts:653](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L653)

##### Returns

`number`

***

### activeImageIndex

#### Get Signature

```ts
get activeImageIndex(): number;
```

Defined in: [src/stores/AppStore/AppStore.ts:3641](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L3641)

The index of the active image in the image list.

##### Returns

`number`

***

### catalogNum

#### Get Signature

```ts
get catalogNum(): number;
```

Defined in: [src/stores/AppStore/AppStore.ts:674](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L674)

##### Returns

`number`

***

### contourFrames

#### Get Signature

```ts
get contourFrames(): Map<FrameStore, FrameStore[]>;
```

Defined in: [src/stores/AppStore/AppStore.ts:756](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L756)

##### Returns

`Map`\<[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md), [`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)\[]>

***

### estimatedTaskRemainingTime

#### Get Signature

```ts
get estimatedTaskRemainingTime(): number | undefined;
```

Defined in: [src/stores/AppStore/AppStore.ts:554](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L554)

##### Returns

`number` | `undefined`

***

### focusedRegion

#### Get Signature

```ts
get focusedRegion(): RegionStore | null;
```

Defined in: [src/stores/AppStore/AppStore.ts:3742](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L3742)

##### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md) | `null`

***

### frameChannels

#### Get Signature

```ts
get frameChannels(): number[];
```

Defined in: [src/stores/AppStore/AppStore.ts:699](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L699)

##### Returns

`number`\[]

***

### frameMap

#### Get Signature

```ts
get frameMap(): Map<number, FrameStore>;
```

Defined in: [src/stores/AppStore/AppStore.ts:664](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L664)

##### Returns

`Map`\<`number`, [`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)>

***

### frameNames

#### Get Signature

```ts
get frameNames(): OptionProps[];
```

Defined in: [src/stores/AppStore/AppStore.ts:678](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L678)

##### Returns

`OptionProps`\[]

***

### frameNum

#### Get Signature

```ts
get frameNum(): number;
```

Defined in: [src/stores/AppStore/AppStore.ts:660](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L660)

##### Returns

`number`

***

### frameOptions

#### Get Signature

```ts
get frameOptions(): FrameOption[];
```

Defined in: [src/stores/AppStore/AppStore.ts:688](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L688)

##### Returns

`FrameOption`\[]

***

### frames

#### Get Signature

```ts
get frames(): FrameStore[];
```

Defined in: [src/stores/AppStore/AppStore.ts:616](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L616)

All the loaded images in the image list.

##### Returns

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)\[]

***

### frameStokes

#### Get Signature

```ts
get frameStokes(): number[];
```

Defined in: [src/stores/AppStore/AppStore.ts:703](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L703)

##### Returns

`number`\[]

***

### frontendVersion

#### Get Signature

```ts
get frontendVersion(): string;
```

Defined in: [src/stores/AppStore/AppStore.ts:563](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L563)

##### Returns

`string`

***

### isAppendFileDisabled

#### Get Signature

```ts
get isAppendFileDisabled(): boolean;
```

Defined in: [src/stores/AppStore/AppStore.ts:631](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L631)

##### Returns

`boolean`

***

### isDarkTheme

#### Get Signature

```ts
get isDarkTheme(): boolean;
```

Defined in: [src/stores/AppStore/AppStore.ts:601](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L601)

##### Returns

`boolean`

***

### isFrameLockedToContour

#### Get Signature

```ts
get isFrameLockedToContour(): boolean;
```

Defined in: [src/stores/AppStore/AppStore.ts:3701](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L3701)

##### Returns

`boolean`

***

### isOpenFileDisabled

#### Get Signature

```ts
get isOpenFileDisabled(): boolean;
```

Defined in: [src/stores/AppStore/AppStore.ts:627](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L627)

Whether the session is in no state to be asked to open a file.

This gates the file browser and the close action, from the menu and from the keyboard alike,
so a workspace being restored is covered here rather than at each entry point: a restore is a
long run of opens and closes of its own, and the keyboard reaches past the dialog it puts up.

##### Returns

`boolean`

***

### isReadOnly

#### Get Signature

```ts
get isReadOnly(): boolean;
```

Defined in: [src/stores/AppStore/AppStore.ts:636](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L636)

Whether the backend refuses to write files on the server, such as images and region files.

##### Returns

`boolean`

***

### isWorkspaceStorageReadOnly

#### Get Signature

```ts
get isWorkspaceStorageReadOnly(): boolean;
```

Defined in: [src/stores/AppStore/AppStore.ts:644](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L644)

Whether the server says that it stores workspaces but does not accept changes to them. A server that does not
report `database` gets the changes, and decides itself.

##### Returns

`boolean`

***

### modifierString

#### Get Signature

```ts
get modifierString(): "ctrl + " | "cmd +" | "alt + ";
```

Defined in: [src/stores/AppStore/AppStore.ts:584](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L584)

##### Returns

`"ctrl + "` | `"cmd +"` | `"alt + "`

***

### pixelRatio

#### Get Signature

```ts
get pixelRatio(): number;
```

Defined in: [src/stores/AppStore/AppStore.ts:778](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L778)

This is devicePixelRatio \* imageRatio, which is used to make image rendering consistent across different devices.

##### Returns

`number`

***

### spatialAndSpectalMatchedFileIds

#### Get Signature

```ts
get spatialAndSpectalMatchedFileIds(): number[];
```

Defined in: [src/stores/AppStore/AppStore.ts:728](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L728)

##### Returns

`number`\[]

***

### vectorOverlayFrames

#### Get Signature

```ts
get vectorOverlayFrames(): Map<FrameStore, FrameStore[]>;
```

Defined in: [src/stores/AppStore/AppStore.ts:766](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L766)

##### Returns

`Map`\<[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md), [`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)\[]>

***

### workspaceSaveBlocker

#### Get Signature

```ts
get workspaceSaveBlocker(): string | undefined;
```

Defined in: [src/stores/AppStore/AppStore.ts:3411](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L3411)

Returns why the session cannot be saved as a workspace now, or undefined when it can. The
Workspace dialog shows the reason before the user saves.

##### Returns

`string` | `undefined`

***

### Instance

#### Get Signature

```ts
get static Instance(): AppStore;
```

Defined in: [src/stores/AppStore/AppStore.ts:271](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L271)

##### Returns

`AppStore`

## Methods

### addFrame()

```ts
addFrame(
   ack, 
   directory, 
   isLelExpr, 
   hdu, 
   isGenerated?, 
   shouldSetAsActive?, 
   shouldUpdateStartingDirectory?
): boolean;
```

Defined in: [src/stores/AppStore/AppStore.ts:794](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L794)

Adds a frame to the frame array based on the provided parameters.

#### Parameters

##### ack

`$Properties`

The ack message received after opening a file.

##### directory

`string`

The path to the parent directory of the file.

##### isLelExpr

`boolean`

Whether the file is opened with an image arithmetic (CASA lattice expression) string.

##### hdu

`string`

The Header Data Unit (HDU) identifier of the file.

##### isGenerated?

`boolean` = `false`

Whether the frame is a generated in-memory image. Used for the telemetry message. A generated image has no folder, so its folder is not saved as the last used folder.

##### shouldSetAsActive?

`boolean` = `true`

Whether the frame should be set as the active frame.

##### shouldUpdateStartingDirectory?

`boolean` = `true`

Whether to update the starting directory in the file browser. Required for carta-python.

#### Returns

`boolean`

Whether the frame was successfully added.

***

### addPreviewFrame()

```ts
addPreviewFrame(
   ack, 
   directory, 
   hdu, 
   sourceFileId, 
   pvGeneratorWidgetStore
): FrameStore | undefined;
```

Defined in: [src/stores/AppStore/AppStore.ts:890](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L890)

#### Parameters

##### ack

`any`

##### directory

`string`

##### hdu

`string`

##### sourceFileId

`number` | `undefined`

##### pvGeneratorWidgetStore

[`PvGeneratorWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/PvGeneratorWidgetStore.md)

#### Returns

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md) | `undefined`

***

### addRegionsInBatch()

```ts
addRegionsInBatch(
   frame, 
   regions, 
   regionStyleMap, 
   startIndex, 
   count
): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:1614](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L1614)

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)

##### regions

\[`string`, `$Properties`]\[]

##### regionStyleMap

`Map`\<`string`, `$Properties`>

##### startIndex

`number`

##### count

`number`

#### Returns

`void`

***

### appendCatalog()

```ts
appendCatalog(
   directory, 
   file, 
   previewDataSize, 
   targetFrameId?
): Generator<Promise<number | undefined>, number | undefined, number | undefined>;
```

Defined in: [src/stores/AppStore/AppStore.ts:1478](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L1478)

#### Parameters

##### directory

`string`

##### file

`string`

##### previewDataSize

`number`

##### targetFrameId?

`number`

#### Returns

`Generator`\<`Promise`\<`number` | `undefined`>, `number` | `undefined`, `number` | `undefined`>

***

### appendConcatFile()

```ts
appendConcatFile(
   stokesFiles, 
   directory, 
   hdu
): Promise<any>;
```

Defined in: [src/stores/AppStore/AppStore.ts:1092](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L1092)

#### Parameters

##### stokesFiles

`$Properties`\[]

##### directory

`string`

##### hdu

`string`

#### Returns

`Promise`\<`any`>

***

### appendFile()

```ts
appendFile(
   path, 
   filename?, 
   hdu?, 
   isImageArithmetic?, 
   shouldSetAsActive?, 
   shouldUpdateStartingDirectory?
): Generator<Generator<Promise<$Properties>, FrameStore | null | undefined, unknown>, any, unknown>;
```

Defined in: [src/stores/AppStore/AppStore.ts:1119](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L1119)

Appends a file at the given path to the list of existing open files.

#### Parameters

##### path

`string`

The path to the parent directory of the file to open, or of the file itself.

##### filename?

`string`

The filename of the file to open.

##### hdu?

`string`

The Header Data Unit (HDU) to open. If left blank, the first image HDU will be opened.

##### isImageArithmetic?

`boolean` = `false`

Whether to treat the filename as an image arithmetic (CASA lattice expression) string.

##### shouldSetAsActive?

`boolean` = `true`

Whether to set the appended file as the active frame.

##### shouldUpdateStartingDirectory?

`boolean` = `true`

Whether to update the starting directory in the file browser. Required for carta-python.

#### Returns

`Generator`\<`Generator`\<`Promise`\<`$Properties`>, [`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md) | `null` | `undefined`, `unknown`>, `any`, `unknown`>

A promise that resolves to the FrameStore of the opened file.

#### Example

```ts
// Append a file with the given path and filename
const file = await appendFile("/path/to/directory", "example.fits");
```

***

### cancelCubeHistogramRequest()

```ts
cancelCubeHistogramRequest(fileId?): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:1749](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L1749)

#### Parameters

##### fileId?

`number` = `-1`

#### Returns

`void`

***

### cancelLoadingWorkspace()

```ts
cancelLoadingWorkspace(): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:3383](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L3383)

Stop the workspace load that is running, and close everything that it has opened so far. The
session is then empty.

While the load still reads the workspace, no restore has changed the session yet. Then Cancel
keeps the images that the user has open.

#### Returns

`void`

***

### cancelRequestingMoment()

```ts
cancelRequestingMoment(fileId?): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:1857](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L1857)

#### Parameters

##### fileId?

`number` = `-1`

#### Returns

`void`

***

### cancelRequestingPV()

```ts
cancelRequestingPV(fileId?, previewId?): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:2002](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L2002)

#### Parameters

##### fileId?

`number` = `-1`

##### previewId?

`number`

#### Returns

`void`

***

### clearRasterScalingReference()

```ts
clearRasterScalingReference(): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:4147](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L4147)

#### Returns

`void`

***

### clearSpatialReference()

```ts
clearSpatialReference(shouldMoveRegions?): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:3938](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L3938)

Stops matching every image to the spatial reference.

#### Parameters

##### shouldMoveRegions?

`boolean` = `true`

whether each matched image takes a copy of the regions and the cursor
of the reference. Leave them where they are when the images are
closed next.

#### Returns

`void`

***

### clearSpectralReference()

```ts
clearSpectralReference(): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:4053](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L4053)

#### Returns

`void`

***

### closeCurrentFile()

```ts
closeCurrentFile(shouldConfirmClose?): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:1215](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L1215)

Closes the currently active image if the active image is not a PV preview.

#### Parameters

##### shouldConfirmClose?

`boolean` = `false`

Flag indicating whether to display a confirmation dialog before closing.

#### Returns

`void`

***

### closeFile()

```ts
closeFile(frame, shouldConfirmClose?): Generator<Promise<boolean>, void, unknown>;
```

Defined in: [src/stores/AppStore/AppStore.ts:1186](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L1186)

Closes a loaded image.

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)

The loaded image.

##### shouldConfirmClose?

`boolean` = `true`

Flag indicating whether to display a confirmation dialog before closing.

#### Returns

`Generator`\<`Promise`\<`boolean`>, `void`, `unknown`>

***

### closeImage()

```ts
closeImage(image, shouldConfirmClose?): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:1173](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L1173)

Closes a loaded image or a color blended image.

#### Parameters

##### image

[`ImageViewItem`](https://cartavis.org/carta-frontend/next/api/models/index.md#imageviewitem)

The image item to close.

##### shouldConfirmClose?

`boolean` = `true`

Flag indicating whether to display a confirmation dialog before closing.

#### Returns

`void`

***

### closeOtherFiles()

```ts
closeOtherFiles(frame, shouldConfirmClose?): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:1238](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L1238)

Closes all the loaded image except the provided one.

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)

A loaded image.

##### shouldConfirmClose?

`boolean` = `true`

Flag indicating whether to display a confirmation dialog before closing.

#### Returns

`void`

***

### closeOtherImages()

```ts
closeOtherImages(frame): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:1225](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L1225)

Closes all the images except the provided loaded image.

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)

A loaded image.

#### Returns

`void`

***

### closeWorkspace()

```ts
closeWorkspace(): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:3532](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L3532)

#### Returns

`void`

***

### closeWorkspaceRestoreReport()

```ts
closeWorkspaceRestoreReport(): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:3361](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L3361)

#### Returns

`void`

***

### copySelectedRegion()

```ts
copySelectedRegion(): boolean;
```

Defined in: [src/stores/AppStore/AppStore.ts:3746](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L3746)

#### Returns

`boolean`

***

### decreaseImageRatio()

```ts
decreaseImageRatio(): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:4242](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L4242)

#### Returns

`void`

***

### delay()

```ts
delay(time): Promise<unknown>;
```

Defined in: [src/stores/AppStore/AppStore.ts:4259](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L4259)

#### Parameters

##### time

`number`

#### Returns

`Promise`\<`unknown`>

***

### deleteAllAnnotations()

```ts
deleteAllAnnotations(): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:1708](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L1708)

Deletes all annotations.

#### Returns

`void`

***

### deleteAllRegions()

```ts
deleteAllRegions(): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:1700](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L1700)

Deletes all regions including annotations.

#### Returns

`void`

***

### deleteAllRegularRegions()

```ts
deleteAllRegularRegions(): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:1715](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L1715)

Deletes all regular regions.

#### Returns

`void`

***

### deleteRegion()

```ts
deleteRegion(region): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:3862](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L3862)

#### Parameters

##### region

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md)

#### Returns

`void`

***

### deleteSelectedRegions()

```ts
deleteSelectedRegions(): boolean;
```

Defined in: [src/stores/AppStore/AppStore.ts:3831](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L3831)

#### Returns

`boolean`

***

### deleteWorkspaces()

```ts
deleteWorkspaces(names): Promise<void>;
```

Defined in: [src/stores/AppStore/AppStore.ts:3502](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L3502)

Deletes the workspaces one at a time. Shows one toast for the workspaces that are deleted, and
one alert for the workspaces that could not be deleted.

#### Parameters

##### names

`string`\[]

#### Returns

`Promise`\<`void`>

***

### endFileLoading()

```ts
endFileLoading(): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:571](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L571)

#### Returns

`void`

***

### endFileSaving()

```ts
endFileSaving(): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:579](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L579)

#### Returns

`void`

***

### exportImage()

```ts
exportImage(imageRatio): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:4197](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L4197)

#### Parameters

##### imageRatio

`number`

#### Returns

`void`

***

### exportRegions()

```ts
exportRegions(
   directory, 
   file, 
   coordType, 
   fileType, 
   exportRegions, 
   shouldOverwrite?, 
   targetFrame?
): Generator<Promise<$Properties>, void, unknown>;
```

Defined in: [src/stores/AppStore/AppStore.ts:1651](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L1651)

Exports specified regions and saves a region file to the provided directory.

#### Parameters

##### directory

`string`

The directory where the region file will be saved.

##### file

`string`

The filename of the region file.

##### coordType

`CoordinateType`

The coordinate system used in the exported region file.

##### fileType

`any`

The type of the exported region file.

##### exportRegions

`number`\[]

The indices of the regions to be exported.

##### shouldOverwrite?

`boolean` = `false`

Whether to allow overwriting existing files.

##### targetFrame?

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)

The target frame containing the regions. If not provided, the active frame is used.

#### Returns

`Generator`\<`Promise`\<`$Properties`>, `void`, `unknown`>

***

### fetchParameter()

```ts
fetchParameter(val): any;
```

Defined in: [src/stores/AppStore/AppStore.ts:4295](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L4295)

#### Parameters

##### val

`any`

#### Returns

`any`

***

### getAppContainer()

```ts
getAppContainer(): HTMLElement | null;
```

Defined in: [src/stores/AppStore/AppStore.ts:352](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L352)

#### Returns

`HTMLElement` | `null`

***

### getFileList()

```ts
getFileList(directory): Promise<$Properties>;
```

Defined in: [src/stores/AppStore/AppStore.ts:4302](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L4302)

#### Parameters

##### directory

`string`

#### Returns

`Promise`\<`$Properties`>

***

### getFrame()

```ts
getFrame(fileId): FrameStore | null | undefined;
```

Defined in: [src/stores/AppStore/AppStore.ts:3727](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L3727)

#### Parameters

##### fileId

`number`

#### Returns

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md) | `null` | `undefined`

***

### getFrameIndex()

```ts
getFrameIndex(fileId): number;
```

Defined in: [src/stores/AppStore/AppStore.ts:3738](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L3738)

#### Parameters

##### fileId

`number`

#### Returns

`number`

***

### getFrameName()

```ts
getFrameName(fileId): string | undefined;
```

Defined in: [src/stores/AppStore/AppStore.ts:3734](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L3734)

#### Parameters

##### fileId

`number`

#### Returns

`string` | `undefined`

***

### getImageDataUrl()

```ts
getImageDataUrl(backgroundColor): string | null;
```

Defined in: [src/stores/AppStore/AppStore.ts:4249](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L4249)

#### Parameters

##### backgroundColor

`string`

#### Returns

`string` | `null`

***

### handleCatalogFilterStream()

```ts
handleCatalogFilterStream(stream): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:2880](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L2880)

#### Parameters

##### stream

[`StreamedMessage`](https://cartavis.org/carta-frontend/next/api/services/interfaces/StreamedMessage.md)\<`CatalogFilterResponse`>

#### Returns

`void`

***

### handleContourImageStream()

```ts
handleContourImageStream(contourImageData): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:2873](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L2873)

#### Parameters

##### contourImageData

`ContourImageData`

#### Returns

`void`

***

### handleErrorStream()

```ts
handleErrorStream(errorData): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:2945](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L2945)

#### Parameters

##### errorData

`ErrorData`

#### Returns

`void`

***

### handleFileProgressStream()

```ts
handleFileProgressStream(fileProgress): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:2895](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L2895)

#### Parameters

##### fileProgress

`ListProgress`

#### Returns

`void`

***

### handleFittingProgressStream()

```ts
handleFittingProgressStream(fittingProgress): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:2928](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L2928)

#### Parameters

##### fittingProgress

`FittingProgress`

#### Returns

`void`

***

### handleMomentProgressStream()

```ts
handleMomentProgressStream(momentProgress): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:2884](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L2884)

#### Parameters

##### momentProgress

`MomentProgress`

#### Returns

`void`

***

### handlePvPreviewStream()

```ts
handlePvPreviewStream(pvPreviewData): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:2904](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L2904)

#### Parameters

##### pvPreviewData

`PvPreviewData`

#### Returns

`void`

***

### handlePvProgressStream()

```ts
handlePvProgressStream(pvProgress): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:2917](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L2917)

#### Parameters

##### pvProgress

`PvProgress`

#### Returns

`void`

***

### handleRegionHistogramStream()

```ts
handleRegionHistogramStream(regionHistogramData): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:2735](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L2735)

#### Parameters

##### regionHistogramData

`RegionHistogramData`

#### Returns

`void`

***

### handleRegionStatsStream()

```ts
handleRegionStatsStream(regionStatsData): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:2853](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L2853)

#### Parameters

##### regionStatsData

`RegionStatsData`

#### Returns

`void`

***

### handleScriptingRequest()

```ts
handleScriptingRequest(request): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:2974](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L2974)

#### Parameters

##### request

`$Properties`

#### Returns

`void`

***

### handleSpatialProfileStream()

```ts
handleSpatialProfileStream(spatialProfileData): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:2688](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L2688)

#### Parameters

##### spatialProfileData

`$Properties`

#### Returns

`void`

***

### handleSpectralProfileStream()

```ts
handleSpectralProfileStream(spectralProfileData): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:2708](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L2708)

#### Parameters

##### spectralProfileData

`SpectralProfileData`

#### Returns

`void`

***

### handleThemeChange()

```ts
handleThemeChange(isDarkMode): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:513](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L513)

#### Parameters

##### isDarkMode

`boolean`

#### Returns

`void`

***

### handleTileStream()

```ts
handleTileStream(tileStreamDetails): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:2788](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L2788)

#### Parameters

##### tileStreamDetails

[`TileStreamDetails`](https://cartavis.org/carta-frontend/next/api/services/interfaces/TileStreamDetails.md)

#### Returns

`void`

***

### handleVectorTileStream()

```ts
handleVectorTileStream(vectorTileData): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:2936](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L2936)

#### Parameters

##### vectorTileData

`VectorOverlayTileData`

#### Returns

`void`

***

### hideSplashScreen()

```ts
hideSplashScreen(): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:365](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L365)

#### Returns

`void`

***

### importRegion()

```ts
importRegion(
   directory, 
   file, 
   type, 
   targetFrame?
): Generator<Promise<$Properties>, void, unknown>;
```

Defined in: [src/stores/AppStore/AppStore.ts:1572](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L1572)

Imports a region file to the active frame or a specified frame.
Supported file types are CRTF and DS9.

#### Parameters

##### directory

`string`

The directory containing the region file.

##### file

`string`

The filename of the region file.

##### type

`any`

The [type](https://carta-protobuf.readthedocs.io/en/latest/enums.html#filetype) of the region file (`CRTF` or `DS9_REG`).

##### targetFrame?

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)

The frame to which the regions should be imported. If not provided, the active frame is used. If the frame is spatially matched, the reference frame is used.

#### Returns

`Generator`\<`Promise`\<`$Properties`>, `void`, `unknown`>

***

### isActiveImage()

```ts
isActiveImage(image): boolean;
```

Defined in: [src/stores/AppStore/AppStore.ts:3669](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L3669)

Checks if the given image is the active image.

#### Parameters

##### image

[`ImageItem`](https://cartavis.org/carta-frontend/next/api/models/index.md#imageitem)

The image to check.

#### Returns

`boolean`

Whether the given image is the active image.

***

### loadConcatStokes()

```ts
loadConcatStokes(
   stokesFiles, 
   directory, 
   hdu
): Promise<any>;
```

Defined in: [src/stores/AppStore/AppStore.ts:1063](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L1063)

#### Parameters

##### stokesFiles

`$Properties`\[]

##### directory

`string`

##### hdu

`string`

#### Returns

`Promise`\<`any`>

***

### loadDefaultFiles()

```ts
loadDefaultFiles(): Generator<
  | Generator<Promise<$Properties>, FrameStore | null | undefined, unknown>
| Generator<Promise<unknown>, boolean, any>, void, unknown>;
```

Defined in: [src/stores/AppStore/AppStore.ts:454](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L454)

#### Returns

`Generator`\<
\| `Generator`\<`Promise`\<`$Properties`>, [`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md) | `null` | `undefined`, `unknown`>
\| `Generator`\<`Promise`\<`unknown`>, `boolean`, `any`>, `void`, `unknown`>

***

### loadFile()

```ts
loadFile(
   path, 
   filename, 
   hdu, 
   isImageArithmetic, 
   shouldSetAsActive?, 
   shouldUpdateStartingDirectory?
): Generator<Promise<$Properties>, FrameStore | null | undefined, unknown>;
```

Defined in: [src/stores/AppStore/AppStore.ts:958](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L958)

Loads a file at the given path and adds it as a frame to the application.

#### Parameters

##### path

`string`

The path to the parent directory of the file to load, or of the file itself.

##### filename

`string`

The filename of the file to load.

##### hdu

`string`

The Header Data Unit (HDU) to load. If left blank, the first image HDU will be loaded.

##### isImageArithmetic

`boolean`

Whether to treat the file as an image arithmetic (CASA lattice expression) string.

##### shouldSetAsActive?

`boolean` = `true`

Whether the loaded frame should be set as the active frame.

##### shouldUpdateStartingDirectory?

`boolean` = `true`

Whether to update the starting directory in the file browser. Required for carta-python.

#### Returns

`Generator`\<`Promise`\<`$Properties`>, [`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md) | `null` | `undefined`, `unknown`>

The added frame.

#### Throws

If there is an error loading the file.

***

### loadRemoteFile()

```ts
loadRemoteFile(remoteRequest): Generator<Promise<$Properties>, FrameStore | undefined, any>;
```

Defined in: [src/stores/AppStore/AppStore.ts:1022](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L1022)

Loads a file by HiPS data queries and adds it as a frame.

#### Parameters

##### remoteRequest

`$Properties`

Parameters for the query.

#### Returns

`Generator`\<`Promise`\<`$Properties`>, [`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md) | `undefined`, `any`>

The added frame.

#### Throws

If there is an error loading the file.

***

### loadWorkspace()

```ts
loadWorkspace(
   name, 
   isKey?, 
   prepared?, 
   options?
): Generator<Promise<unknown>, boolean, any>;
```

Defined in: [src/stores/AppStore/AppStore.ts:3185](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L3185)

#### Parameters

##### name

`string`

##### isKey?

`boolean` = `false`

##### prepared?

###### leftOut?

[`WorkspaceLeftOutItems`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/WorkspaceLeftOutItems.md)

###### workspace

[`Workspace`](https://cartavis.org/carta-frontend/next/api/models/interfaces/Workspace.md)

##### options?

###### checkWindowSize?

`boolean`

#### Returns

`Generator`\<`Promise`\<`unknown`>, `boolean`, `any`>

***

### matchAllRasterScaling()

```ts
matchAllRasterScaling(): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:4174](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L4174)

#### Returns

`void`

***

### matchAllSpatial()

```ts
matchAllSpatial(): Generator<
  | Promise<boolean>
| Generator<Promise<boolean>, void, unknown>, void, unknown>;
```

Defined in: [src/stores/AppStore/AppStore.ts:4001](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L4001)

#### Returns

`Generator`\<
\| `Promise`\<`boolean`>
\| `Generator`\<`Promise`\<`boolean`>, `void`, `unknown`>, `void`, `unknown`>

***

### matchAllSpectral()

```ts
matchAllSpectral(): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:4082](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L4082)

#### Returns

`void`

***

### nextImage()

```ts
nextImage(): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:1467](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L1467)

Shifts the active image to the next image. If the active image is a PV preview, the shift doesn't occur.

#### Returns

`void`

***

### onReconnectAlertClosed()

```ts
onReconnectAlertClosed(): Promise<void>;
```

Defined in: [src/stores/AppStore/AppStore.ts:2980](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L2980)

#### Returns

`Promise`\<`void`>

***

### openConcatFile()

```ts
openConcatFile(
   stokesFiles, 
   directory, 
   hdu
): Promise<any>;
```

Defined in: [src/stores/AppStore/AppStore.ts:1098](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L1098)

#### Parameters

##### stokesFiles

`$Properties`\[]

##### directory

`string`

##### hdu

`string`

#### Returns

`Promise`\<`any`>

***

### openFile()

```ts
openFile(
   path, 
   filename?, 
   hdu?, 
   isImageArithmetic?, 
   shouldUpdateStartingDirectory?
): Generator<Generator<Promise<$Properties>, FrameStore | null | undefined, unknown>, any, unknown>;
```

Defined in: [src/stores/AppStore/AppStore.ts:1140](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L1140)

Closes all existing files and opens a file at the given path.

#### Parameters

##### path

`string`

The path to the parent directory of the file to open, or of the file itself.

##### filename?

`string`

The filename of the file to open.

##### hdu?

`string`

The Header Data Unit (HDU) to open. If left blank, the first image HDU will be opened.

##### isImageArithmetic?

`boolean`

Whether to treat the filename as an image arithmetic (CASA lattice expression) string.

##### shouldUpdateStartingDirectory?

`boolean` = `true`

Whether to update the starting directory in the file browser. Required for carta-python.

#### Returns

`Generator`\<`Generator`\<`Promise`\<`$Properties`>, [`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md) | `null` | `undefined`, `unknown`>, `any`, `unknown`>

A promise that resolves to the FrameStore of the opened file.

#### Example

```ts
// Open a file with the given path and filename
const openedFile = await openFile("/path/to/directory", "example.fits");
```

***

### pasteRegion()

```ts
pasteRegion(): boolean;
```

Defined in: [src/stores/AppStore/AppStore.ts:3782](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L3782)

#### Returns

`boolean`

***

### prevImage()

```ts
prevImage(): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:1472](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L1472)

Shifts the active image to the previous image. If the active image is a PV preview, the shift doesn't occur.

#### Returns

`void`

***

### recalculateRequirements()

```ts
recalculateRequirements(): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:4315](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L4315)

#### Returns

`void`

***

### removeAllFrames()

```ts
removeAllFrames(): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:1386](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L1386)

Closes all the images in the image view widget.

#### Returns

`void`

***

### removePreviewFrame()

```ts
removePreviewFrame(previewId): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:1440](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L1440)

Closes a PV preview.

#### Parameters

##### previewId

`number`

The file id of the image cube from which the PV preview was created.

#### Returns

`void`

***

### reorderFrame()

```ts
reorderFrame(
   oldIndex, 
   newIndex, 
   length
): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:1517](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L1517)

Reorders images in the image list.

#### Parameters

##### oldIndex

`number`

The first index of the images to move.

##### newIndex

`number`

The index to move the image to.

##### length

`number`

The length of the images to move.

#### Returns

`void`

***

### requestCubeHistogram()

```ts
requestCubeHistogram(fileId?, coordinate?): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:1740](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L1740)

Ask the backend for the cube histogram of an image.

#### Parameters

##### fileId?

`number` = `-1`

The image. When it is left out, the active image is used.

##### coordinate?

`string`

The polarization to compute the histogram for, such as "Qz". When it is left out, the backend uses the Stokes that the frontend last sent for the image.

Send nothing when the histogram is complete, or while an earlier request is still being computed. Otherwise the backend would compute the histogram twice.

#### Returns

`void`

***

### requestFitting()

```ts
requestFitting(
   message, 
   isStillWanted?, 
   requestPlane?
): Generator<Promise<$Properties>, FrameStore[], unknown>;
```

Defined in: [src/stores/AppStore/AppStore.ts:2024](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L2024)

Request an image fitting.

#### Parameters

##### message

`$Properties`

##### isStillWanted?

() => `boolean`

called when the fit is done. When it returns false, the model and
residual images are closed on the backend, and the result is not shown.

##### requestPlane?

\| [`WorkspaceImagePlane`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceImagePlane.md)
\| `null`

the plane that the images record, as `ImageRequestOptions.plane`.

#### Returns

`Generator`\<`Promise`\<`$Properties`>, [`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)\[], `unknown`>

the model and residual images added to the session.

#### Throws

The error of the backend, or why the fit did not succeed, during a workspace restore
only. The restore lists it in its report, so no toast shows it.

***

### requestMoment()

```ts
requestMoment(
   message, 
   frame, 
   options?
): Generator<Promise<$Properties>, FrameStore[], unknown>;
```

Defined in: [src/stores/AppStore/AppStore.ts:1767](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L1767)

Request moment images of an image.

#### Parameters

##### message

`$Properties`

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)

##### options?

[`ImageRequestOptions`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/ImageRequestOptions.md) = `{}`

#### Returns

`Generator`\<`Promise`\<`$Properties`>, [`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)\[], `unknown`>

the moment images added to the session.

#### Throws

When `momentProblemOf` finds a problem with the request. Also the error of the
backend when `options.shouldThrow` is true, or during a workspace
restore when `options.shouldThrow` is left out. Also an `ImageRequestCancelledError`
when the request is cancelled and `options.shouldThrow` is true.

***

### requestPreviewPV()

```ts
requestPreviewPV(
   message, 
   frame, 
   id
): Generator<Promise<$Properties>, void, unknown>;
```

Defined in: [src/stores/AppStore/AppStore.ts:1961](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L1961)

#### Parameters

##### message

`$Properties`

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)

##### id

`string`

#### Returns

`Generator`\<`Promise`\<`$Properties`>, `void`, `unknown`>

***

### requestPV()

```ts
requestPV(
   message, 
   frame, 
   shouldKeepExisting, 
   options?
): Generator<Promise<$Properties>, FrameStore | undefined, unknown>;
```

Defined in: [src/stores/AppStore/AppStore.ts:1879](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L1879)

Request a PV image of an image.

#### Parameters

##### message

`$Properties`

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)

##### shouldKeepExisting

`boolean`

##### options?

[`ImageRequestOptions`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/ImageRequestOptions.md) = `{}`

#### Returns

`Generator`\<`Promise`\<`$Properties`>, [`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md) | `undefined`, `unknown`>

the PV image added to the session.

#### Throws

When `pvProblemOf` finds a problem with the request. Also the error of the backend
when `options.shouldThrow` is true, or during a workspace restore when
`options.shouldThrow` is left out. Also an `ImageRequestCancelledError` when the
request is cancelled and `options.shouldThrow` is true. A toast shows the error of
the backend only when the error is not thrown.

***

### resetCursorRegionSpectralProfileProgress()

```ts
resetCursorRegionSpectralProfileProgress(fileId): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:4474](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L4474)

#### Parameters

##### fileId

`number`

#### Returns

`void`

***

### resetImageRatio()

```ts
resetImageRatio(): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:4236](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L4236)

#### Returns

`void`

***

### resetRegionSpectralProfileProgress()

```ts
resetRegionSpectralProfileProgress(regionId): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:4478](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L4478)

#### Parameters

##### regionId

`number`

#### Returns

`void`

***

### restartTaskProgress()

```ts
restartTaskProgress(): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:544](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L544)

#### Returns

`void`

***

### saveFile()

```ts
saveFile(
   directory, 
   filename, 
   fileType, 
   regionId?, 
   channels?, 
   stokes?, 
   shouldDropDegenerateAxes?, 
   restFreq?, 
   shouldOverwrite?
): Generator<Promise<$Properties>, any, unknown>;
```

Defined in: [src/stores/AppStore/AppStore.ts:1147](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L1147)

#### Parameters

##### directory

`string`

##### filename

`string`

##### fileType

`FileType`

##### regionId?

`number`

##### channels?

`number`\[]

##### stokes?

`number`\[]

##### shouldDropDegenerateAxes?

`boolean`

##### restFreq?

`number`

##### shouldOverwrite?

`boolean` = `false`

#### Returns

`Generator`\<`Promise`\<`$Properties`>, `any`, `unknown`>

***

### saveWorkspace()

```ts
saveWorkspace(name): Generator<
  | Promise<Workspace | undefined>
| Promise<string | false | undefined>, boolean, unknown>;
```

Defined in: [src/stores/AppStore/AppStore.ts:3467](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L3467)

#### Parameters

##### name

`string`

#### Returns

`Generator`\<
\| `Promise`\<[`Workspace`](https://cartavis.org/carta-frontend/next/api/models/interfaces/Workspace.md) | `undefined`>
\| `Promise`\<`string` | `false` | `undefined`>, `boolean`, `unknown`>

***

### setActiveImage()

```ts
setActiveImage(activeImage): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:3636](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L3636)

Sets the active image.

#### Parameters

##### activeImage

[`ImageItem`](https://cartavis.org/carta-frontend/next/api/models/index.md#imageitem) | `null`

The image to set as the active image.

#### Returns

`void`

***

### setActiveImageById()

```ts
setActiveImageById(type, id): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:3592](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L3592)

Sets the active image by its type and stable store id.

For `ImageType.FRAME`, `id` is `frameInfo.fileId` (i.e. `FrameStore.id`).
For `ImageType.COLOR_BLENDING`, `id` is `ColorBlendingStore.id`.
For `ImageType.PV_PREVIEW`, `id` is `FrameStore.id`, which is always
`PREVIEW_PV_FILEID` (-2). Only one PV preview can exist at a time
(creating a new one replaces the old), so this id is unique in practice.

Preferred over `setActiveImageByIndex` for programmatic activation,
because `imageList` indices are volatile (images can be added,
removed, or reordered), whereas `(type, id)` is stable.

#### Parameters

##### type

[`ImageType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/ImageType.md)

The image-view item type.

##### id

`number`

The stable store id for that type.

#### Returns

`void`

***

### setActiveImageByIndex()

```ts
setActiveImageByIndex(index): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:3621](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L3621)

Sets the active image based on the image list index.

#### Parameters

##### index

`number`

The image list index.

#### Returns

`void`

***

### setAllReferences()

```ts
setAllReferences(frame): Generator<Generator<Promise<boolean>, void, unknown>, void, unknown>;
```

Defined in: [src/stores/AppStore/AppStore.ts:4130](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L4130)

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)

#### Returns

`Generator`\<`Generator`\<`Promise`\<`boolean`>, `void`, `unknown`>, `void`, `unknown`>

***

### setAppContainer()

```ts
setAppContainer(container): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:356](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L356)

#### Parameters

##### container

`HTMLElement` | `null`

#### Returns

`void`

***

### setAstReady()

```ts
setAstReady(isReady): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:2142](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L2142)

#### Parameters

##### isReady

`boolean`

#### Returns

`void`

***

### setAutoTheme()

```ts
setAutoTheme(): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:2154](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L2154)

#### Returns

`void`

***

### setCanvasUpdated()

```ts
setCanvasUpdated(): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:4289](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L4289)

#### Returns

`void`

***

### setChannelsByFrame()

```ts
setChannelsByFrame(frame): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:2270](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L2270)

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)

#### Returns

`void`

***

### setContourDataSource()

```ts
setContourDataSource(frame): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:3680](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L3680)

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)

#### Returns

`void`

***

### setContourDataSourceUnlocked()

```ts
setContourDataSourceUnlocked(frame): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:3709](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L3709)

Sets whether the Contour dialog follows the active image, and the image it shows when it does
not. Setting the image does not change the active image.

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)

#### Returns

`void`

***

### setCursorFrozen()

```ts
setCursorFrozen(isFrozen): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:2185](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L2185)

#### Parameters

##### isFrozen

`boolean`

#### Returns

`void`

***

### setDarkTheme()

```ts
setDarkTheme(): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:2146](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L2146)

#### Returns

`void`

***

### setHoveredFrame()

```ts
setHoveredFrame(frame): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:3673](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L3673)

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)

#### Returns

`void`

***

### setImageRatio()

```ts
setImageRatio(val): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:2209](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L2209)

#### Parameters

##### val

`number`

#### Returns

`void`

***

### setImageViewDimensions()

```ts
setImageViewDimensions(w, h): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:373](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L373)

#### Parameters

##### w

`number`

##### h

`number`

#### Returns

`void`

***

### setIsCanvasUpdated()

```ts
setIsCanvasUpdated(isUpdated): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:2224](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L2224)

#### Parameters

##### isUpdated

`boolean`

#### Returns

`void`

***

### setIsExportingImage()

```ts
setIsExportingImage(isExporting): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:2220](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L2220)

#### Parameters

##### isExporting

`boolean`

#### Returns

`void`

***

### setLightTheme()

```ts
setLightTheme(): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:2150](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L2150)

#### Returns

`void`

***

### setLoadingMultipleFiles()

```ts
setLoadingMultipleFiles(isLoadingMultipleFiles): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:392](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L392)

#### Parameters

##### isLoadingMultipleFiles

`boolean`

#### Returns

`void`

***

### setMatchingEnabled()

```ts
setMatchingEnabled(isSpatial, isSpectral): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:4186](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L4186)

#### Parameters

##### isSpatial

`boolean`

##### isSpectral

`boolean`

#### Returns

`void`

***

### setRasterScalingMatchingEnabled()

```ts
setRasterScalingMatchingEnabled(frame, isEnabled): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:4154](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L4154)

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)

##### isEnabled

`boolean`

#### Returns

`void`

***

### setRasterScalingReference()

```ts
setRasterScalingReference(frame): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:4103](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L4103)

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)

#### Returns

`void`

***

### setShowNewRelease()

```ts
setShowNewRelease(shouldShow): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:399](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L399)

#### Parameters

##### shouldShow

`boolean`

#### Returns

`void`

***

### setSpatialMatchingEnabled()

```ts
setSpatialMatchingEnabled(frame, isEnabled): Generator<Promise<boolean>, void, unknown>;
```

Defined in: [src/stores/AppStore/AppStore.ts:3950](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L3950)

Sets the spatial matching for a frame.

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)

The frame for which to set spatial matching.

##### isEnabled

`boolean`

Whether to enable or disable spatial matching.

#### Returns

`Generator`\<`Promise`\<`boolean`>, `void`, `unknown`>

***

### setSpatialReference()

```ts
setSpatialReference(frame, shouldShowColorBlendingAlert?): Generator<Promise<boolean>, void, unknown>;
```

Defined in: [src/stores/AppStore/AppStore.ts:3897](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L3897)

Sets the spatial reference frame.

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)

The frame to set as the spatial reference.

##### shouldShowColorBlendingAlert?

`boolean` = `true`

Whether to show an alert when layers will be removed from color blended images.

#### Returns

`Generator`\<`Promise`\<`boolean`>, `void`, `unknown`>

***

### setSpectralMatchingEnabled()

```ts
setSpectralMatchingEnabled(frame, isEnabled): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:4060](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L4060)

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)

##### isEnabled

`boolean`

#### Returns

`void`

***

### setSpectralMatchingType()

```ts
setSpectralMatchingType(spectralMatchingType): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:4094](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L4094)

#### Parameters

##### spectralMatchingType

[`SpectralType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/SpectralType.md)

#### Returns

`void`

***

### setSpectralReference()

```ts
setSpectralReference(frame): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:4026](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L4026)

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)

#### Returns

`void`

***

### setTheme()

```ts
setTheme(theme): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:2158](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L2158)

#### Parameters

##### theme

`string`

#### Returns

`void`

***

### setTimeSeriesMember()

```ts
setTimeSeriesMember(frame, isMember): boolean;
```

Defined in: [src/stores/AppStore/AppStore.ts:1526](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L1526)

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)

##### isMember

`boolean`

#### Returns

`boolean`

***

### setTimeSeriesMembers()

```ts
setTimeSeriesMembers(frames, isMember): number;
```

Defined in: [src/stores/AppStore/AppStore.ts:1532](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L1532)

#### Parameters

##### frames

readonly [`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)\[]

##### isMember

`boolean`

#### Returns

`number`

***

### setToolbarExpanded()

```ts
setToolbarExpanded(isExpanded): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:2197](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L2197)

#### Parameters

##### isExpanded

`boolean`

#### Returns

`void`

***

### setUsername()

```ts
setUsername(username): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:386](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L386)

#### Parameters

##### username

`string`

#### Returns

`void`

***

### setWorkspaceLoadingStep()

```ts
setWorkspaceLoadingStep(step): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:3403](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L3403)

Set the step that a workspace load is waiting for. Pass undefined when the load no longer waits for anything.

#### Parameters

##### step

\| [`WorkspaceLoadingStep`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/WorkspaceLoadingStep.md)
\| `undefined`

#### Returns

`void`

***

### setWorkspaceRecovery()

```ts
setWorkspaceRecovery(recovery): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:3276](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L3276)

#### Parameters

##### recovery

[`WorkspaceRecoveryStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/WorkspaceRecoveryStore.md) | `undefined`

#### Returns

`void`

***

### setWorkspaceRestoreProgress()

```ts
setWorkspaceRestoreProgress(progress): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:3366](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L3366)

Set the stage that a workspace restore is in.

#### Parameters

##### progress

\| [`WorkspaceRestoreProgress`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/WorkspaceRestoreProgress.md)
\| `undefined`

#### Returns

`void`

***

### showSplashScreen()

```ts
showSplashScreen(): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:362](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L362)

#### Returns

`void`

***

### sortImagesByTime()

```ts
sortImagesByTime(): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:1522](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L1522)

Sorts the image list by ascending observation time; images without a valid time keep their relative order at the end.

#### Returns

`void`

***

### startFileLoading()

```ts
startFileLoading(): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:567](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L567)

#### Returns

`void`

***

### startFileSaving()

```ts
startFileSaving(): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:575](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L575)

#### Returns

`void`

***

### statsRequirementsOf()

```ts
statsRequirementsOf(fileId, regionId): any;
```

Defined in: [src/stores/AppStore/AppStore.ts:4323](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L4323)

Returns the statistics that the widgets ask for of a region, as last sent to the backend.

#### Parameters

##### fileId

`number`

##### regionId

`number`

#### Returns

`any`

***

### toggleActiveLayer()

```ts
toggleActiveLayer(): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:2205](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L2205)

#### Returns

`void`

***

### toggleAllEligibleTimeSeriesMembers()

```ts
toggleAllEligibleTimeSeriesMembers(anchor): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:1544](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L1544)

#### Parameters

##### anchor

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)

#### Returns

`void`

***

### toggleCursorFrozen()

```ts
toggleCursorFrozen(): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:2181](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L2181)

#### Returns

`void`

***

### toggleCursorMirror()

```ts
toggleCursorMirror(): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:2189](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L2189)

#### Returns

`void`

***

### toggleFrameContourLock()

```ts
toggleFrameContourLock(): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:3716](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L3716)

#### Returns

`void`

***

### toggleMomentToMatch()

```ts
toggleMomentToMatch(): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:4193](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L4193)

#### Returns

`void`

***

### toggleRasterScalingMatching()

```ts
toggleRasterScalingMatching(frame): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:4166](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L4166)

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)

#### Returns

`void`

***

### toggleSpatialMatching()

```ts
toggleSpatialMatching(frame): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:3993](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L3993)

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)

#### Returns

`void`

***

### toggleSpectralMatching()

```ts
toggleSpectralMatching(frame): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:4074](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L4074)

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)

#### Returns

`void`

***

### toggleTimeSeriesMember()

```ts
toggleTimeSeriesMember(frame): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:1538](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L1538)

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)

#### Returns

`void`

***

### toggleToolbarExpanded()

```ts
toggleToolbarExpanded(): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:2193](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L2193)

#### Returns

`void`

***

### updateActiveImage()

```ts
updateActiveImage(image): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:3542](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L3542)

Sets the active image. Ignores when animating.

#### Parameters

##### image

[`ImageItem`](https://cartavis.org/carta-frontend/next/api/models/index.md#imageitem)

The image to set as the active image.

#### Returns

`void`

***

### updateActiveImageByFrame()

```ts
updateActiveImageByFrame(frame): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:3559](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L3559)

Sets the active image with a loaded image or a PV preview. Ignores when animating.

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)

The loaded image or the PV preview.

#### Returns

`void`

***

### updateActiveLayer()

```ts
updateActiveLayer(layer): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:2201](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L2201)

#### Parameters

##### layer

[`ImageViewLayer`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/ImageViewLayer.md)

#### Returns

`void`

***

### updateChannels()

```ts
updateChannels(updates): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:2240](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L2240)

#### Parameters

##### updates

`ChannelUpdate`\[]

#### Returns

`void`

***

### updateHistogram()

```ts
updateHistogram(
   fileId, 
   stokes, 
   channel
): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:2823](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L2823)

#### Parameters

##### fileId

`number`

##### stokes

`number`

##### channel

`number`

#### Returns

`void`

***

### updateLayerPixelRatio()

```ts
updateLayerPixelRatio(layerRef): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:4229](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L4229)

#### Parameters

##### layerRef

`any`

#### Returns

`void`

***

### updateTaskProgress()

```ts
updateTaskProgress(progress): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:549](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L549)

#### Parameters

##### progress

`number`

#### Returns

`void`

***

### waitForImageData()

```ts
waitForImageData(): Promise<void>;
```

Defined in: [src/stores/AppStore/AppStore.ts:4270](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L4270)

#### Returns

`Promise`\<`void`>

***

### writeBackRepointedLocations()

```ts
writeBackRepointedLocations(): Generator<Promise<WorkspaceSourceWriteResult>, boolean, WorkspaceSourceWriteResult>;
```

Defined in: [src/stores/AppStore/AppStore.ts:3291](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L3291)

Write the files that the user chose during the last restore to the stored workspace. Change
only the sources of those images and catalogs, and keep everything else that is stored. A
restore never does this by itself.

#### Returns

`Generator`\<`Promise`\<[`WorkspaceSourceWriteResult`](https://cartavis.org/carta-frontend/next/api/stores/index.md#workspacesourcewriteresult)>, `boolean`, [`WorkspaceSourceWriteResult`](https://cartavis.org/carta-frontend/next/api/stores/index.md#workspacesourcewriteresult)>

***

### writeWorkspaceSourceChanges()

```ts
writeWorkspaceSourceChanges(storedName, changes): Promise<WorkspaceSourceWriteResult>;
```

Defined in: [src/stores/AppStore/AppStore.ts:3323](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L3323)

Write new locations and mirrors to a stored workspace. Change only those sources and mirrors,
and keep everything else that is stored. A workspace written by an earlier version is not
changed, because writing it back would change more than the sources.

#### Parameters

##### storedName

`string`

##### changes

[`WorkspaceSourceChanges`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/WorkspaceSourceChanges.md)

#### Returns

`Promise`\<[`WorkspaceSourceWriteResult`](https://cartavis.org/carta-frontend/next/api/stores/index.md#workspacesourcewriteresult)>

the result, and the stored workspace after the write, upgraded to the form that a
restore reads.

***

### startingWorkspace()

```ts
static startingWorkspace(): 
  | {
  checkWindowSize?: boolean;
  isKey: boolean;
  name: string;
}
  | undefined;
```

Defined in: [src/stores/AppStore/AppStore.ts:442](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L442)

The workspace this session was opened with, if any. `checkWindowSize` is true when the address
asks the restore to check the size of the browser window.

#### Returns

\| \{
`checkWindowSize?`: `boolean`;
`isKey`: `boolean`;
`name`: `string`;
}
\| `undefined`
