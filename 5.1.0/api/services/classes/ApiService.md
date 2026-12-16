> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: ApiService

Defined in: services/ApiService.ts:19

## Constructors

### Constructor

```ts
new ApiService(): ApiService;
```

Defined in: services/ApiService.ts:91

#### Returns

`ApiService`

## Properties

### RuntimeConfig

```ts
static RuntimeConfig: RuntimeConfig = {};
```

Defined in: services/ApiService.ts:29

## Accessors

### accessToken

#### Get Signature

```ts
get accessToken(): string;
```

Defined in: services/ApiService.ts:73

##### Returns

`string`

***

### authenticated

#### Get Signature

```ts
get authenticated(): boolean;
```

Defined in: services/ApiService.ts:87

##### Returns

`boolean`

***

### tokenLifetime

#### Get Signature

```ts
get tokenLifetime(): number;
```

Defined in: services/ApiService.ts:77

##### Returns

`number`

***

### Instance

#### Get Signature

```ts
get static Instance(): ApiService;
```

Defined in: services/ApiService.ts:22

##### Returns

`ApiService`

## Methods

### clearLayout()

```ts
clearLayout(layoutName): Promise<any>;
```

Defined in: services/ApiService.ts:387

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

Defined in: services/ApiService.ts:300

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

Defined in: services/ApiService.ts:471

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

Defined in: services/ApiService.ts:601

#### Parameters

##### workspaceName

`string`

#### Returns

`Promise`\<`any`>

***

### getLayouts()

```ts
getLayouts(): Promise<{
}>;
```

Defined in: services/ApiService.ts:324

#### Returns

`Promise`\<\{
}>

***

### getPreferences()

```ts
getPreferences(): Promise<any>;
```

Defined in: services/ApiService.ts:166

#### Returns

`Promise`\<`any`>

***

### getSharedWorkspaceKey()

```ts
getSharedWorkspaceKey(workspaceId): Promise<string>;
```

Defined in: services/ApiService.ts:586

#### Parameters

##### workspaceId

`string`

#### Returns

`Promise`\<`string`>

***

### getSnippets()

```ts
getSnippets(): Promise<Map<string, Snippet>>;
```

Defined in: services/ApiService.ts:409

#### Returns

`Promise`\<`Map`\<`string`, [`Snippet`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Snippet.md)>>

***

### getWorkspace()

```ts
getWorkspace(name, isKey?): Promise<Workspace>;
```

Defined in: services/ApiService.ts:531

#### Parameters

##### name

`string`

##### isKey?

`boolean` = `false`

#### Returns

`Promise`\<[`Workspace`](https://cartavis.org/carta-frontend/5.1.0/api/models/interfaces/Workspace.md)>

***

### getWorkspaceList()

```ts
getWorkspaceList(): Promise<any>;
```

Defined in: services/ApiService.ts:493

#### Returns

`Promise`\<`any`>

***

### logout()

```ts
logout(): Promise<void>;
```

Defined in: services/ApiService.ts:148

#### Returns

`Promise`\<`void`>

***

### setLayout()

```ts
setLayout(layoutName, layout): Promise<boolean>;
```

Defined in: services/ApiService.ts:365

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

Defined in: services/ApiService.ts:449

#### Parameters

##### snippetName

`string`

##### snippet

[`Snippet`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Snippet.md)

#### Returns

`Promise`\<`any`>

***

### setToken()

```ts
setToken(tokenString, tokenLifetime?): boolean;
```

Defined in: services/ApiService.ts:56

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
setWorkspace(workspaceName, workspace): Promise<Workspace>;
```

Defined in: services/ApiService.ts:561

#### Parameters

##### workspaceName

`string`

##### workspace

[`Workspace`](https://cartavis.org/carta-frontend/5.1.0/api/models/interfaces/Workspace.md)

#### Returns

`Promise`\<[`Workspace`](https://cartavis.org/carta-frontend/5.1.0/api/models/interfaces/Workspace.md)>

***

### stopServer()

```ts
stopServer(): Promise<void>;
```

Defined in: services/ApiService.ts:154

#### Returns

`Promise`\<`void`>

***

### SetRuntimeConfig()

```ts
static SetRuntimeConfig(data): void;
```

Defined in: services/ApiService.ts:31

#### Parameters

##### data

`any`

#### Returns

`void`
