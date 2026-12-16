> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: ExecutionEntry

Defined in: services/ScriptingService.ts:7

## Constructors

### Constructor

```ts
new ExecutionEntry(): ExecutionEntry;
```

#### Returns

`ExecutionEntry`

## Properties

### action

```ts
action: string | null | undefined;
```

Defined in: services/ScriptingService.ts:9

***

### isAsync

```ts
isAsync: boolean | null | undefined;
```

Defined in: services/ScriptingService.ts:12

***

### isValid

```ts
isValid: boolean;
```

Defined in: services/ScriptingService.ts:11

***

### parameters

```ts
parameters: any[];
```

Defined in: services/ScriptingService.ts:10

***

### target

```ts
target: string | null | undefined;
```

Defined in: services/ScriptingService.ts:8

## Methods

### execute()

```ts
execute(): Promise<any>;
```

Defined in: services/ScriptingService.ts:63

#### Returns

`Promise`\<`any`>

***

### fromScriptingRequest()

```ts
static fromScriptingRequest(requestMessage): ExecutionEntry;
```

Defined in: services/ScriptingService.ts:34

#### Parameters

##### requestMessage

`IScriptingRequest`

#### Returns

`ExecutionEntry`

***

### fromString()

```ts
static fromString(entryString): ExecutionEntry;
```

Defined in: services/ScriptingService.ts:14

#### Parameters

##### entryString

`string`

#### Returns

`ExecutionEntry`
