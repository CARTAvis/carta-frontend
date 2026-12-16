> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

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
action: string;
```

Defined in: services/ScriptingService.ts:9

***

### async

```ts
async: boolean;
```

Defined in: services/ScriptingService.ts:12

***

### parameters

```ts
parameters: any[];
```

Defined in: services/ScriptingService.ts:10

***

### target

```ts
target: string;
```

Defined in: services/ScriptingService.ts:8

***

### valid

```ts
valid: boolean;
```

Defined in: services/ScriptingService.ts:11

## Methods

### execute()

```ts
execute(): Promise<any>;
```

Defined in: services/ScriptingService.ts:63

#### Returns

`Promise`\<`any`>

***

### FromScriptingRequest()

```ts
static FromScriptingRequest(requestMessage): ExecutionEntry;
```

Defined in: services/ScriptingService.ts:34

#### Parameters

##### requestMessage

`IScriptingRequest`

#### Returns

`ExecutionEntry`

***

### FromString()

```ts
static FromString(entryString): ExecutionEntry;
```

Defined in: services/ScriptingService.ts:14

#### Parameters

##### entryString

`string`

#### Returns

`ExecutionEntry`
