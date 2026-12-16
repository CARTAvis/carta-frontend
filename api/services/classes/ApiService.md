> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: ApiService

Defined in: services/ApiService.ts:22

## Constructors

### Constructor

```ts
new ApiService(): ApiService;
```

Defined in: services/ApiService.ts:94

#### Returns

`ApiService`

## Properties

### runtimeConfig

```ts
static runtimeConfig: RuntimeConfig = {};
```

Defined in: services/ApiService.ts:32

## Accessors

### accessToken

#### Get Signature

```ts
get accessToken(): string | undefined;
```

Defined in: services/ApiService.ts:76

##### Returns

`string` | `undefined`

***

### authenticated

#### Get Signature

```ts
get authenticated(): boolean | "" | undefined;
```

Defined in: services/ApiService.ts:90

##### Returns

`boolean` | `""` | `undefined`

***

### tokenLifetime

#### Get Signature

```ts
get tokenLifetime(): number;
```

Defined in: services/ApiService.ts:80

##### Returns

`number`

***

### Instance

#### Get Signature

```ts
get static Instance(): ApiService;
```

Defined in: services/ApiService.ts:25

##### Returns

`ApiService`

## Methods

### clearLayout()

```ts
clearLayout(layoutName): Promise<any>;
```

Defined in: services/ApiService.ts:390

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

Defined in: services/ApiService.ts:301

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

Defined in: services/ApiService.ts:476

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

Defined in: services/ApiService.ts:608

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

Defined in: services/ApiService.ts:119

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

Defined in: services/ApiService.ts:326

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

Defined in: services/ApiService.ts:177

#### Returns

`Promise`\<`any`>

***

### getSharedWorkspaceKey()

```ts
getSharedWorkspaceKey(workspaceId): Promise<string | undefined>;
```

Defined in: services/ApiService.ts:593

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

Defined in: services/ApiService.ts:413

#### Returns

`Promise`\<
\| `Map`\<`string`, [`Snippet`](https://cartavis.org/carta-frontend/api/models/classes/Snippet.md)>
\| `undefined`>

***

### getWorkspace()

```ts
getWorkspace(name, isKey?): Promise<Workspace | undefined>;
```

Defined in: services/ApiService.ts:537

#### Parameters

##### name

`string`

##### isKey?

`boolean` = `false`

#### Returns

`Promise`\<[`Workspace`](https://cartavis.org/carta-frontend/api/models/interfaces/Workspace.md) | `undefined`>

***

### getWorkspaceList()

```ts
getWorkspaceList(): Promise<any>;
```

Defined in: services/ApiService.ts:499

#### Returns

`Promise`\<`any`>

***

### logout()

```ts
logout(): Promise<void>;
```

Defined in: services/ApiService.ts:158

#### Returns

`Promise`\<`void`>

***

### setLayout()

```ts
setLayout(layoutName, layout): Promise<boolean>;
```

Defined in: services/ApiService.ts:367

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

Defined in: services/ApiService.ts:264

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

Defined in: services/ApiService.ts:270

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

Defined in: services/ApiService.ts:453

#### Parameters

##### snippetName

`string`

##### snippet

[`Snippet`](https://cartavis.org/carta-frontend/api/models/classes/Snippet.md)

#### Returns

`Promise`\<`any`>

***

### setToken()

```ts
setToken(tokenString, tokenLifetime?): boolean;
```

Defined in: services/ApiService.ts:59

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

Defined in: services/ApiService.ts:567

#### Parameters

##### workspaceName

`string`

##### workspace

[`Workspace`](https://cartavis.org/carta-frontend/api/models/interfaces/Workspace.md)

#### Returns

`Promise`\<[`Workspace`](https://cartavis.org/carta-frontend/api/models/interfaces/Workspace.md) | `undefined`>

***

### stopServer()

```ts
stopServer(): Promise<void>;
```

Defined in: services/ApiService.ts:165

#### Returns

`Promise`\<`void`>

***

### setRuntimeConfig()

```ts
static setRuntimeConfig(data): void;
```

Defined in: services/ApiService.ts:34

#### Parameters

##### data

`any`

#### Returns

`void`
