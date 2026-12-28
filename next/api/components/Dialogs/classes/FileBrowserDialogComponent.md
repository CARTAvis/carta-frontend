> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: FileBrowserDialogComponent

Defined in: [src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:22](https://github.com/CARTAvis/carta-frontend/blob/3cae583482a582777ccbc3c74aec4c289d5ba650/src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx#L22)

## Extends

- `unknown`

## Constructors

### Constructor

```ts
new FileBrowserDialogComponent(props): FileBrowserDialogComponent;
```

Defined in: [src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:37](https://github.com/CARTAvis/carta-frontend/blob/3cae583482a582777ccbc3c74aec4c289d5ba650/src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx#L37)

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

Defined in: [src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:25](https://github.com/CARTAvis/carta-frontend/blob/3cae583482a582777ccbc3c74aec4c289d5ba650/src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx#L25)

***

### fileFilterString

```ts
fileFilterString: string = "";
```

Defined in: [src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:24](https://github.com/CARTAvis/carta-frontend/blob/3cae583482a582777ccbc3c74aec4c289d5ba650/src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx#L24)

***

### imageArithmeticString

```ts
imageArithmeticString: string = "";
```

Defined in: [src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:27](https://github.com/CARTAvis/carta-frontend/blob/3cae583482a582777ccbc3c74aec4c289d5ba650/src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx#L27)

***

### inputPathString

```ts
inputPathString: string = "";
```

Defined in: [src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:28](https://github.com/CARTAvis/carta-frontend/blob/3cae583482a582777ccbc3c74aec4c289d5ba650/src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx#L28)

***

### isEditPathEnabled

```ts
isEditPathEnabled: boolean = false;
```

Defined in: [src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:29](https://github.com/CARTAvis/carta-frontend/blob/3cae583482a582777ccbc3c74aec4c289d5ba650/src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx#L29)

***

### isImageArithmeticEnabled

```ts
isImageArithmeticEnabled: boolean = false;
```

Defined in: [src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:26](https://github.com/CARTAvis/carta-frontend/blob/3cae583482a582777ccbc3c74aec4c289d5ba650/src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx#L26)

***

### isOverwriteExistingFileAlertVisible

```ts
isOverwriteExistingFileAlertVisible: boolean = false;
```

Defined in: [src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:23](https://github.com/CARTAvis/carta-frontend/blob/3cae583482a582777ccbc3c74aec4c289d5ba650/src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx#L23)

***

### setFilterString

```ts
setFilterString: any;
```

Defined in: [src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:408](https://github.com/CARTAvis/carta-frontend/blob/3cae583482a582777ccbc3c74aec4c289d5ba650/src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx#L408)

## Accessors

### pathItems

#### Get Signature

```ts
get pathItems(): BreadcrumbProps[];
```

Defined in: [src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:1127](https://github.com/CARTAvis/carta-frontend/blob/3cae583482a582777ccbc3c74aec4c289d5ba650/src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx#L1127)

##### Returns

`BreadcrumbProps`\[]

## Methods

### clearArithmeticString()

```ts
clearArithmeticString(): void;
```

Defined in: [src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:422](https://github.com/CARTAvis/carta-frontend/blob/3cae583482a582777ccbc3c74aec4c289d5ba650/src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx#L422)

#### Returns

`void`

***

### clearFilterString()

```ts
clearFilterString(): void;
```

Defined in: [src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:416](https://github.com/CARTAvis/carta-frontend/blob/3cae583482a582777ccbc3c74aec4c289d5ba650/src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx#L416)

#### Returns

`void`

***

### handleBreadcrumbClicked()

```ts
handleBreadcrumbClicked(path): void;
```

Defined in: [src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:431](https://github.com/CARTAvis/carta-frontend/blob/3cae583482a582777ccbc3c74aec4c289d5ba650/src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx#L431)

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

Defined in: [src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:399](https://github.com/CARTAvis/carta-frontend/blob/3cae583482a582777ccbc3c74aec4c289d5ba650/src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx#L399)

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

Defined in: [src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:426](https://github.com/CARTAvis/carta-frontend/blob/3cae583482a582777ccbc3c74aec4c289d5ba650/src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx#L426)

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

Defined in: [src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:404](https://github.com/CARTAvis/carta-frontend/blob/3cae583482a582777ccbc3c74aec4c289d5ba650/src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx#L404)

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

Defined in: [src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:912](https://github.com/CARTAvis/carta-frontend/blob/3cae583482a582777ccbc3c74aec4c289d5ba650/src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx#L912)

#### Returns

`void`

***

### render()

```ts
render(): any;
```

Defined in: [src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:928](https://github.com/CARTAvis/carta-frontend/blob/3cae583482a582777ccbc3c74aec4c289d5ba650/src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx#L928)

#### Returns

`any`

***

### setEnableImageArithmetic()

```ts
setEnableImageArithmetic(isEnabled): void;
```

Defined in: [src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:898](https://github.com/CARTAvis/carta-frontend/blob/3cae583482a582777ccbc3c74aec4c289d5ba650/src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx#L898)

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

Defined in: [src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:893](https://github.com/CARTAvis/carta-frontend/blob/3cae583482a582777ccbc3c74aec4c289d5ba650/src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx#L893)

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

Defined in: [src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:1171](https://github.com/CARTAvis/carta-frontend/blob/3cae583482a582777ccbc3c74aec4c289d5ba650/src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx#L1171)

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

Defined in: [src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx:1181](https://github.com/CARTAvis/carta-frontend/blob/3cae583482a582777ccbc3c74aec4c289d5ba650/src/components/Dialogs/FileBrowser/FileBrowserDialogComponent.tsx#L1181)

#### Returns

`void`
