> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: SnippetStore

Defined in: [src/stores/Snippet/SnippetStore.ts:13](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Snippet/SnippetStore.ts#L13)

## Properties

### activeSnippet

```ts
activeSnippet: Snippet;
```

Defined in: [src/stores/Snippet/SnippetStore.ts:26](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Snippet/SnippetStore.ts#L26)

***

### activeSnippetName

```ts
activeSnippetName: string | undefined = "";
```

Defined in: [src/stores/Snippet/SnippetStore.ts:32](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Snippet/SnippetStore.ts#L32)

***

### isExecuting

```ts
isExecuting: boolean = false;
```

Defined in: [src/stores/Snippet/SnippetStore.ts:33](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Snippet/SnippetStore.ts#L33)

***

### snippets

```ts
snippets: Map<string, Snippet>;
```

Defined in: [src/stores/Snippet/SnippetStore.ts:25](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Snippet/SnippetStore.ts#L25)

***

### TOASTER_TIMEOUT

```ts
readonly static TOASTER_TIMEOUT: 1500 = 1500;
```

Defined in: [src/stores/Snippet/SnippetStore.ts:23](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Snippet/SnippetStore.ts#L23)

## Accessors

### isInputValid

#### Get Signature

```ts
get isInputValid(): boolean;
```

Defined in: [src/stores/Snippet/SnippetStore.ts:90](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Snippet/SnippetStore.ts#L90)

##### Returns

`boolean`

***

### numSavedSnippets

#### Get Signature

```ts
get numSavedSnippets(): number;
```

Defined in: [src/stores/Snippet/SnippetStore.ts:86](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Snippet/SnippetStore.ts#L86)

##### Returns

`number`

***

### Instance

#### Get Signature

```ts
get static Instance(): SnippetStore;
```

Defined in: [src/stores/Snippet/SnippetStore.ts:16](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Snippet/SnippetStore.ts#L16)

##### Returns

`SnippetStore`

## Methods

### clearActiveSnippet()

```ts
clearActiveSnippet(): void;
```

Defined in: [src/stores/Snippet/SnippetStore.ts:132](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Snippet/SnippetStore.ts#L132)

#### Returns

`void`

***

### deleteSnippet()

```ts
deleteSnippet(name, isSilent?): Generator<Promise<any>, boolean, unknown>;
```

Defined in: [src/stores/Snippet/SnippetStore.ts:178](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Snippet/SnippetStore.ts#L178)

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
executeCurrentSnippet(): Generator<Generator<any, boolean, unknown>, boolean, unknown>;
```

Defined in: [src/stores/Snippet/SnippetStore.ts:208](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Snippet/SnippetStore.ts#L208)

#### Returns

`Generator`\<`Generator`\<`any`, `boolean`, `unknown`>, `boolean`, `unknown`>

***

### executeSnippet()

```ts
executeSnippet(snippet, parameters?): Generator<any, boolean, unknown>;
```

Defined in: [src/stores/Snippet/SnippetStore.ts:229](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Snippet/SnippetStore.ts#L229)

#### Parameters

##### snippet

[`Snippet`](https://cartavis.org/carta-frontend/next/api/models/classes/Snippet.md)

##### parameters?

\{
\[`key`: `string`]: `any`;
}

#### Returns

`Generator`\<`any`, `boolean`, `unknown`>

***

### executeSnippetByName()

```ts
executeSnippetByName(name, parameters?): Generator<Generator<any, boolean, unknown>, any, unknown>;
```

Defined in: [src/stores/Snippet/SnippetStore.ts:247](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Snippet/SnippetStore.ts#L247)

#### Parameters

##### name

`string`

##### parameters?

\{
\[`key`: `string`]: `any`;
}

#### Returns

`Generator`\<`Generator`\<`any`, `boolean`, `unknown`>, `any`, `unknown`>

***

### fetchSnippets()

```ts
fetchSnippets(): Generator<Promise<
  | Map<string, Snippet>
| undefined>, void, unknown>;
```

Defined in: [src/stores/Snippet/SnippetStore.ts:68](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Snippet/SnippetStore.ts#L68)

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

Defined in: [src/stores/Snippet/SnippetStore.ts:149](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Snippet/SnippetStore.ts#L149)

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

Defined in: [src/stores/Snippet/SnippetStore.ts:117](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Snippet/SnippetStore.ts#L117)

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

Defined in: [src/stores/Snippet/SnippetStore.ts:45](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Snippet/SnippetStore.ts#L45)

#### Returns

`void`

***

### setSnippetString()

```ts
setSnippetString(val): void;
```

Defined in: [src/stores/Snippet/SnippetStore.ts:142](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Snippet/SnippetStore.ts#L142)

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

Defined in: [src/stores/Snippet/SnippetStore.ts:41](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Snippet/SnippetStore.ts#L41)

#### Parameters

##### name

`string`

#### Returns

`boolean`
