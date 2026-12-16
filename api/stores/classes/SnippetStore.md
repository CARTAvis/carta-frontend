> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: SnippetStore

Defined in: stores/Snippet/SnippetStore.ts:10

## Properties

### activeSnippet

```ts
activeSnippet: Snippet;
```

Defined in: stores/Snippet/SnippetStore.ts:23

***

### activeSnippetName

```ts
activeSnippetName: string | undefined = "";
```

Defined in: stores/Snippet/SnippetStore.ts:29

***

### isExecuting

```ts
isExecuting: boolean = false;
```

Defined in: stores/Snippet/SnippetStore.ts:30

***

### snippets

```ts
snippets: Map<string, Snippet>;
```

Defined in: stores/Snippet/SnippetStore.ts:22

***

### TOASTER_TIMEOUT

```ts
readonly static TOASTER_TIMEOUT: 1500 = 1500;
```

Defined in: stores/Snippet/SnippetStore.ts:20

## Accessors

### isInputValid

#### Get Signature

```ts
get isInputValid(): boolean;
```

Defined in: stores/Snippet/SnippetStore.ts:87

##### Returns

`boolean`

***

### numSavedSnippets

#### Get Signature

```ts
get numSavedSnippets(): number;
```

Defined in: stores/Snippet/SnippetStore.ts:83

##### Returns

`number`

***

### Instance

#### Get Signature

```ts
get static Instance(): SnippetStore;
```

Defined in: stores/Snippet/SnippetStore.ts:13

##### Returns

`SnippetStore`

## Methods

### clearActiveSnippet()

```ts
clearActiveSnippet(): void;
```

Defined in: stores/Snippet/SnippetStore.ts:122

#### Returns

`void`

***

### deleteSnippet()

```ts
deleteSnippet(name, isSilent?): Generator<Promise<any>, boolean, unknown>;
```

Defined in: stores/Snippet/SnippetStore.ts:161

#### Parameters

##### name

`string`

##### isSilent?

`boolean` = `false`

#### Returns

`Generator`\<`Promise`\<`any`>, `boolean`, `unknown`>

***

### executeCurrentSnippet()

```ts
executeCurrentSnippet(): Generator<any, boolean, unknown>;
```

Defined in: stores/Snippet/SnippetStore.ts:186

#### Returns

`Generator`\<`any`, `boolean`, `unknown`>

***

### fetchSnippets()

```ts
fetchSnippets(): Generator<Promise<
  | Map<string, Snippet>
| undefined>, void, unknown>;
```

Defined in: stores/Snippet/SnippetStore.ts:65

#### Returns

`Generator`\<`Promise`\<
\| `Map`\<`string`, [`Snippet`](https://cartavis.org/carta-frontend/api/models/classes/Snippet.md)>
\| `undefined`>, `void`, `unknown`>

***

### saveSnippet()

```ts
saveSnippet(
   name, 
   snippet, 
   isSilent?
): Generator<Promise<any>, boolean, unknown>;
```

Defined in: stores/Snippet/SnippetStore.ts:139

#### Parameters

##### name

`string`

##### snippet

[`Snippet`](https://cartavis.org/carta-frontend/api/models/classes/Snippet.md)

##### isSilent?

`boolean` = `false`

#### Returns

`Generator`\<`Promise`\<`any`>, `boolean`, `unknown`>

***

### setActiveSnippet()

```ts
setActiveSnippet(snippet, name): void;
```

Defined in: stores/Snippet/SnippetStore.ts:107

#### Parameters

##### snippet

[`Snippet`](https://cartavis.org/carta-frontend/api/models/classes/Snippet.md)

##### name

`string` | `undefined`

#### Returns

`void`

***

### setDefaultSnippets()

```ts
setDefaultSnippets(): void;
```

Defined in: stores/Snippet/SnippetStore.ts:42

#### Returns

`void`

***

### setSnippetString()

```ts
setSnippetString(val): void;
```

Defined in: stores/Snippet/SnippetStore.ts:132

#### Parameters

##### val

`string`

#### Returns

`void`

***

### snippetExists()

```ts
snippetExists(name): boolean;
```

Defined in: stores/Snippet/SnippetStore.ts:38

#### Parameters

##### name

`string`

#### Returns

`boolean`
