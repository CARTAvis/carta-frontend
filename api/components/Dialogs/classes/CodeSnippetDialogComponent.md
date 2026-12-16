> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: CodeSnippetDialogComponent

Defined in: components/Dialogs/CodeSnippetDialog/CodeSnippetDialogComponent.tsx:23

## Extends

- `unknown`

## Constructors

### Constructor

```ts
new CodeSnippetDialogComponent(props): CodeSnippetDialogComponent;
```

Defined in: components/Dialogs/CodeSnippetDialog/CodeSnippetDialogComponent.tsx:32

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

Defined in: components/Dialogs/CodeSnippetDialog/CodeSnippetDialogComponent.tsx:24

## Methods

### applyHighlight()

```ts
applyHighlight(code): any;
```

Defined in: components/Dialogs/CodeSnippetDialog/CodeSnippetDialogComponent.tsx:53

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

Defined in: components/Dialogs/CodeSnippetDialog/CodeSnippetDialogComponent.tsx:88

#### Returns

`Promise`\<`void`>

***

### handleExecuteClicked()

```ts
handleExecuteClicked(): Promise<void>;
```

Defined in: components/Dialogs/CodeSnippetDialog/CodeSnippetDialogComponent.tsx:76

#### Returns

`Promise`\<`void`>

***

### handleNewClicked()

```ts
handleNewClicked(): Promise<void>;
```

Defined in: components/Dialogs/CodeSnippetDialog/CodeSnippetDialogComponent.tsx:98

#### Returns

`Promise`\<`void`>

***

### handleSaveClicked()

```ts
handleSaveClicked(snippetName, categories): Promise<void>;
```

Defined in: components/Dialogs/CodeSnippetDialog/CodeSnippetDialogComponent.tsx:61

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

Defined in: components/Dialogs/CodeSnippetDialog/CodeSnippetDialogComponent.tsx:37

#### Returns

`void`

***

### render()

```ts
render(): any;
```

Defined in: components/Dialogs/CodeSnippetDialog/CodeSnippetDialogComponent.tsx:116

#### Returns

`any`

***

### showSaveDialog()

```ts
showSaveDialog(): void;
```

Defined in: components/Dialogs/CodeSnippetDialog/CodeSnippetDialogComponent.tsx:42

#### Returns

`void`
