> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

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

### enableEditPath

```ts
enableEditPath: boolean = false;
```

Defined in: components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:28

***

### enableImageArithmetic

```ts
enableImageArithmetic: boolean = false;
```

Defined in: components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:25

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

### overwriteExistingFileAlertVisible

```ts
overwriteExistingFileAlertVisible: boolean;
```

Defined in: components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:22

***

### setFilterString

```ts
setFilterString: any;
```

Defined in: components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:289

## Accessors

### pathItems

#### Get Signature

```ts
get pathItems(): BreadcrumbProps[];
```

Defined in: components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:859

##### Returns

`BreadcrumbProps`\[]

## Methods

### clearArithmeticString()

```ts
clearArithmeticString(): void;
```

Defined in: components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:302

#### Returns

`void`

***

### clearFilterString()

```ts
clearFilterString(): void;
```

Defined in: components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:297

#### Returns

`void`

***

### handleBreadcrumbClicked()

```ts
handleBreadcrumbClicked(path): void;
```

Defined in: components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:311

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

Defined in: components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:280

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

Defined in: components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:306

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

Defined in: components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:285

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

Defined in: components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:657

#### Returns

`void`

***

### render()

```ts
render(): any;
```

Defined in: components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:670

#### Returns

`any`

***

### setEnableImageArithmetic()

```ts
setEnableImageArithmetic(val): void;
```

Defined in: components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:643

#### Parameters

##### val

`boolean`

#### Returns

`void`

***

### setFilterType()

```ts
setFilterType(type): void;
```

Defined in: components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:638

#### Parameters

##### type

[`FileFilteringType`](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/FileFilteringType.md)

#### Returns

`void`

***

### setInputPathString()

```ts
setInputPathString(inputPathString): void;
```

Defined in: components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:903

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

Defined in: components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:913

#### Returns

`void`
