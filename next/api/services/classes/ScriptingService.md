> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: ScriptingService

Defined in: [src/services/ScriptingService.ts:244](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/ScriptingService.ts#L244)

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

Defined in: [src/services/ScriptingService.ts:247](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/ScriptingService.ts#L247)

##### Returns

`ScriptingService`

## Methods

### executeEntries()

```ts
executeEntries(executionEntries): Promise<void>;
```

Defined in: [src/services/ScriptingService.ts:422](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/ScriptingService.ts#L422)

#### Parameters

##### executionEntries

[`ExecutionEntry`](https://cartavis.org/carta-frontend/next/api/services/classes/ExecutionEntry.md)\[]

#### Returns

`Promise`\<`void`>

***

### handleScriptingRequest()

```ts
handleScriptingRequest(requestMessage): Promise<$Properties>;
```

Defined in: [src/services/ScriptingService.ts:373](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/ScriptingService.ts#L373)

#### Parameters

##### requestMessage

`$Properties`

#### Returns

`Promise`\<`$Properties`>

***

### delay()

```ts
static delay(timeout): Promise<void>;
```

Defined in: [src/services/ScriptingService.ts:254](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/ScriptingService.ts#L254)

#### Parameters

##### timeout

`number`

#### Returns

`Promise`\<`void`>
