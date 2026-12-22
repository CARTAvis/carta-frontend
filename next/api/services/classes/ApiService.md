> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: ApiService

Defined in: [src/services/ApiService.ts:32](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/services/ApiService.ts#L32)

## Constructors

### Constructor

```ts
new ApiService(): ApiService;
```

Defined in: [src/services/ApiService.ts:130](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/services/ApiService.ts#L130)

#### Returns

`ApiService`

## Properties

### runtimeConfig

```ts
static runtimeConfig: RuntimeConfig = {};
```

Defined in: [src/services/ApiService.ts:42](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/services/ApiService.ts#L42)

## Accessors

### accessToken

#### Get Signature

```ts
get accessToken(): string | undefined;
```

Defined in: [src/services/ApiService.ts:112](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/services/ApiService.ts#L112)

##### Returns

`string` | `undefined`

***

### authenticated

#### Get Signature

```ts
get authenticated(): boolean | "" | undefined;
```

Defined in: [src/services/ApiService.ts:126](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/services/ApiService.ts#L126)

##### Returns

`boolean` | `""` | `undefined`

***

### tokenLifetime

#### Get Signature

```ts
get tokenLifetime(): number;
```

Defined in: [src/services/ApiService.ts:116](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/services/ApiService.ts#L116)

##### Returns

`number`

***

### Instance

#### Get Signature

```ts
get static Instance(): ApiService;
```

Defined in: [src/services/ApiService.ts:35](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/services/ApiService.ts#L35)

##### Returns

`ApiService`

***

### isUserDataOnServer

#### Get Signature

```ts
get static isUserDataOnServer(): boolean;
```

Defined in: [src/services/ApiService.ts:48](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/services/ApiService.ts#L48)

Whether user data goes to the server. Otherwise the frontend keeps it in the browser's local storage. A missing
`database` counts as readWrite when there is an `apiAddress`. An unknown `database` counts as none.

##### Returns

`boolean`

***

### isUserDataReadOnly

#### Get Signature

```ts
get static isUserDataReadOnly(): boolean;
```

Defined in: [src/services/ApiService.ts:54](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/services/ApiService.ts#L54)

Whether the server stores user data but does not accept changes to it. The browser's local storage always accepts them.

##### Returns

`boolean`

## Methods

### clearLayout()

```ts
clearLayout(layoutName): Promise<any>;
```

Defined in: [src/services/ApiService.ts:501](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/services/ApiService.ts#L501)

#### Parameters

##### layoutName

`string`

#### Returns

`Promise`\<`any`>

***

### clearPreferences()

```ts
clearPreferences(keys): Promise<any>;
```

Defined in: [src/services/ApiService.ts:407](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/services/ApiService.ts#L407)

#### Parameters

##### keys

`string`\[]

#### Returns

`Promise`\<`any`>

***

### clearSnippet()

```ts
clearSnippet(snippetName): Promise<any>;
```

Defined in: [src/services/ApiService.ts:592](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/services/ApiService.ts#L592)

#### Parameters

##### snippetName

`string`

#### Returns

`Promise`\<`any`>

***

### clearWorkspace()

```ts
clearWorkspace(workspaceName): Promise<any>;
```

Defined in: [src/services/ApiService.ts:789](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/services/ApiService.ts#L789)

#### Parameters

##### workspaceName

`string`

#### Returns

`Promise`\<`any`>

***

### dispose()

```ts
dispose(): void;
```

Defined in: [src/services/ApiService.ts:155](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/services/ApiService.ts#L155)

#### Returns

`void`

***

### getLayouts()

```ts
getLayouts(): Promise<
  | {
}
| undefined>;
```

Defined in: [src/services/ApiService.ts:432](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/services/ApiService.ts#L432)

#### Returns

`Promise`\<
\| \{
}
\| `undefined`>

***

### getPreferences()

```ts
getPreferences(): Promise<any>;
```

Defined in: [src/services/ApiService.ts:213](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/services/ApiService.ts#L213)

#### Returns

`Promise`\<`any`>

***

### getSharedWorkspaceKey()

```ts
getSharedWorkspaceKey(workspaceId): Promise<string | undefined>;
```

Defined in: [src/services/ApiService.ts:774](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/services/ApiService.ts#L774)

#### Parameters

##### workspaceId

`string`

#### Returns

`Promise`\<`string` | `undefined`>

***

### getSnippets()

```ts
getSnippets(): Promise<
  | Map<string, Snippet>
| undefined>;
```

Defined in: [src/services/ApiService.ts:524](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/services/ApiService.ts#L524)

#### Returns

`Promise`\<
\| `Map`\<`string`, [`Snippet`](https://cartavis.org/carta-frontend/next/api/models/classes/Snippet.md)>
\| `undefined`>

***

### getStoredWorkspace()

```ts
getStoredWorkspace(name): Promise<Workspace | undefined>;
```

Defined in: [src/services/ApiService.ts:698](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/services/ApiService.ts#L698)

Returns a workspace as it is stored, not upgraded to the form that a restore reads. When a
caller changes it and writes it back, the write changes only what the caller changed.
Returns undefined when the server answers with a workspace of another name.

#### Parameters

##### name

`string`

#### Returns

`Promise`\<[`Workspace`](https://cartavis.org/carta-frontend/next/api/models/interfaces/Workspace.md) | `undefined`>

***

### getWorkspace()

```ts
getWorkspace(name, isKey?): Promise<Workspace | undefined>;
```

Defined in: [src/services/ApiService.ts:665](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/services/ApiService.ts#L665)

Reads a workspace and upgrades it to the form that a restore reads. Returns undefined when the
workspace cannot be read or is not valid.

#### Parameters

##### name

`string`

##### isKey?

`boolean` = `false`

#### Returns

`Promise`\<[`Workspace`](https://cartavis.org/carta-frontend/next/api/models/interfaces/Workspace.md) | `undefined`>

#### Throws

A `NewerWorkspaceError` when the workspace is not valid and a newer version of CARTA
saved it.

***

### getWorkspaceList()

```ts
getWorkspaceList(): Promise<any>;
```

Defined in: [src/services/ApiService.ts:615](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/services/ApiService.ts#L615)

#### Returns

`Promise`\<`any`>

***

### logout()

```ts
logout(): Promise<void>;
```

Defined in: [src/services/ApiService.ts:194](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/services/ApiService.ts#L194)

#### Returns

`Promise`\<`void`>

***

### setLayout()

```ts
setLayout(layoutName, layout): Promise<boolean>;
```

Defined in: [src/services/ApiService.ts:473](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/services/ApiService.ts#L473)

#### Parameters

##### layoutName

`string`

##### layout

`any`

#### Returns

`Promise`\<`boolean`>

***

### setPreference()

```ts
setPreference(key, value): Promise<any>;
```

Defined in: [src/services/ApiService.ts:354](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/services/ApiService.ts#L354)

#### Parameters

##### key

`string`

##### value

`any`

#### Returns

`Promise`\<`any`>

***

### setPreferences()

```ts
setPreferences(preferences): Promise<any>;
```

Defined in: [src/services/ApiService.ts:360](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/services/ApiService.ts#L360)

#### Parameters

##### preferences

`any`

#### Returns

`Promise`\<`any`>

***

### setSnippet()

```ts
setSnippet(snippetName, snippet): Promise<any>;
```

Defined in: [src/services/ApiService.ts:564](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/services/ApiService.ts#L564)

#### Parameters

##### snippetName

`string`

##### snippet

[`Snippet`](https://cartavis.org/carta-frontend/next/api/models/classes/Snippet.md)

#### Returns

`Promise`\<`any`>

***

### setToken()

```ts
setToken(tokenString, tokenLifetime?): boolean;
```

Defined in: [src/services/ApiService.ts:95](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/services/ApiService.ts#L95)

#### Parameters

##### tokenString

`string`

##### tokenLifetime?

`number` = `Number.MAX_VALUE`

#### Returns

`boolean`

***

### setWorkspace()

```ts
setWorkspace(workspaceName, workspace): Promise<Workspace | undefined>;
```

Defined in: [src/services/ApiService.ts:717](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/services/ApiService.ts#L717)

#### Parameters

##### workspaceName

`string`

##### workspace

[`Workspace`](https://cartavis.org/carta-frontend/next/api/models/interfaces/Workspace.md)

#### Returns

`Promise`\<[`Workspace`](https://cartavis.org/carta-frontend/next/api/models/interfaces/Workspace.md) | `undefined`>

***

### stopServer()

```ts
stopServer(): Promise<void>;
```

Defined in: [src/services/ApiService.ts:201](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/services/ApiService.ts#L201)

#### Returns

`Promise`\<`void`>

***

### setRuntimeConfig()

```ts
static setRuntimeConfig(data): void;
```

Defined in: [src/services/ApiService.ts:69](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/services/ApiService.ts#L69)

#### Parameters

##### data

`any`

#### Returns

`void`
