> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: FileBrowserDialogComponent

Defined in: components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:21

## Extends

- `unknown`

## Constructors

### Constructor

```ts
new FileBrowserDialogComponent(props): FileBrowserDialogComponent;
```

Defined in: components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:36

#### Parameters

##### props

`any`

#### Returns

`FileBrowserDialogComponent`

#### Overrides

`React.Component.constructor`

## Properties

### debouncedFilterString

```ts
debouncedFilterString: string = "";
```

Defined in: components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:24

***

### fileFilterString

```ts
fileFilterString: string = "";
```

Defined in: components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:23

***

### imageArithmeticString

```ts
imageArithmeticString: string = "";
```

Defined in: components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:26

***

### inputPathString

```ts
inputPathString: string = "";
```

Defined in: components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:27

***

### isEditPathEnabled

```ts
isEditPathEnabled: boolean = false;
```

Defined in: components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:28

***

### isImageArithmeticEnabled

```ts
isImageArithmeticEnabled: boolean = false;
```

Defined in: components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:25

***

### isOverwriteExistingFileAlertVisible

```ts
isOverwriteExistingFileAlertVisible: boolean = false;
```

Defined in: components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:22

***

### setFilterString

```ts
setFilterString: any;
```

Defined in: components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:353

## Accessors

### pathItems

#### Get Signature

```ts
get pathItems(): BreadcrumbProps[];
```

Defined in: components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:1024

##### Returns

`BreadcrumbProps`\[]

## Methods

### clearArithmeticString()

```ts
clearArithmeticString(): void;
```

Defined in: components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:366

#### Returns

`void`

***

### clearFilterString()

```ts
clearFilterString(): void;
```

Defined in: components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:361

#### Returns

`void`

***

### handleBreadcrumbClicked()

```ts
handleBreadcrumbClicked(path): void;
```

Defined in: components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:375

#### Parameters

##### path

`string`

#### Returns

`void`

***

### handleFilterStringInputChanged()

```ts
handleFilterStringInputChanged(ev): void;
```

Defined in: components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:344

#### Parameters

##### ev

`ChangeEvent`\<`HTMLInputElement`>

#### Returns

`void`

***

### handleFolderClicked()

```ts
handleFolderClicked(folderName): void;
```

Defined in: components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:370

#### Parameters

##### folderName

`string`

#### Returns

`void`

***

### handleImageArithmeticStringChanged()

```ts
handleImageArithmeticStringChanged(ev): void;
```

Defined in: components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:349

#### Parameters

##### ev

`ChangeEvent`\<`HTMLInputElement`>

#### Returns

`void`

***

### refreshFileList()

```ts
refreshFileList(): void;
```

Defined in: components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:810

#### Returns

`void`

***

### render()

```ts
render(): any;
```

Defined in: components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:827

#### Returns

`any`

***

### setEnableImageArithmetic()

```ts
setEnableImageArithmetic(isEnabled): void;
```

Defined in: components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:796

#### Parameters

##### isEnabled

`boolean`

#### Returns

`void`

***

### setFilterType()

```ts
setFilterType(type): void;
```

Defined in: components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:791

#### Parameters

##### type

[`FileFilteringType`](https://cartavis.org/carta-frontend/api/enums/enumerations/FileFilteringType.md)

#### Returns

`void`

***

### setInputPathString()

```ts
setInputPathString(inputPathString): void;
```

Defined in: components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:1068

#### Parameters

##### inputPathString

`string`

#### Returns

`void`

***

### switchEditPathMode()

```ts
switchEditPathMode(): void;
```

Defined in: components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:1078

#### Returns

`void`
