> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: ExecutionEntry

Defined in: [src/services/ScriptingService.ts:43](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/services/ScriptingService.ts#L43)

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

Defined in: [src/services/ScriptingService.ts:45](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/services/ScriptingService.ts#L45)

***

### canUseAppStoreMacro

```ts
canUseAppStoreMacro: boolean = false;
```

Defined in: [src/services/ScriptingService.ts:52](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/services/ScriptingService.ts#L52)

***

### hasResolvedUndefinedMacro

```ts
hasResolvedUndefinedMacro: boolean = false;
```

Defined in: [src/services/ScriptingService.ts:51](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/services/ScriptingService.ts#L51)

***

### isAsync

```ts
isAsync: boolean | null | undefined;
```

Defined in: [src/services/ScriptingService.ts:50](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/services/ScriptingService.ts#L50)

***

### isValid

```ts
isValid: boolean;
```

Defined in: [src/services/ScriptingService.ts:47](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/services/ScriptingService.ts#L47)

***

### parameters

```ts
parameters: any[];
```

Defined in: [src/services/ScriptingService.ts:46](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/services/ScriptingService.ts#L46)

***

### parseError

```ts
parseError: string | undefined;
```

Defined in: [src/services/ScriptingService.ts:49](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/services/ScriptingService.ts#L49)

Why the parameters could not be parsed, when the parse can say more than that they are not valid JSON

***

### target

```ts
target: string | null | undefined;
```

Defined in: [src/services/ScriptingService.ts:44](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/services/ScriptingService.ts#L44)

## Methods

### execute()

```ts
execute(): any;
```

Defined in: [src/services/ScriptingService.ts:114](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/services/ScriptingService.ts#L114)

#### Returns

`any`

***

### fromScriptingRequest()

```ts
static fromScriptingRequest(requestMessage): ExecutionEntry;
```

Defined in: [src/services/ScriptingService.ts:74](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/services/ScriptingService.ts#L74)

#### Parameters

##### requestMessage

`$Properties`

#### Returns

`ExecutionEntry`

***

### fromString()

```ts
static fromString(entryString): ExecutionEntry;
```

Defined in: [src/services/ScriptingService.ts:54](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/services/ScriptingService.ts#L54)

#### Parameters

##### entryString

`string`

#### Returns

`ExecutionEntry`

***

### parseTargetPath()

```ts
static parseTargetPath(targetString): object[];
```

Defined in: [src/services/ScriptingService.ts:133](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/services/ScriptingService.ts#L133)

Splits a target path into property names and index keys, such as `a.b[1][-2]["key"]` into
`a`, `b`, 1, -2 and "key". An index is a safe integer or a quoted string. A negative index selects a
map key such as the cursor region -1; it does not count from the end of an array.

#### Parameters

##### targetString

`string`

#### Returns

`object`\[]

#### Throws

Error if a segment of the path is not parsed completely
