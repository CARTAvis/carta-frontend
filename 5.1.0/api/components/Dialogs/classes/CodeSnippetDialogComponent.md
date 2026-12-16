> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: CodeSnippetDialogComponent

Defined in: components/Dialogs/CodeSnippetDialog/CodeSnippetDialogComponent.tsx:22

## Extends

- `unknown`

## Constructors

### Constructor

```ts
new CodeSnippetDialogComponent(props): CodeSnippetDialogComponent;
```

Defined in: components/Dialogs/CodeSnippetDialog/CodeSnippetDialogComponent.tsx:31

#### Parameters

##### props

`any`

#### Returns

`CodeSnippetDialogComponent`

#### Overrides

`React.Component.constructor`

## Properties

### saveDialogOpen

```ts
saveDialogOpen: boolean = false;
```

Defined in: components/Dialogs/CodeSnippetDialog/CodeSnippetDialogComponent.tsx:23

## Methods

### applyHighlight()

```ts
applyHighlight(code): any;
```

Defined in: components/Dialogs/CodeSnippetDialog/CodeSnippetDialogComponent.tsx:52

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

Defined in: components/Dialogs/CodeSnippetDialog/CodeSnippetDialogComponent.tsx:87

#### Returns

`Promise`\<`void`>

***

### handleExecuteClicked()

```ts
handleExecuteClicked(): Promise<void>;
```

Defined in: components/Dialogs/CodeSnippetDialog/CodeSnippetDialogComponent.tsx:75

#### Returns

`Promise`\<`void`>

***

### handleNewClicked()

```ts
handleNewClicked(): Promise<void>;
```

Defined in: components/Dialogs/CodeSnippetDialog/CodeSnippetDialogComponent.tsx:96

#### Returns

`Promise`\<`void`>

***

### handleSaveClicked()

```ts
handleSaveClicked(snippetName, categories): Promise<void>;
```

Defined in: components/Dialogs/CodeSnippetDialog/CodeSnippetDialogComponent.tsx:60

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

Defined in: components/Dialogs/CodeSnippetDialog/CodeSnippetDialogComponent.tsx:36

#### Returns

`void`

***

### render()

```ts
render(): any;
```

Defined in: components/Dialogs/CodeSnippetDialog/CodeSnippetDialogComponent.tsx:114

#### Returns

`any`

***

### showSaveDialog()

```ts
showSaveDialog(): void;
```

Defined in: components/Dialogs/CodeSnippetDialog/CodeSnippetDialogComponent.tsx:41

#### Returns

`void`
