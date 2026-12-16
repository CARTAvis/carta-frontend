> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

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
activeSnippetName: string;
```

Defined in: stores/Snippet/SnippetStore.ts:24

***

### isExecuting

```ts
isExecuting: boolean;
```

Defined in: stores/Snippet/SnippetStore.ts:25

***

### snippets

```ts
snippets: Map<string, Snippet>;
```

Defined in: stores/Snippet/SnippetStore.ts:22

***

### ToasterTimeout

```ts
readonly static ToasterTimeout: 1500 = 1500;
```

Defined in: stores/Snippet/SnippetStore.ts:20

## Accessors

### numSavedSnippets

#### Get Signature

```ts
get numSavedSnippets(): number;
```

Defined in: stores/Snippet/SnippetStore.ts:79

##### Returns

`number`

***

### validInput

#### Get Signature

```ts
get validInput(): boolean;
```

Defined in: stores/Snippet/SnippetStore.ts:83

##### Returns

`boolean`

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

Defined in: stores/Snippet/SnippetStore.ts:117

#### Returns

`void`

***

### deleteSnippet()

```ts
deleteSnippet(name, silent?): Generator<Promise<any>, boolean, unknown>;
```

Defined in: stores/Snippet/SnippetStore.ts:155

#### Parameters

##### name

`string`

##### silent?

`boolean` = `false`

#### Returns

`Generator`\<`Promise`\<`any`>, `boolean`, `unknown`>

***

### executeCurrentSnippet()

```ts
executeCurrentSnippet(): Generator<any, boolean, unknown>;
```

Defined in: stores/Snippet/SnippetStore.ts:179

#### Returns

`Generator`\<`any`, `boolean`, `unknown`>

***

### fetchSnippets()

```ts
fetchSnippets(): Generator<Promise<Map<string, Snippet>>, void, unknown>;
```

Defined in: stores/Snippet/SnippetStore.ts:61

#### Returns

`Generator`\<`Promise`\<`Map`\<`string`, [`Snippet`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Snippet.md)>>, `void`, `unknown`>

***

### saveSnippet()

```ts
saveSnippet(
   name, 
   snippet, 
   silent?
): Generator<Promise<any>, boolean, unknown>;
```

Defined in: stores/Snippet/SnippetStore.ts:134

#### Parameters

##### name

`string`

##### snippet

[`Snippet`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Snippet.md)

##### silent?

`boolean` = `false`

#### Returns

`Generator`\<`Promise`\<`any`>, `boolean`, `unknown`>

***

### setActiveSnippet()

```ts
setActiveSnippet(snippet, name): void;
```

Defined in: stores/Snippet/SnippetStore.ts:102

#### Parameters

##### snippet

[`Snippet`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Snippet.md)

##### name

`string`

#### Returns

`void`

***

### setDefaultSnippets()

```ts
setDefaultSnippets(): void;
```

Defined in: stores/Snippet/SnippetStore.ts:38

#### Returns

`void`

***

### setSnippetString()

```ts
setSnippetString(val): void;
```

Defined in: stores/Snippet/SnippetStore.ts:127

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

Defined in: stores/Snippet/SnippetStore.ts:34

#### Parameters

##### name

`string`

#### Returns

`boolean`
