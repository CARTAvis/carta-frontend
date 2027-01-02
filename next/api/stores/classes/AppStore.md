> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: AppStore

Defined in: [src/stores/AppStore/AppStore.ts:281](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L281)

## Properties

### activeImage

```ts
activeImage: ImageItem | null = null;
```

Defined in: [src/stores/AppStore/AppStore.ts:328](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L328)

The active image, which can be a loaded image, a color blended image, or a PV preivew.

***

### activeLayer

```ts
activeLayer: ImageViewLayer = ImageViewLayer.RegionMoving;
```

Defined in: [src/stores/AppStore/AppStore.ts:349](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L349)

***

### activeWorkspace

```ts
activeWorkspace: Workspace | undefined = undefined;
```

Defined in: [src/stores/AppStore/AppStore.ts:333](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L333)

***

### alertStore

```ts
readonly alertStore: AlertStore;
```

Defined in: [src/stores/AppStore/AppStore.ts:296](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L296)

***

### animatorStore

```ts
readonly animatorStore: AnimatorStore;
```

Defined in: [src/stores/AppStore/AppStore.ts:297](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L297)

***

### apiService

```ts
readonly apiService: ApiService;
```

Defined in: [src/stores/AppStore/AppStore.ts:292](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L292)

***

### backendService

```ts
readonly backendService: BackendService;
```

Defined in: [src/stores/AppStore/AppStore.ts:289](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L289)

***

### catalogStore

```ts
readonly catalogStore: CatalogStore;
```

Defined in: [src/stores/AppStore/AppStore.ts:298](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L298)

***

### channelMapStore

```ts
readonly channelMapStore: ChannelMapStore;
```

Defined in: [src/stores/AppStore/AppStore.ts:310](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L310)

***

### contourDataSource

```ts
contourDataSource: FrameStore | null = null;
```

Defined in: [src/stores/AppStore/AppStore.ts:330](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L330)

***

### customUIStore

```ts
readonly customUIStore: CustomUIStore;
```

Defined in: [src/stores/AppStore/AppStore.ts:311](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L311)

***

### devicePixelRatio

```ts
devicePixelRatio: number;
```

Defined in: [src/stores/AppStore/AppStore.ts:358](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L358)

The device pixel ratio of the screen. Unlike `pixelRatio`, it does not include the `imageRatio` of an image export.

***

### dialogStore

```ts
readonly dialogStore: DialogStore;
```

Defined in: [src/stores/AppStore/AppStore.ts:299](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L299)

***

### dynamicLayoutStore

```ts
readonly dynamicLayoutStore: DynamicLayoutStore;
```

Defined in: [src/stores/AppStore/AppStore.ts:303](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L303)

***

### fileBrowserStore

```ts
readonly fileBrowserStore: FileBrowserStore;
```

Defined in: [src/stores/AppStore/AppStore.ts:300](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L300)

***

### fullViewHeight

```ts
fullViewHeight: number = 1;
```

Defined in: [src/stores/AppStore/AppStore.ts:387](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L387)

***

### fullViewWidth

```ts
fullViewWidth: number = 1;
```

Defined in: [src/stores/AppStore/AppStore.ts:386](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L386)

***

### helpStore

```ts
readonly helpStore: HelpStore;
```

Defined in: [src/stores/AppStore/AppStore.ts:301](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L301)

***

### hipsQueryStore

```ts
readonly hipsQueryStore: HipsQueryStore = HipsQueryStore.Instance;
```

Defined in: [src/stores/AppStore/AppStore.ts:316](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L316)

Management of HiPS data queries.

***

### hooks

```ts
readonly hooks: HookStore;
```

Defined in: [src/stores/AppStore/AppStore.ts:312](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L312)

***

### hoveredFrame

```ts
hoveredFrame: FrameStore | null = null;
```

Defined in: [src/stores/AppStore/AppStore.ts:329](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L329)

***

### imageFittingStore

```ts
readonly imageFittingStore: ImageFittingStore;
```

Defined in: [src/stores/AppStore/AppStore.ts:309](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L309)

***

### imageGenerationJobs

```ts
readonly imageGenerationJobs: ImageGenerationJobStore;
```

Defined in: [src/stores/AppStore/AppStore.ts:320](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L320)

The jobs that make moment images and PV images for scripts.

***

### imageRatio

```ts
imageRatio: number = 1;
```

Defined in: [src/stores/AppStore/AppStore.ts:353](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L353)

***

### imageViewConfigStore

```ts
readonly imageViewConfigStore: ImageViewConfigStore = ImageViewConfigStore.Instance;
```

Defined in: [src/stores/AppStore/AppStore.ts:318](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L318)

Configuration of the images in the image view widget.

***

### isAstReady

```ts
isAstReady: boolean = false;
```

Defined in: [src/stores/AppStore/AppStore.ts:323](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L323)

***

### isCartaComputeReady

```ts
isCartaComputeReady: boolean = false;
```

Defined in: [src/stores/AppStore/AppStore.ts:324](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L324)

***

### isCursorFrozen

```ts
isCursorFrozen: boolean = false;
```

Defined in: [src/stores/AppStore/AppStore.ts:350](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L350)

***

### isCursorMirrored

```ts
isCursorMirrored: boolean = false;
```

Defined in: [src/stores/AppStore/AppStore.ts:351](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L351)

***

### isExportingImage

```ts
isExportingImage: boolean = false;
```

Defined in: [src/stores/AppStore/AppStore.ts:354](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L354)

***

### isFileLoading

```ts
isFileLoading: boolean = false;
```

Defined in: [src/stores/AppStore/AppStore.ts:582](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L582)

***

### isFileSaving

```ts
isFileSaving: boolean = false;
```

Defined in: [src/stores/AppStore/AppStore.ts:588](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L588)

***

### isLoadingMultipleFiles

```ts
isLoadingMultipleFiles: boolean = false;
```

Defined in: [src/stores/AppStore/AppStore.ts:407](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L407)

***

### isLoadingWorkspace

```ts
isLoadingWorkspace: boolean = false;
```

Defined in: [src/stores/AppStore/AppStore.ts:590](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L590)

***

### isResumingSession

```ts
isResumingSession: boolean = false;
```

Defined in: [src/stores/AppStore/AppStore.ts:589](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L589)

***

### isSplashScreenVisible

```ts
isSplashScreenVisible: boolean = true;
```

Defined in: [src/stores/AppStore/AppStore.ts:377](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L377)

***

### isToolbarExpanded

```ts
isToolbarExpanded: boolean = true;
```

Defined in: [src/stores/AppStore/AppStore.ts:352](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L352)

***

### layoutStore

```ts
readonly layoutStore: LayoutStore;
```

Defined in: [src/stores/AppStore/AppStore.ts:302](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L302)

***

### loadingWorkspaceName

```ts
loadingWorkspaceName: string = "";
```

Defined in: [src/stores/AppStore/AppStore.ts:594](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L594)

The name of the workspace that is loading, as the user knows it.

***

### logStore

```ts
readonly logStore: LogStore;
```

Defined in: [src/stores/AppStore/AppStore.ts:305](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L305)

***

### newRelease

```ts
newRelease: string = "";
```

Defined in: [src/stores/AppStore/AppStore.ts:414](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L414)

***

### overlaySettings

```ts
readonly overlaySettings: OverlaySettings;
```

Defined in: [src/stores/AppStore/AppStore.ts:306](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L306)

***

### preferenceStore

```ts
readonly preferenceStore: PreferenceStore;
```

Defined in: [src/stores/AppStore/AppStore.ts:307](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L307)

***

### previewFrames

```ts
previewFrames: ObservableMap<number, FrameStore>;
```

Defined in: [src/stores/AppStore/AppStore.ts:326](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L326)

***

### rasterScalingReference

```ts
rasterScalingReference: FrameStore | null = null;
```

Defined in: [src/stores/AppStore/AppStore.ts:346](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L346)

***

### regionClipboard

```ts
regionClipboard: 
  | RegionClipboardData
  | null = null;
```

Defined in: [src/stores/AppStore/AppStore.ts:341](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L341)

***

### regionDataRequests

```ts
readonly regionDataRequests: RegionDataRequests;
```

Defined in: [src/stores/AppStore/AppStore.ts:4621](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L4621)

Requests for statistics and spectral profiles that do not need a widget.

***

### regionHistograms

```ts
regionHistograms: Map<number, ObservableMap<number, ObservableMap<number, ObservableMap<string, $Properties>>>>;
```

Defined in: [src/stores/AppStore/AppStore.ts:340](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L340)

The histograms by file ID, region ID, Stokes and the key of their configuration. Widgets can ask for several configurations of one region.

***

### regionStats

```ts
regionStats: Map<number, ObservableMap<number, ObservableMap<number, RegionStatsData>>>;
```

Defined in: [src/stores/AppStore/AppStore.ts:338](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L338)

***

### scriptingService

```ts
readonly scriptingService: ScriptingService;
```

Defined in: [src/stores/AppStore/AppStore.ts:291](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L291)

***

### shouldMatchMoment

```ts
shouldMatchMoment: boolean = true;
```

Defined in: [src/stores/AppStore/AppStore.ts:674](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L674)

***

### shouldShowNewRelease

```ts
shouldShowNewRelease: boolean = false;
```

Defined in: [src/stores/AppStore/AppStore.ts:413](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L413)

***

### shouldSyncContourToFrame

```ts
shouldSyncContourToFrame: boolean = true;
```

Defined in: [src/stores/AppStore/AppStore.ts:331](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L331)

***

### shouldSyncFrameToContour

```ts
shouldSyncFrameToContour: boolean = true;
```

Defined in: [src/stores/AppStore/AppStore.ts:332](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L332)

***

### snippetStore

```ts
readonly snippetStore: SnippetStore;
```

Defined in: [src/stores/AppStore/AppStore.ts:304](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L304)

***

### spatialProfiles

```ts
spatialProfiles: Map<string, SpatialProfileStore>;
```

Defined in: [src/stores/AppStore/AppStore.ts:336](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L336)

***

### spatialReference

```ts
spatialReference: FrameStore | null = null;
```

Defined in: [src/stores/AppStore/AppStore.ts:344](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L344)

***

### spectralMatchingType

```ts
spectralMatchingType: SpectralType = SpectralType.VRAD;
```

Defined in: [src/stores/AppStore/AppStore.ts:671](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L671)

***

### spectralProfiles

```ts
spectralProfiles: Map<number, ObservableMap<number, SpectralProfileStore>>;
```

Defined in: [src/stores/AppStore/AppStore.ts:337](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L337)

***

### spectralReference

```ts
spectralReference: FrameStore | null = null;
```

Defined in: [src/stores/AppStore/AppStore.ts:345](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L345)

***

### systemTheme

```ts
systemTheme: string = "";
```

Defined in: [src/stores/AppStore/AppStore.ts:659](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L659)

***

### taskCurrentTime

```ts
taskCurrentTime: number = 0;
```

Defined in: [src/stores/AppStore/AppStore.ts:581](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L581)

***

### taskProgress

```ts
taskProgress: number = 0;
```

Defined in: [src/stores/AppStore/AppStore.ts:579](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L579)

***

### taskStartTime

```ts
taskStartTime: number = 0;
```

Defined in: [src/stores/AppStore/AppStore.ts:580](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L580)

***

### telemetryService

```ts
readonly telemetryService: TelemetryService;
```

Defined in: [src/stores/AppStore/AppStore.ts:293](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L293)

***

### tileService

```ts
readonly tileService: TileService;
```

Defined in: [src/stores/AppStore/AppStore.ts:290](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L290)

***

### timeSeriesStore

```ts
readonly timeSeriesStore: TimeSeriesStore;
```

Defined in: [src/stores/AppStore/AppStore.ts:314](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L314)

Management of the virtual time-series axis.

***

### username

```ts
username: string = "";
```

Defined in: [src/stores/AppStore/AppStore.ts:401](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L401)

***

### widgetsStore

```ts
readonly widgetsStore: WidgetsStore;
```

Defined in: [src/stores/AppStore/AppStore.ts:308](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L308)

***

### workspaceLoadingStep

```ts
workspaceLoadingStep: 
  | WorkspaceLoadingStep
  | undefined = undefined;
```

Defined in: [src/stores/AppStore/AppStore.ts:592](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L592)

The step that a workspace load is waiting for, with its progress and its Skip. It is undefined when the load waits for nothing.

***

### workspaceRecovery

```ts
workspaceRecovery: WorkspaceRecoveryStore | undefined = undefined;
```

Defined in: [src/stores/AppStore/AppStore.ts:599](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L599)

The items of a restore stage that failed, while the restore waits for the user to choose what to do with them.

***

### workspaceRestoreProgress

```ts
workspaceRestoreProgress: 
  | WorkspaceRestoreProgress
  | undefined = undefined;
```

Defined in: [src/stores/AppStore/AppStore.ts:595](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L595)

***

### workspaceRestoreReport

```ts
workspaceRestoreReport: 
  | WorkspaceRestoreReport
  | undefined = undefined;
```

Defined in: [src/stores/AppStore/AppStore.ts:597](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L597)

The report of the last restore, while the report dialog is open.

***

### workspaceWriteBack

```ts
workspaceWriteBack: WorkspaceWriteBackState = "none";
```

Defined in: [src/stores/AppStore/AppStore.ts:601](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L601)

The state of writing the new locations of the last report to the stored workspace.

***

### workspaceWriteBackSkipped

```ts
workspaceWriteBackSkipped: 
  | WorkspaceSourceChanges
  | undefined = undefined;
```

Defined in: [src/stores/AppStore/AppStore.ts:603](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L603)

The new locations that the last write-back of the report skipped. Set when `workspaceWriteBack` is "partial".

***

### zIndexManager

```ts
zIndexManager: FloatingObjzIndexManager;
```

Defined in: [src/stores/AppStore/AppStore.ts:361](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L361)

## Accessors

### activeFrame

#### Get Signature

```ts
get activeFrame(): FrameStore | null;
```

Defined in: [src/stores/AppStore/AppStore.ts:3942](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L3942)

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

Defined in: [src/stores/AppStore/AppStore.ts:710](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L710)

##### Returns

`number` | `undefined`

***

### activeFrameIndex

#### Get Signature

```ts
get activeFrameIndex(): number;
```

Defined in: [src/stores/AppStore/AppStore.ts:714](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L714)

##### Returns

`number`

***

### activeImageIndex

#### Get Signature

```ts
get activeImageIndex(): number;
```

Defined in: [src/stores/AppStore/AppStore.ts:3933](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L3933)

The index of the active image in the image list.

##### Returns

`number`

***

### catalogNum

#### Get Signature

```ts
get catalogNum(): number;
```

Defined in: [src/stores/AppStore/AppStore.ts:735](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L735)

##### Returns

`number`

***

### contourFrames

#### Get Signature

```ts
get contourFrames(): Map<FrameStore, FrameStore[]>;
```

Defined in: [src/stores/AppStore/AppStore.ts:817](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L817)

##### Returns

`Map`\<[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md), [`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)\[]>

***

### estimatedTaskRemainingTime

#### Get Signature

```ts
get estimatedTaskRemainingTime(): number | undefined;
```

Defined in: [src/stores/AppStore/AppStore.ts:615](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L615)

##### Returns

`number` | `undefined`

***

### focusedRegion

#### Get Signature

```ts
get focusedRegion(): RegionStore | null;
```

Defined in: [src/stores/AppStore/AppStore.ts:4034](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L4034)

##### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md) | `null`

***

### frameChannels

#### Get Signature

```ts
get frameChannels(): number[];
```

Defined in: [src/stores/AppStore/AppStore.ts:760](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L760)

##### Returns

`number`\[]

***

### frameMap

#### Get Signature

```ts
get frameMap(): Map<number, FrameStore>;
```

Defined in: [src/stores/AppStore/AppStore.ts:725](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L725)

##### Returns

`Map`\<`number`, [`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)>

***

### frameNames

#### Get Signature

```ts
get frameNames(): OptionProps[];
```

Defined in: [src/stores/AppStore/AppStore.ts:739](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L739)

##### Returns

`OptionProps`\[]

***

### frameNum

#### Get Signature

```ts
get frameNum(): number;
```

Defined in: [src/stores/AppStore/AppStore.ts:721](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L721)

##### Returns

`number`

***

### frameOptions

#### Get Signature

```ts
get frameOptions(): FrameOption[];
```

Defined in: [src/stores/AppStore/AppStore.ts:749](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L749)

##### Returns

`FrameOption`\[]

***

### frames

#### Get Signature

```ts
get frames(): FrameStore[];
```

Defined in: [src/stores/AppStore/AppStore.ts:677](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L677)

All the loaded images in the image list.

##### Returns

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)\[]

***

### frameStokes

#### Get Signature

```ts
get frameStokes(): number[];
```

Defined in: [src/stores/AppStore/AppStore.ts:764](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L764)

##### Returns

`number`\[]

***

### frontendVersion

#### Get Signature

```ts
get frontendVersion(): string;
```

Defined in: [src/stores/AppStore/AppStore.ts:624](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L624)

##### Returns

`string`

***

### isAppendFileDisabled

#### Get Signature

```ts
get isAppendFileDisabled(): boolean;
```

Defined in: [src/stores/AppStore/AppStore.ts:692](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L692)

##### Returns

`boolean`

***

### isDarkTheme

#### Get Signature

```ts
get isDarkTheme(): boolean;
```

Defined in: [src/stores/AppStore/AppStore.ts:662](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L662)

##### Returns

`boolean`

***

### isFrameLockedToContour

#### Get Signature

```ts
get isFrameLockedToContour(): boolean;
```

Defined in: [src/stores/AppStore/AppStore.ts:3993](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L3993)

##### Returns

`boolean`

***

### isOpenFileDisabled

#### Get Signature

```ts
get isOpenFileDisabled(): boolean;
```

Defined in: [src/stores/AppStore/AppStore.ts:688](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L688)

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

Defined in: [src/stores/AppStore/AppStore.ts:697](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L697)

Whether the backend refuses to write files on the server, such as images and region files.

##### Returns

`boolean`

***

### isWorkspaceStorageReadOnly

#### Get Signature

```ts
get isWorkspaceStorageReadOnly(): boolean;
```

Defined in: [src/stores/AppStore/AppStore.ts:705](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L705)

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

Defined in: [src/stores/AppStore/AppStore.ts:645](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L645)

##### Returns

`"ctrl + "` | `"cmd +"` | `"alt + "`

***

### pixelRatio

#### Get Signature

```ts
get pixelRatio(): number;
```

Defined in: [src/stores/AppStore/AppStore.ts:839](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L839)

This is devicePixelRatio \* imageRatio, which is used to make image rendering consistent across different devices.

##### Returns

`number`

***

### spatialAndSpectalMatchedFileIds

#### Get Signature

```ts
get spatialAndSpectalMatchedFileIds(): number[];
```

Defined in: [src/stores/AppStore/AppStore.ts:789](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L789)

##### Returns

`number`\[]

***

### ui

#### Get Signature

```ts
get ui(): object;
```

Defined in: [src/stores/AppStore/AppStore.ts:4815](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L4815)

Snippet-facing custom UI facade, exposed as `app.ui` / `carta.ui`.

##### Returns

`object`

###### clear

```ts
clear: () => void = store.clear;
```

###### Returns

`void`

###### close

```ts
close: (id) => void = store.close;
```

###### Parameters

###### id

`string`

###### Returns

`void`

###### getData

```ts
getData: (id) => any = store.getData;
```

###### Parameters

###### id

`string`

###### Returns

`any`

###### open

```ts
open: (id) => CustomUIHandle | undefined = store.open;
```

###### Parameters

###### id

`string`

###### Returns

[`CustomUIHandle`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CustomUIHandle.md) | `undefined`

###### plot

```ts
plot: (id, plot) => void;
```

###### Parameters

###### id

`string`

###### plot

`ChartConfiguration`

###### Returns

`void`

###### registerDialog

```ts
registerDialog: (id, def) => void = store.registerDialog;
```

###### Parameters

###### id

`string`

###### def

[`CustomUIDefinitionInput`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CustomUIDefinitionInput.md)

###### Returns

`void`

###### registerWidget

```ts
registerWidget: (id, def) => void = store.registerWidget;
```

###### Parameters

###### id

`string`

###### def

[`CustomUIDefinitionInput`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CustomUIDefinitionInput.md)

###### Returns

`void`

###### unregister

```ts
unregister: (id) => void = store.unregister;
```

###### Parameters

###### id

`string`

###### Returns

`void`

###### update

```ts
update: (id, formData) => void = store.update;
```

###### Parameters

###### id

`string`

###### formData

`any`

###### Returns

`void`

***

### vectorOverlayFrames

#### Get Signature

```ts
get vectorOverlayFrames(): Map<FrameStore, FrameStore[]>;
```

Defined in: [src/stores/AppStore/AppStore.ts:827](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L827)

##### Returns

`Map`\<[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md), [`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)\[]>

***

### workspaceSaveBlocker

#### Get Signature

```ts
get workspaceSaveBlocker(): string | undefined;
```

Defined in: [src/stores/AppStore/AppStore.ts:3698](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L3698)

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

Defined in: [src/stores/AppStore/AppStore.ts:284](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L284)

##### Returns

`AppStore`

## Methods

### addCatalog()

```ts
addCatalog(
   name, 
   columns, 
   options?
): Promise<number | undefined>;
```

Defined in: [src/stores/AppStore/AppStore.ts:1602](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L1602)

Opens a catalog from columns in memory, such as a list of sources that a snippet has found. Workspaces do not save it.

#### Parameters

##### name

`string`

the name of the catalog.

##### columns

[`CatalogTableColumn`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/CatalogTableColumn.md)\[]

the columns, which must all have the same length.

##### options?

`frame` is the image to show it on, by default the active one. With `x` and `y`, the names of the
columns with the positions, the sources are drawn on the image. `system` is the coordinate system of the
positions, by default image pixels with the centre of the first pixel at 0. World coordinates are in
degrees unless the columns have other units.

###### frame?

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)

###### system?

[`CatalogSystemType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/CatalogSystemType.md)

###### x?

`string`

###### y?

`string`

#### Returns

`Promise`\<`number` | `undefined`>

the file ID of the catalog, for `catalogStore`. It is undefined when the image was closed.

***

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

Defined in: [src/stores/AppStore/AppStore.ts:855](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L855)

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

Defined in: [src/stores/AppStore/AppStore.ts:952](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L952)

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

Defined in: [src/stores/AppStore/AppStore.ts:1739](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L1739)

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

Defined in: [src/stores/AppStore/AppStore.ts:1557](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L1557)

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

Defined in: [src/stores/AppStore/AppStore.ts:1160](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L1160)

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

Defined in: [src/stores/AppStore/AppStore.ts:1187](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L1187)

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

Defined in: [src/stores/AppStore/AppStore.ts:1881](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L1881)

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

Defined in: [src/stores/AppStore/AppStore.ts:3670](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L3670)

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

Defined in: [src/stores/AppStore/AppStore.ts:2002](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L2002)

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

Defined in: [src/stores/AppStore/AppStore.ts:2151](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L2151)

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

Defined in: [src/stores/AppStore/AppStore.ts:4439](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L4439)

#### Returns

`void`

***

### clearSpatialReference()

```ts
clearSpatialReference(shouldMoveRegions?): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:4230](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L4230)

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

Defined in: [src/stores/AppStore/AppStore.ts:4345](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L4345)

#### Returns

`void`

***

### closeCurrentFile()

```ts
closeCurrentFile(shouldConfirmClose?): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:1284](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L1284)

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

Defined in: [src/stores/AppStore/AppStore.ts:1255](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L1255)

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

Defined in: [src/stores/AppStore/AppStore.ts:1242](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L1242)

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

Defined in: [src/stores/AppStore/AppStore.ts:1307](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L1307)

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

Defined in: [src/stores/AppStore/AppStore.ts:1294](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L1294)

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

Defined in: [src/stores/AppStore/AppStore.ts:3820](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L3820)

#### Returns

`void`

***

### closeWorkspaceRestoreReport()

```ts
closeWorkspaceRestoreReport(): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:3648](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L3648)

#### Returns

`void`

***

### copySelectedRegion()

```ts
copySelectedRegion(): boolean;
```

Defined in: [src/stores/AppStore/AppStore.ts:4038](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L4038)

#### Returns

`boolean`

***

### decreaseImageRatio()

```ts
decreaseImageRatio(): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:4535](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L4535)

#### Returns

`void`

***

### delay()

```ts
delay(time): Promise<unknown>;
```

Defined in: [src/stores/AppStore/AppStore.ts:4552](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L4552)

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

Defined in: [src/stores/AppStore/AppStore.ts:1840](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L1840)

Deletes all annotations.

#### Returns

`void`

***

### deleteAllRegions()

```ts
deleteAllRegions(): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:1826](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L1826)

Deletes all regions including annotations.

#### Returns

`void`

***

### deleteAllRegularRegions()

```ts
deleteAllRegularRegions(): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:1847](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L1847)

Deletes all regular regions.

#### Returns

`void`

***

### deleteRegion()

```ts
deleteRegion(region): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:4154](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L4154)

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

Defined in: [src/stores/AppStore/AppStore.ts:4123](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L4123)

#### Returns

`boolean`

***

### deleteWorkspaces()

```ts
deleteWorkspaces(names): Promise<void>;
```

Defined in: [src/stores/AppStore/AppStore.ts:3790](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L3790)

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

Defined in: [src/stores/AppStore/AppStore.ts:632](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L632)

#### Returns

`void`

***

### endFileSaving()

```ts
endFileSaving(): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:640](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L640)

#### Returns

`void`

***

### exportImage()

```ts
exportImage(imageRatio): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:4489](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L4489)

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

Defined in: [src/stores/AppStore/AppStore.ts:1776](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L1776)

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

Defined in: [src/stores/AppStore/AppStore.ts:4607](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L4607)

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

Defined in: [src/stores/AppStore/AppStore.ts:368](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L368)

#### Returns

`HTMLElement` | `null`

***

### getFileList()

```ts
getFileList(directory): Promise<$Properties>;
```

Defined in: [src/stores/AppStore/AppStore.ts:4614](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L4614)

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

Defined in: [src/stores/AppStore/AppStore.ts:4019](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L4019)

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

Defined in: [src/stores/AppStore/AppStore.ts:4030](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L4030)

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

Defined in: [src/stores/AppStore/AppStore.ts:4026](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L4026)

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

Defined in: [src/stores/AppStore/AppStore.ts:4542](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L4542)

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

Defined in: [src/stores/AppStore/AppStore.ts:3162](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L3162)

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

Defined in: [src/stores/AppStore/AppStore.ts:3155](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L3155)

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

Defined in: [src/stores/AppStore/AppStore.ts:3227](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L3227)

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

Defined in: [src/stores/AppStore/AppStore.ts:3177](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L3177)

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

Defined in: [src/stores/AppStore/AppStore.ts:3210](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L3210)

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

Defined in: [src/stores/AppStore/AppStore.ts:3166](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L3166)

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

Defined in: [src/stores/AppStore/AppStore.ts:3186](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L3186)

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

Defined in: [src/stores/AppStore/AppStore.ts:3199](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L3199)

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

Defined in: [src/stores/AppStore/AppStore.ts:3015](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L3015)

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

Defined in: [src/stores/AppStore/AppStore.ts:3134](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L3134)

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

Defined in: [src/stores/AppStore/AppStore.ts:3256](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L3256)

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

Defined in: [src/stores/AppStore/AppStore.ts:2961](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L2961)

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

Defined in: [src/stores/AppStore/AppStore.ts:2987](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L2987)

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

Defined in: [src/stores/AppStore/AppStore.ts:574](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L574)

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

Defined in: [src/stores/AppStore/AppStore.ts:3069](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L3069)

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

Defined in: [src/stores/AppStore/AppStore.ts:3218](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L3218)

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

Defined in: [src/stores/AppStore/AppStore.ts:381](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L381)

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

Defined in: [src/stores/AppStore/AppStore.ts:1696](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L1696)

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

Defined in: [src/stores/AppStore/AppStore.ts:3961](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L3961)

Checks if the given image is the active image.

#### Parameters

##### image

[`ImageItem`](https://cartavis.org/carta-frontend/next/api/models/index.md#imageitem) | `null`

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

Defined in: [src/stores/AppStore/AppStore.ts:1131](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L1131)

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

Defined in: [src/stores/AppStore/AppStore.ts:470](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L470)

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

Defined in: [src/stores/AppStore/AppStore.ts:1021](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L1021)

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

Defined in: [src/stores/AppStore/AppStore.ts:1085](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L1085)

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

Defined in: [src/stores/AppStore/AppStore.ts:3471](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L3471)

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

Defined in: [src/stores/AppStore/AppStore.ts:4466](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L4466)

#### Returns

`void`

***

### matchAllSpatial()

```ts
matchAllSpatial(): Generator<
  | Promise<boolean>
| Generator<Promise<boolean>, void, unknown>, void, unknown>;
```

Defined in: [src/stores/AppStore/AppStore.ts:4293](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L4293)

#### Returns

`Generator`\<
\| `Promise`\<`boolean`>
\| `Generator`\<`Promise`\<`boolean`>, `void`, `unknown`>, `void`, `unknown`>

***

### matchAllSpectral()

```ts
matchAllSpectral(): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:4374](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L4374)

#### Returns

`void`

***

### nextImage()

```ts
nextImage(): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:1546](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L1546)

Shifts the active image to the next image. If the active image is a PV preview, the shift doesn't occur.

#### Returns

`void`

***

### onReconnectAlertClosed()

```ts
onReconnectAlertClosed(): Promise<void>;
```

Defined in: [src/stores/AppStore/AppStore.ts:3262](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L3262)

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

Defined in: [src/stores/AppStore/AppStore.ts:1166](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L1166)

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

Defined in: [src/stores/AppStore/AppStore.ts:1208](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L1208)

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

Defined in: [src/stores/AppStore/AppStore.ts:4074](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L4074)

#### Returns

`boolean`

***

### prevImage()

```ts
prevImage(): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:1551](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L1551)

Shifts the active image to the previous image. If the active image is a PV preview, the shift doesn't occur.

#### Returns

`void`

***

### recalculateRequirements()

```ts
recalculateRequirements(): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:4643](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L4643)

#### Returns

`void`

***

### removeAllFrames()

```ts
removeAllFrames(): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:1459](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L1459)

Closes all the images in the image view widget.

#### Returns

`void`

***

### removePreviewFrame()

```ts
removePreviewFrame(previewId): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:1519](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L1519)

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

Defined in: [src/stores/AppStore/AppStore.ts:1641](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L1641)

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

Defined in: [src/stores/AppStore/AppStore.ts:1872](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L1872)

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

Defined in: [src/stores/AppStore/AppStore.ts:2173](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L2173)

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

Defined in: [src/stores/AppStore/AppStore.ts:1899](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L1899)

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

Defined in: [src/stores/AppStore/AppStore.ts:2110](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L2110)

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

Defined in: [src/stores/AppStore/AppStore.ts:2024](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L2024)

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

Defined in: [src/stores/AppStore/AppStore.ts:4804](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L4804)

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

Defined in: [src/stores/AppStore/AppStore.ts:4529](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L4529)

#### Returns

`void`

***

### resetRegionSpectralProfileProgress()

```ts
resetRegionSpectralProfileProgress(regionId): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:4808](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L4808)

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

Defined in: [src/stores/AppStore/AppStore.ts:605](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L605)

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

Defined in: [src/stores/AppStore/AppStore.ts:1215](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L1215)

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

Defined in: [src/stores/AppStore/AppStore.ts:3754](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L3754)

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

Defined in: [src/stores/AppStore/AppStore.ts:3924](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L3924)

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

Defined in: [src/stores/AppStore/AppStore.ts:3880](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L3880)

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

Defined in: [src/stores/AppStore/AppStore.ts:3909](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L3909)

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

Defined in: [src/stores/AppStore/AppStore.ts:4422](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L4422)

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

Defined in: [src/stores/AppStore/AppStore.ts:372](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L372)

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

Defined in: [src/stores/AppStore/AppStore.ts:2302](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L2302)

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

Defined in: [src/stores/AppStore/AppStore.ts:2314](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L2314)

#### Returns

`void`

***

### setCanvasUpdated()

```ts
setCanvasUpdated(): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:4578](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L4578)

#### Returns

`void`

***

### setChannelsByFrame()

```ts
setChannelsByFrame(frame): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:2439](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L2439)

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

Defined in: [src/stores/AppStore/AppStore.ts:3972](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L3972)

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

Defined in: [src/stores/AppStore/AppStore.ts:4001](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L4001)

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

Defined in: [src/stores/AppStore/AppStore.ts:2345](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L2345)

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

Defined in: [src/stores/AppStore/AppStore.ts:2306](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L2306)

#### Returns

`void`

***

### setHoveredFrame()

```ts
setHoveredFrame(frame): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:3965](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L3965)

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

Defined in: [src/stores/AppStore/AppStore.ts:2372](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L2372)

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

Defined in: [src/stores/AppStore/AppStore.ts:389](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L389)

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

Defined in: [src/stores/AppStore/AppStore.ts:2387](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L2387)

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

Defined in: [src/stores/AppStore/AppStore.ts:2383](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L2383)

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

Defined in: [src/stores/AppStore/AppStore.ts:2310](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L2310)

#### Returns

`void`

***

### setLoadingMultipleFiles()

```ts
setLoadingMultipleFiles(isLoadingMultipleFiles): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:408](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L408)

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

Defined in: [src/stores/AppStore/AppStore.ts:4478](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L4478)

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

Defined in: [src/stores/AppStore/AppStore.ts:4446](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L4446)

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

Defined in: [src/stores/AppStore/AppStore.ts:4395](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L4395)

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

Defined in: [src/stores/AppStore/AppStore.ts:415](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L415)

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

Defined in: [src/stores/AppStore/AppStore.ts:4242](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L4242)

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

Defined in: [src/stores/AppStore/AppStore.ts:4189](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L4189)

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

Defined in: [src/stores/AppStore/AppStore.ts:4352](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L4352)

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

Defined in: [src/stores/AppStore/AppStore.ts:4386](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L4386)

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

Defined in: [src/stores/AppStore/AppStore.ts:4318](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L4318)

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

Defined in: [src/stores/AppStore/AppStore.ts:2318](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L2318)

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

Defined in: [src/stores/AppStore/AppStore.ts:1650](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L1650)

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

Defined in: [src/stores/AppStore/AppStore.ts:1656](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L1656)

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

Defined in: [src/stores/AppStore/AppStore.ts:2360](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L2360)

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

Defined in: [src/stores/AppStore/AppStore.ts:402](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L402)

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

Defined in: [src/stores/AppStore/AppStore.ts:3690](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L3690)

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

Defined in: [src/stores/AppStore/AppStore.ts:3563](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L3563)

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

Defined in: [src/stores/AppStore/AppStore.ts:3653](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L3653)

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

Defined in: [src/stores/AppStore/AppStore.ts:378](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L378)

#### Returns

`void`

***

### sortImagesByTime()

```ts
sortImagesByTime(): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:1646](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L1646)

Sorts the image list by ascending observation time; images without a valid time keep their relative order at the end.

#### Returns

`void`

***

### startFileLoading()

```ts
startFileLoading(): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:628](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L628)

#### Returns

`void`

***

### startFileSaving()

```ts
startFileSaving(): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:636](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L636)

#### Returns

`void`

***

### statsRequirementsOf()

```ts
statsRequirementsOf(fileId, regionId): any;
```

Defined in: [src/stores/AppStore/AppStore.ts:4651](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L4651)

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

Defined in: [src/stores/AppStore/AppStore.ts:2368](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L2368)

#### Returns

`void`

***

### toggleAllEligibleTimeSeriesMembers()

```ts
toggleAllEligibleTimeSeriesMembers(anchor): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:1668](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L1668)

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

Defined in: [src/stores/AppStore/AppStore.ts:2341](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L2341)

#### Returns

`void`

***

### toggleCursorMirror()

```ts
toggleCursorMirror(): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:2352](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L2352)

#### Returns

`void`

***

### toggleFrameContourLock()

```ts
toggleFrameContourLock(): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:4008](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L4008)

#### Returns

`void`

***

### toggleMomentToMatch()

```ts
toggleMomentToMatch(): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:4485](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L4485)

#### Returns

`void`

***

### toggleRasterScalingMatching()

```ts
toggleRasterScalingMatching(frame): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:4458](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L4458)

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

Defined in: [src/stores/AppStore/AppStore.ts:4285](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L4285)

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

Defined in: [src/stores/AppStore/AppStore.ts:4366](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L4366)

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

Defined in: [src/stores/AppStore/AppStore.ts:1662](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L1662)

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

Defined in: [src/stores/AppStore/AppStore.ts:2356](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L2356)

#### Returns

`void`

***

### updateActiveImage()

```ts
updateActiveImage(image): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:3830](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L3830)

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

Defined in: [src/stores/AppStore/AppStore.ts:3847](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L3847)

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

Defined in: [src/stores/AppStore/AppStore.ts:2364](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L2364)

#### Parameters

##### layer

[`ImageViewLayer`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/ImageViewLayer.md)

#### Returns

`void`

***

### updateChannelOfHiddenFrame()

```ts
updateChannelOfHiddenFrame(frame): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:2430](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L2430)

Sends the channel of an image that is neither on screen nor matched to one that is. The others are updated when they change.

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)

#### Returns

`void`

***

### updateChannels()

```ts
updateChannels(updates): void;
```

Defined in: [src/stores/AppStore/AppStore.ts:2403](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L2403)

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

Defined in: [src/stores/AppStore/AppStore.ts:3104](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L3104)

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

Defined in: [src/stores/AppStore/AppStore.ts:4522](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L4522)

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

Defined in: [src/stores/AppStore/AppStore.ts:610](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L610)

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

Defined in: [src/stores/AppStore/AppStore.ts:4563](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L4563)

#### Returns

`Promise`\<`void`>

***

### writeBackRepointedLocations()

```ts
writeBackRepointedLocations(): Generator<Promise<WorkspaceSourceWriteResult>, boolean, WorkspaceSourceWriteResult>;
```

Defined in: [src/stores/AppStore/AppStore.ts:3578](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L3578)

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

Defined in: [src/stores/AppStore/AppStore.ts:3610](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L3610)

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

Defined in: [src/stores/AppStore/AppStore.ts:458](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L458)

The workspace this session was opened with, if any. `checkWindowSize` is true when the address
asks the restore to check the size of the browser window.

#### Returns

\| \{
`checkWindowSize?`: `boolean`;
`isKey`: `boolean`;
`name`: `string`;
}
\| `undefined`
