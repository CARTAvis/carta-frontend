> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: SnippetStore

Defined in: [src/stores/Snippet/SnippetStore.ts:10](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Snippet/SnippetStore.ts#L10)

## Properties

### activeSnippet

```ts
activeSnippet: Snippet;
```

Defined in: [src/stores/Snippet/SnippetStore.ts:23](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Snippet/SnippetStore.ts#L23)

***

### activeSnippetName

```ts
activeSnippetName: string | undefined = "";
```

Defined in: [src/stores/Snippet/SnippetStore.ts:29](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Snippet/SnippetStore.ts#L29)

***

### isExecuting

```ts
isExecuting: boolean = false;
```

Defined in: [src/stores/Snippet/SnippetStore.ts:30](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Snippet/SnippetStore.ts#L30)

***

### snippets

```ts
snippets: Map<string, Snippet>;
```

Defined in: [src/stores/Snippet/SnippetStore.ts:22](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Snippet/SnippetStore.ts#L22)

***

### TOASTER_TIMEOUT

```ts
readonly static TOASTER_TIMEOUT: 1500 = 1500;
```

Defined in: [src/stores/Snippet/SnippetStore.ts:20](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Snippet/SnippetStore.ts#L20)

## Accessors

### isInputValid

#### Get Signature

```ts
get isInputValid(): boolean;
```

Defined in: [src/stores/Snippet/SnippetStore.ts:87](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Snippet/SnippetStore.ts#L87)

##### Returns

`boolean`

***

### numSavedSnippets

#### Get Signature

```ts
get numSavedSnippets(): number;
```

Defined in: [src/stores/Snippet/SnippetStore.ts:83](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Snippet/SnippetStore.ts#L83)

##### Returns

`number`

***

### Instance

#### Get Signature

```ts
get static Instance(): SnippetStore;
```

Defined in: [src/stores/Snippet/SnippetStore.ts:13](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Snippet/SnippetStore.ts#L13)

##### Returns

`SnippetStore`

## Methods

### clearActiveSnippet()

```ts
clearActiveSnippet(): void;
```

Defined in: [src/stores/Snippet/SnippetStore.ts:122](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Snippet/SnippetStore.ts#L122)

#### Returns

`void`

***

### deleteSnippet()

```ts
deleteSnippet(name, isSilent?): Generator<Promise<any>, boolean, unknown>;
```

Defined in: [src/stores/Snippet/SnippetStore.ts:168](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Snippet/SnippetStore.ts#L168)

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

Defined in: [src/stores/Snippet/SnippetStore.ts:193](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Snippet/SnippetStore.ts#L193)

#### Returns

`Generator`\<`any`, `boolean`, `unknown`>

***

### fetchSnippets()

```ts
fetchSnippets(): Generator<Promise<
  | Map<string, Snippet>
| undefined>, void, unknown>;
```

Defined in: [src/stores/Snippet/SnippetStore.ts:65](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Snippet/SnippetStore.ts#L65)

#### Returns

`Generator`\<`Promise`\<
\| `Map`\<`string`, [`Snippet`](https://cartavis.org/carta-frontend/next/api/models/classes/Snippet.md)>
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

Defined in: [src/stores/Snippet/SnippetStore.ts:139](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Snippet/SnippetStore.ts#L139)

#### Parameters

##### name

`string`

##### snippet

[`Snippet`](https://cartavis.org/carta-frontend/next/api/models/classes/Snippet.md)

##### isSilent?

`boolean` = `false`

#### Returns

`Generator`\<`Promise`\<`any`>, `boolean`, `unknown`>

***

### setActiveSnippet()

```ts
setActiveSnippet(snippet, name): void;
```

Defined in: [src/stores/Snippet/SnippetStore.ts:107](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Snippet/SnippetStore.ts#L107)

#### Parameters

##### snippet

[`Snippet`](https://cartavis.org/carta-frontend/next/api/models/classes/Snippet.md)

##### name

`string` | `undefined`

#### Returns

`void`

***

### setDefaultSnippets()

```ts
setDefaultSnippets(): void;
```

Defined in: [src/stores/Snippet/SnippetStore.ts:42](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Snippet/SnippetStore.ts#L42)

#### Returns

`void`

***

### setSnippetString()

```ts
setSnippetString(val): void;
```

Defined in: [src/stores/Snippet/SnippetStore.ts:132](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Snippet/SnippetStore.ts#L132)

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

Defined in: [src/stores/Snippet/SnippetStore.ts:38](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Snippet/SnippetStore.ts#L38)

#### Parameters

##### name

`string`

#### Returns

`boolean`
