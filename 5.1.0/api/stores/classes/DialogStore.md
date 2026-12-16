> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: DialogStore

Defined in: stores/DialogStore/DialogStore.ts:37

## Constructors

### Constructor

```ts
new DialogStore(): DialogStore;
```

Defined in: stores/DialogStore/DialogStore.ts:46

#### Returns

`DialogStore`

## Properties

### dialogVisible

```ts
dialogVisible: Map<string, boolean>;
```

Defined in: stores/DialogStore/DialogStore.ts:44

***

### externalPageDialogTitle

```ts
externalPageDialogTitle: string;
```

Defined in: stores/DialogStore/DialogStore.ts:43

***

### externalPageDialogUrl

```ts
externalPageDialogUrl: string;
```

Defined in: stores/DialogStore/DialogStore.ts:42

***

### selectedFileInfoDialogTab

```ts
selectedFileInfoDialogTab: TabId = FileInfoType.IMAGE_HEADER;
```

Defined in: stores/DialogStore/DialogStore.ts:41

***

### workspaceDialogMode

```ts
workspaceDialogMode: WorkspaceDialogMode = WorkspaceDialogMode.Hidden;
```

Defined in: stores/DialogStore/DialogStore.ts:40

***

### zIndexManager

```ts
zIndexManager: FloatingObjzIndexManager = AppStore.Instance.zIndexManager;
```

Defined in: stores/DialogStore/DialogStore.ts:60

## Accessors

### Instance

#### Get Signature

```ts
get static Instance(): DialogStore;
```

Defined in: stores/DialogStore/DialogStore.ts:53

##### Returns

`DialogStore`

## Methods

### hideDialog()

```ts
hideDialog(id): void;
```

Defined in: stores/DialogStore/DialogStore.ts:111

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

Defined in: stores/DialogStore/DialogStore.ts:121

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

Defined in: stores/DialogStore/DialogStore.ts:62

#### Parameters

##### id

`string`

##### options?

`showDialogOptions`

#### Returns

`void`
