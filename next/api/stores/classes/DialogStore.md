> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: DialogStore

Defined in: [src/stores/DialogStore/DialogStore.ts:45](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/DialogStore/DialogStore.ts#L45)

## Constructors

### Constructor

```ts
new DialogStore(): DialogStore;
```

Defined in: [src/stores/DialogStore/DialogStore.ts:77](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/DialogStore/DialogStore.ts#L77)

#### Returns

`DialogStore`

## Properties

### dialogGeometries

```ts
dialogGeometries: Map<string, DialogGeometry>;
```

Defined in: [src/stores/DialogStore/DialogStore.ts:60](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/DialogStore/DialogStore.ts#L60)

Where each open dialog is, after the user moved or resized it, or after a workspace restore
placed it. A dialog that is not here opens in the middle of the window. Closing a dialog
forgets its place.

***

### dialogVisible

```ts
dialogVisible: Map<string, boolean>;
```

Defined in: [src/stores/DialogStore/DialogStore.ts:54](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/DialogStore/DialogStore.ts#L54)

***

### externalPageDialogTitle

```ts
externalPageDialogTitle: string = "";
```

Defined in: [src/stores/DialogStore/DialogStore.ts:53](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/DialogStore/DialogStore.ts#L53)

***

### externalPageDialogUrl

```ts
externalPageDialogUrl: string = "";
```

Defined in: [src/stores/DialogStore/DialogStore.ts:52](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/DialogStore/DialogStore.ts#L52)

***

### fileInfoSearchString

```ts
fileInfoSearchString: string | undefined = undefined;
```

Defined in: [src/stores/DialogStore/DialogStore.ts:51](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/DialogStore/DialogStore.ts#L51)

The text of the header search of the File Info dialog, or undefined when the search is closed.

***

### fittingSettingsHeight

```ts
fittingSettingsHeight: number | undefined = undefined;
```

Defined in: [src/stores/DialogStore/DialogStore.ts:72](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/DialogStore/DialogStore.ts#L72)

The height of the fitting settings in the Image Fitting dialog, in percent of the area below the data source. The dialog
records it when the user moves the separator. It is undefined while the separator is where it starts. Closing the dialog
forgets it.

***

### fittingSettingsRestoreCount

```ts
fittingSettingsRestoreCount: number = 0;
```

Defined in: [src/stores/DialogStore/DialogStore.ts:74](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/DialogStore/DialogStore.ts#L74)

Changes when a workspace restore sets the height of the fitting settings, so that an open Image Fitting dialog takes it.

***

### selectedFileInfoDialogTab

```ts
selectedFileInfoDialogTab: TabId = FileInfoType.IMAGE_HEADER;
```

Defined in: [src/stores/DialogStore/DialogStore.ts:49](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/DialogStore/DialogStore.ts#L49)

***

### workspaceDialogMode

```ts
workspaceDialogMode: WorkspaceDialogMode = WorkspaceDialogMode.Hidden;
```

Defined in: [src/stores/DialogStore/DialogStore.ts:48](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/DialogStore/DialogStore.ts#L48)

***

### zIndexManager

```ts
zIndexManager: FloatingObjzIndexManager = AppStore.Instance.zIndexManager;
```

Defined in: [src/stores/DialogStore/DialogStore.ts:91](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/DialogStore/DialogStore.ts#L91)

## Accessors

### Instance

#### Get Signature

```ts
get static Instance(): DialogStore;
```

Defined in: [src/stores/DialogStore/DialogStore.ts:84](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/DialogStore/DialogStore.ts#L84)

##### Returns

`DialogStore`

## Methods

### applyUnappliedSettings()

```ts
applyUnappliedSettings(id, settings): void;
```

Defined in: [src/stores/DialogStore/DialogStore.ts:182](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/DialogStore/DialogStore.ts#L182)

Shows the given settings in a dialog, or the settings of its image when `settings` is undefined.

#### Parameters

##### id

`string`

##### settings

[`DialogSettings`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/DialogSettings.md) | `undefined`

#### Returns

`void`

***

### hideDialog()

```ts
hideDialog(id): void;
```

Defined in: [src/stores/DialogStore/DialogStore.ts:144](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/DialogStore/DialogStore.ts#L144)

#### Parameters

##### id

`string`

#### Returns

`void`

***

### registerSettingsHandler()

```ts
registerSettingsHandler(id, handler): () => void;
```

Defined in: [src/stores/DialogStore/DialogStore.ts:167](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/DialogStore/DialogStore.ts#L167)

Lets a dialog that is always mounted give and take the settings that it shows but that are not
applied, so that a workspace keeps them. Returns a function that removes the handler.

#### Parameters

##### id

`string`

##### handler

[`DialogSettingsHandler`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/DialogSettingsHandler.md)

#### Returns

() => `void`

***

### resetPlaceAndTab()

```ts
resetPlaceAndTab(id): void;
```

Defined in: [src/stores/DialogStore/DialogStore.ts:190](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/DialogStore/DialogStore.ts#L190)

Puts a dialog back in the middle of the window, and shows its first tab. A workspace restore
does this before it applies the place and the tab that the workspace saved.

#### Parameters

##### id

`string`

#### Returns

`void`

***

### restoreFittingSettingsHeight()

```ts
restoreFittingSettingsHeight(height): void;
```

Defined in: [src/stores/DialogStore/DialogStore.ts:200](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/DialogStore/DialogStore.ts#L200)

Gives the fitting settings in the Image Fitting dialog the given height, or the height that they start with when `height` is undefined.

#### Parameters

##### height

`number` | `undefined`

#### Returns

`void`

***

### selectedTabOf()

```ts
selectedTabOf(id): any;
```

Defined in: [src/stores/DialogStore/DialogStore.ts:217](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/DialogStore/DialogStore.ts#L217)

Returns the tab that a dialog shows, or undefined when the user has not chosen one.

#### Parameters

##### id

`string`

#### Returns

`any`

***

### selectTab()

```ts
selectTab(id, tab): void;
```

Defined in: [src/stores/DialogStore/DialogStore.ts:221](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/DialogStore/DialogStore.ts#L221)

#### Parameters

##### id

`string`

##### tab

`TabId`

#### Returns

`void`

***

### setDialogGeometry()

```ts
setDialogGeometry(id, geometry): void;
```

Defined in: [src/stores/DialogStore/DialogStore.ts:209](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/DialogStore/DialogStore.ts#L209)

#### Parameters

##### id

`string`

##### geometry

[`DialogGeometry`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/DialogGeometry.md)

#### Returns

`void`

***

### setFileInfoSearchString()

```ts
setFileInfoSearchString(searchString): void;
```

Defined in: [src/stores/DialogStore/DialogStore.ts:205](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/DialogStore/DialogStore.ts#L205)

#### Parameters

##### searchString

`string` | `undefined`

#### Returns

`void`

***

### setSelectedFileInfoDialogTab()

```ts
setSelectedFileInfoDialogTab(newId): void;
```

Defined in: [src/stores/DialogStore/DialogStore.ts:230](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/DialogStore/DialogStore.ts#L230)

#### Parameters

##### newId

`TabId`

#### Returns

`void`

***

### showDialog()

```ts
showDialog(id, options?): void;
```

Defined in: [src/stores/DialogStore/DialogStore.ts:93](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/DialogStore/DialogStore.ts#L93)

#### Parameters

##### id

`string`

##### options?

`ShowDialogOptions`

#### Returns

`void`

***

### unappliedSettingsOf()

```ts
unappliedSettingsOf(id): DialogSettings | undefined;
```

Defined in: [src/stores/DialogStore/DialogStore.ts:177](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/DialogStore/DialogStore.ts#L177)

Returns the settings that a dialog shows but that are not applied, or undefined when there are none.

#### Parameters

##### id

`string`

#### Returns

[`DialogSettings`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/DialogSettings.md) | `undefined`
