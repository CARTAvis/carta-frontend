> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: ScriptingService

Defined in: services/ScriptingService.ts:133

## Constructors

### Constructor

```ts
new ScriptingService(): ScriptingService;
```

#### Returns

`ScriptingService`

## Accessors

### Instance

#### Get Signature

```ts
get static Instance(): ScriptingService;
```

Defined in: services/ScriptingService.ts:136

##### Returns

`ScriptingService`

## Methods

### executeEntries()

```ts
executeEntries(executionEntries): Promise<void>;
```

Defined in: services/ScriptingService.ts:188

#### Parameters

##### executionEntries

[`ExecutionEntry`](https://cartavis.org/carta-frontend/api/services/classes/ExecutionEntry.md)\[]

#### Returns

`Promise`\<`void`>

***

### handleScriptingRequest()

```ts
handleScriptingRequest(requestMessage): Promise<IScriptingResponse>;
```

Defined in: services/ScriptingService.ts:149

#### Parameters

##### requestMessage

`IScriptingRequest`

#### Returns

`Promise`\<`IScriptingResponse`>

***

### delay()

```ts
static delay(timeout): Promise<void>;
```

Defined in: services/ScriptingService.ts:143

#### Parameters

##### timeout

`number`

#### Returns

`Promise`\<`void`>
