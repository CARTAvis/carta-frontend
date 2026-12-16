> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: LogStore

Defined in: stores/LogStore/LogStore.ts:11

## Properties

### hiddenTags

```ts
hiddenTags: string[];
```

Defined in: stores/LogStore/LogStore.ts:22

***

### logEntries

```ts
logEntries: LogEntry[];
```

Defined in: stores/LogStore/LogStore.ts:21

***

### logLevel

```ts
logLevel: ErrorSeverity;
```

Defined in: stores/LogStore/LogStore.ts:23

***

### logLimit

```ts
readonly logLimit: 1000 = 1000;
```

Defined in: stores/LogStore/LogStore.ts:24

## Accessors

### newestMsg

#### Get Signature

```ts
get newestMsg(): string;
```

Defined in: stores/LogStore/LogStore.ts:33

##### Returns

`string`

***

### Instance

#### Get Signature

```ts
get static Instance(): LogStore;
```

Defined in: stores/LogStore/LogStore.ts:14

##### Returns

`LogStore`

## Methods

### addDebug()

```ts
addDebug(
   message, 
   tags?, 
   title?
): void;
```

Defined in: stores/LogStore/LogStore.ts:44

#### Parameters

##### message

`string`

##### tags?

`string`\[] = `[]`

##### title?

`string` = `""`

#### Returns

`void`

***

### addError()

```ts
addError(
   message, 
   tags?, 
   title?
): void;
```

Defined in: stores/LogStore/LogStore.ts:56

#### Parameters

##### message

`string`

##### tags?

`string`\[] = `[]`

##### title?

`string` = `""`

#### Returns

`void`

***

### addInfo()

```ts
addInfo(
   message, 
   tags?, 
   title?
): void;
```

Defined in: stores/LogStore/LogStore.ts:48

#### Parameters

##### message

`string`

##### tags?

`string`\[] = `[]`

##### title?

`string` = `""`

#### Returns

`void`

***

### addLog()

```ts
addLog(entry): void;
```

Defined in: stores/LogStore/LogStore.ts:37

#### Parameters

##### entry

[`LogEntry`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/LogEntry.md)

#### Returns

`void`

***

### addWarning()

```ts
addWarning(
   message, 
   tags?, 
   title?
): void;
```

Defined in: stores/LogStore/LogStore.ts:52

#### Parameters

##### message

`string`

##### tags?

`string`\[] = `[]`

##### title?

`string` = `""`

#### Returns

`void`

***

### clearLog()

```ts
clearLog(): void;
```

Defined in: stores/LogStore/LogStore.ts:72

#### Returns

`void`

***

### setLevel()

```ts
setLevel(level): void;
```

Defined in: stores/LogStore/LogStore.ts:68

#### Parameters

##### level

`ErrorSeverity`

#### Returns

`void`

***

### toggleTag()

```ts
toggleTag(tag): void;
```

Defined in: stores/LogStore/LogStore.ts:60

#### Parameters

##### tag

`string`

#### Returns

`void`
