> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: FileBrowserDialogComponent

Defined in: [src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:22](https://github.com/CARTAvis/carta-frontend/blob/cf9265048f735609516407a198ee2478baceafa2/src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx#L22)

## Extends

- `unknown`

## Constructors

### Constructor

```ts
new FileBrowserDialogComponent(props): FileBrowserDialogComponent;
```

Defined in: [src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:37](https://github.com/CARTAvis/carta-frontend/blob/cf9265048f735609516407a198ee2478baceafa2/src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx#L37)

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

Defined in: [src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:25](https://github.com/CARTAvis/carta-frontend/blob/cf9265048f735609516407a198ee2478baceafa2/src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx#L25)

***

### fileFilterString

```ts
fileFilterString: string = "";
```

Defined in: [src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:24](https://github.com/CARTAvis/carta-frontend/blob/cf9265048f735609516407a198ee2478baceafa2/src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx#L24)

***

### imageArithmeticString

```ts
imageArithmeticString: string = "";
```

Defined in: [src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:27](https://github.com/CARTAvis/carta-frontend/blob/cf9265048f735609516407a198ee2478baceafa2/src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx#L27)

***

### inputPathString

```ts
inputPathString: string = "";
```

Defined in: [src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:28](https://github.com/CARTAvis/carta-frontend/blob/cf9265048f735609516407a198ee2478baceafa2/src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx#L28)

***

### isEditPathEnabled

```ts
isEditPathEnabled: boolean = false;
```

Defined in: [src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:29](https://github.com/CARTAvis/carta-frontend/blob/cf9265048f735609516407a198ee2478baceafa2/src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx#L29)

***

### isImageArithmeticEnabled

```ts
isImageArithmeticEnabled: boolean = false;
```

Defined in: [src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:26](https://github.com/CARTAvis/carta-frontend/blob/cf9265048f735609516407a198ee2478baceafa2/src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx#L26)

***

### isOverwriteExistingFileAlertVisible

```ts
isOverwriteExistingFileAlertVisible: boolean = false;
```

Defined in: [src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:23](https://github.com/CARTAvis/carta-frontend/blob/cf9265048f735609516407a198ee2478baceafa2/src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx#L23)

***

### setFilterString

```ts
setFilterString: any;
```

Defined in: [src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:410](https://github.com/CARTAvis/carta-frontend/blob/cf9265048f735609516407a198ee2478baceafa2/src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx#L410)

## Accessors

### pathItems

#### Get Signature

```ts
get pathItems(): BreadcrumbProps[];
```

Defined in: [src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:1129](https://github.com/CARTAvis/carta-frontend/blob/cf9265048f735609516407a198ee2478baceafa2/src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx#L1129)

##### Returns

`BreadcrumbProps`\[]

## Methods

### clearArithmeticString()

```ts
clearArithmeticString(): void;
```

Defined in: [src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:424](https://github.com/CARTAvis/carta-frontend/blob/cf9265048f735609516407a198ee2478baceafa2/src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx#L424)

#### Returns

`void`

***

### clearFilterString()

```ts
clearFilterString(): void;
```

Defined in: [src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:418](https://github.com/CARTAvis/carta-frontend/blob/cf9265048f735609516407a198ee2478baceafa2/src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx#L418)

#### Returns

`void`

***

### handleBreadcrumbClicked()

```ts
handleBreadcrumbClicked(path): void;
```

Defined in: [src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:433](https://github.com/CARTAvis/carta-frontend/blob/cf9265048f735609516407a198ee2478baceafa2/src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx#L433)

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

Defined in: [src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:401](https://github.com/CARTAvis/carta-frontend/blob/cf9265048f735609516407a198ee2478baceafa2/src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx#L401)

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

Defined in: [src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:428](https://github.com/CARTAvis/carta-frontend/blob/cf9265048f735609516407a198ee2478baceafa2/src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx#L428)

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

Defined in: [src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:406](https://github.com/CARTAvis/carta-frontend/blob/cf9265048f735609516407a198ee2478baceafa2/src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx#L406)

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

Defined in: [src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:914](https://github.com/CARTAvis/carta-frontend/blob/cf9265048f735609516407a198ee2478baceafa2/src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx#L914)

#### Returns

`void`

***

### render()

```ts
render(): any;
```

Defined in: [src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:930](https://github.com/CARTAvis/carta-frontend/blob/cf9265048f735609516407a198ee2478baceafa2/src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx#L930)

#### Returns

`any`

***

### setEnableImageArithmetic()

```ts
setEnableImageArithmetic(isEnabled): void;
```

Defined in: [src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:900](https://github.com/CARTAvis/carta-frontend/blob/cf9265048f735609516407a198ee2478baceafa2/src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx#L900)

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

Defined in: [src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:895](https://github.com/CARTAvis/carta-frontend/blob/cf9265048f735609516407a198ee2478baceafa2/src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx#L895)

#### Parameters

##### type

[`FileFilteringType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/FileFilteringType.md)

#### Returns

`void`

***

### setInputPathString()

```ts
setInputPathString(inputPathString): void;
```

Defined in: [src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:1173](https://github.com/CARTAvis/carta-frontend/blob/cf9265048f735609516407a198ee2478baceafa2/src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx#L1173)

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

Defined in: [src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:1183](https://github.com/CARTAvis/carta-frontend/blob/cf9265048f735609516407a198ee2478baceafa2/src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx#L1183)

#### Returns

`void`
