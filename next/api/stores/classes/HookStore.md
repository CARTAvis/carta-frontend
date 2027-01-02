> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: HookStore

Defined in: [src/stores/Hook/HookStore.ts:114](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Hook/HookStore.ts#L114)

## Accessors

### Instance

#### Get Signature

```ts
get static Instance(): HookStore;
```

Defined in: [src/stores/Hook/HookStore.ts:117](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Hook/HookStore.ts#L117)

##### Returns

`HookStore`

## Methods

### clear()

```ts
clear(): void;
```

Defined in: [src/stores/Hook/HookStore.ts:148](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Hook/HookStore.ts#L148)

#### Returns

`void`

***

### delete()

```ts
delete(id): void;
```

Defined in: [src/stores/Hook/HookStore.ts:140](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Hook/HookStore.ts#L140)

#### Parameters

##### id

`string`

#### Returns

`void`

***

### has()

```ts
has(id): boolean;
```

Defined in: [src/stores/Hook/HookStore.ts:159](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Hook/HookStore.ts#L159)

#### Parameters

##### id

`string`

#### Returns

`boolean`

***

### list()

```ts
list(): object[];
```

Defined in: [src/stores/Hook/HookStore.ts:155](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Hook/HookStore.ts#L155)

#### Returns

`object`\[]

***

### set()

```ts
set(
   id, 
   event, 
   handler, 
   options?
): void;
```

Defined in: [src/stores/Hook/HookStore.ts:128](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Hook/HookStore.ts#L128)

#### Parameters

##### id

`string`

##### event

`string`

##### handler

[`HookHandler`](https://cartavis.org/carta-frontend/next/api/stores/index.md#hookhandler)

##### options?

[`HookOptions`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/HookOptions.md)

#### Returns

`void`

***

### trigger()

```ts
trigger(event, payload?): void;
```

Defined in: [src/stores/Hook/HookStore.ts:161](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Hook/HookStore.ts#L161)

#### Parameters

##### event

\| `"momentGenerated"`
\| `"pvGenerated"`
\| `"activeImageChanged"`
\| `"allFilesClosed"`
\| `"allRegionsDeleted"`
\| `"animationStarted"`
\| `"animationStopped"`
\| `"biasContrastChanged"`
\| `"catalogClosed"`
\| `"catalogFilterChanged"`
\| `"catalogLoaded"`
\| `"catalogOverlayChanged"`
\| `"catalogSelectionChanged"`
\| `"channelChanged"`
\| `"colorMapChanged"`
\| `"connectionStatusChanged"`
\| `"contourConfigApplied"`
\| `"contourStyleChanged"`
\| `"contoursCleared"`
\| `"contoursLoaded"`
\| `"cursorFrozenToggled"`
\| `"cursorMoved"`
\| `"cursorValueChanged"`
\| `"fileClosed"`
\| `"fileLoaded"`
\| `"fileSaved"`
\| `"fileSelected"`
\| `"histogramUpdated"`
\| `"imageExported"`
\| `"imageFitCompleted"`
\| `"imageRendered"`
\| `"layoutChanged"`
\| `"onlineCatalogQueryCompleted"`
\| `"panChanged"`
\| `"preferenceChanged"`
\| `"profileFitCompleted"`
\| `"pvPreviewUpdated"`
\| `"rasterScalingMatchChanged"`
\| `"regionChanged"`
\| `"regionCreated"`
\| `"regionRemoved"`
\| `"regionSelected"`
\| `"regionStyleChanged"`
\| `"regionsExported"`
\| `"regionsImported"`
\| `"remoteFileLoaded"`
\| `"renderRangeChanged"`
\| `"scalingChanged"`
\| `"sessionResumed"`
\| `"spatialMatchChanged"`
\| `"spatialProfileUpdated"`
\| `"spectralAxisChanged"`
\| `"spectralLineQueryCompleted"`
\| `"spectralMatchChanged"`
\| `"spectralProfileUpdated"`
\| `"statsUpdated"`
\| `"stokesChanged"`
\| `"taskFailed"`
\| `"themeChanged"`
\| `"vectorOverlayApplied"`
\| `"workspaceClosed"`
\| `"workspaceLoaded"`
\| `"workspaceSaved"`
\| `"zoomChanged"`

##### payload?

`any`

#### Returns

`void`
