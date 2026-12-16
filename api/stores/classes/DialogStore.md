> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: DialogStore

Defined in: stores/DialogStore/DialogStore.ts:17

## Constructors

### Constructor

```ts
new DialogStore(): DialogStore;
```

Defined in: stores/DialogStore/DialogStore.ts:26

#### Returns

`DialogStore`

## Properties

### dialogVisible

```ts
dialogVisible: Map<string, boolean>;
```

Defined in: stores/DialogStore/DialogStore.ts:24

***

### externalPageDialogTitle

```ts
externalPageDialogTitle: string = "";
```

Defined in: stores/DialogStore/DialogStore.ts:23

***

### externalPageDialogUrl

```ts
externalPageDialogUrl: string = "";
```

Defined in: stores/DialogStore/DialogStore.ts:22

***

### selectedFileInfoDialogTab

```ts
selectedFileInfoDialogTab: TabId = FileInfoType.IMAGE_HEADER;
```

Defined in: stores/DialogStore/DialogStore.ts:21

***

### workspaceDialogMode

```ts
workspaceDialogMode: WorkspaceDialogMode = WorkspaceDialogMode.Hidden;
```

Defined in: stores/DialogStore/DialogStore.ts:20

***

### zIndexManager

```ts
zIndexManager: FloatingObjzIndexManager = AppStore.Instance.zIndexManager;
```

Defined in: stores/DialogStore/DialogStore.ts:40

## Accessors

### Instance

#### Get Signature

```ts
get static Instance(): DialogStore;
```

Defined in: stores/DialogStore/DialogStore.ts:33

##### Returns

`DialogStore`

## Methods

### hideDialog()

```ts
hideDialog(id): void;
```

Defined in: stores/DialogStore/DialogStore.ts:91

#### Parameters

##### id

`string`

#### Returns

`void`

***

### setSelectedFileInfoDialogTab()

```ts
setSelectedFileInfoDialogTab(newId): void;
```

Defined in: stores/DialogStore/DialogStore.ts:101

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

Defined in: stores/DialogStore/DialogStore.ts:42

#### Parameters

##### id

`string`

##### options?

`ShowDialogOptions`

#### Returns

`void`
