> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: CodeSnippetDialogComponent

Defined in: [src/components/Dialogs/CodeSnippetDialog/CodeSnippetDialogComponent.tsx:21](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/components/Dialogs/CodeSnippetDialog/CodeSnippetDialogComponent.tsx#L21)

## Extends

- `unknown`

## Constructors

### Constructor

```ts
new CodeSnippetDialogComponent(props): CodeSnippetDialogComponent;
```

Defined in: [src/components/Dialogs/CodeSnippetDialog/CodeSnippetDialogComponent.tsx:30](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/components/Dialogs/CodeSnippetDialog/CodeSnippetDialogComponent.tsx#L30)

#### Parameters

##### props

`any`

#### Returns

`CodeSnippetDialogComponent`

#### Overrides

`React.Component.constructor`

## Properties

### isSaveDialogOpen

```ts
isSaveDialogOpen: boolean = false;
```

Defined in: [src/components/Dialogs/CodeSnippetDialog/CodeSnippetDialogComponent.tsx:22](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/components/Dialogs/CodeSnippetDialog/CodeSnippetDialogComponent.tsx#L22)

## Methods

### applyHighlight()

```ts
applyHighlight(code): any;
```

Defined in: [src/components/Dialogs/CodeSnippetDialog/CodeSnippetDialogComponent.tsx:51](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/components/Dialogs/CodeSnippetDialog/CodeSnippetDialogComponent.tsx#L51)

#### Parameters

##### code

`string`

#### Returns

`any`

***

### handleDeleteClicked()

```ts
handleDeleteClicked(): Promise<void>;
```

Defined in: [src/components/Dialogs/CodeSnippetDialog/CodeSnippetDialogComponent.tsx:86](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/components/Dialogs/CodeSnippetDialog/CodeSnippetDialogComponent.tsx#L86)

#### Returns

`Promise`\<`void`>

***

### handleExecuteClicked()

```ts
handleExecuteClicked(): Promise<void>;
```

Defined in: [src/components/Dialogs/CodeSnippetDialog/CodeSnippetDialogComponent.tsx:74](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/components/Dialogs/CodeSnippetDialog/CodeSnippetDialogComponent.tsx#L74)

#### Returns

`Promise`\<`void`>

***

### handleNewClicked()

```ts
handleNewClicked(): Promise<void>;
```

Defined in: [src/components/Dialogs/CodeSnippetDialog/CodeSnippetDialogComponent.tsx:98](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/components/Dialogs/CodeSnippetDialog/CodeSnippetDialogComponent.tsx#L98)

#### Returns

`Promise`\<`void`>

***

### handleSaveClicked()

```ts
handleSaveClicked(snippetName, categories): Promise<void>;
```

Defined in: [src/components/Dialogs/CodeSnippetDialog/CodeSnippetDialogComponent.tsx:59](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/components/Dialogs/CodeSnippetDialog/CodeSnippetDialogComponent.tsx#L59)

#### Parameters

##### snippetName

`string`

##### categories

`string`\[]

#### Returns

`Promise`\<`void`>

***

### hideSaveDialog()

```ts
hideSaveDialog(): void;
```

Defined in: [src/components/Dialogs/CodeSnippetDialog/CodeSnippetDialogComponent.tsx:35](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/components/Dialogs/CodeSnippetDialog/CodeSnippetDialogComponent.tsx#L35)

#### Returns

`void`

***

### render()

```ts
render(): any;
```

Defined in: [src/components/Dialogs/CodeSnippetDialog/CodeSnippetDialogComponent.tsx:116](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/components/Dialogs/CodeSnippetDialog/CodeSnippetDialogComponent.tsx#L116)

#### Returns

`any`

***

### showSaveDialog()

```ts
showSaveDialog(): void;
```

Defined in: [src/components/Dialogs/CodeSnippetDialog/CodeSnippetDialogComponent.tsx:40](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/components/Dialogs/CodeSnippetDialog/CodeSnippetDialogComponent.tsx#L40)

#### Returns

`void`
