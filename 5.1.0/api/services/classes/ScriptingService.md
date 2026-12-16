> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: ScriptingService

Defined in: services/ScriptingService.ts:130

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

Defined in: services/ScriptingService.ts:133

##### Returns

`ScriptingService`

## Methods

### executeEntries()

```ts
executeEntries(executionEntries): Promise<void>;
```

Defined in: services/ScriptingService.ts:185

#### Parameters

##### executionEntries

[`ExecutionEntry`](https://cartavis.org/carta-frontend/5.1.0/api/services/classes/ExecutionEntry.md)\[]

#### Returns

`Promise`\<`void`>

***

### handleScriptingRequest()

```ts
handleScriptingRequest(requestMessage): Promise<IScriptingResponse>;
```

Defined in: services/ScriptingService.ts:146

#### Parameters

##### requestMessage

`IScriptingRequest`

#### Returns

`Promise`\<`IScriptingResponse`>

***

### Delay()

```ts
static Delay(timeout): Promise<void>;
```

Defined in: services/ScriptingService.ts:140

#### Parameters

##### timeout

`number`

#### Returns

`Promise`\<`void`>
