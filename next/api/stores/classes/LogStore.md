> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: LogStore

Defined in: [src/stores/LogStore/LogStore.ts:11](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/LogStore/LogStore.ts#L11)

## Properties

### hiddenTags

```ts
hiddenTags: string[] = [];
```

Defined in: [src/stores/LogStore/LogStore.ts:22](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/LogStore/LogStore.ts#L22)

***

### logEntries

```ts
logEntries: LogEntry[] = [];
```

Defined in: [src/stores/LogStore/LogStore.ts:21](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/LogStore/LogStore.ts#L21)

***

### logLevel

```ts
logLevel: ErrorSeverity = CARTA.ErrorSeverity.INFO;
```

Defined in: [src/stores/LogStore/LogStore.ts:23](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/LogStore/LogStore.ts#L23)

***

### logLimit

```ts
readonly logLimit: 1000 = 1000;
```

Defined in: [src/stores/LogStore/LogStore.ts:24](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/LogStore/LogStore.ts#L24)

## Accessors

### newestMsg

#### Get Signature

```ts
get newestMsg(): string;
```

Defined in: [src/stores/LogStore/LogStore.ts:30](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/LogStore/LogStore.ts#L30)

##### Returns

`string`

***

### Instance

#### Get Signature

```ts
get static Instance(): LogStore;
```

Defined in: [src/stores/LogStore/LogStore.ts:14](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/LogStore/LogStore.ts#L14)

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

Defined in: [src/stores/LogStore/LogStore.ts:41](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/LogStore/LogStore.ts#L41)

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

Defined in: [src/stores/LogStore/LogStore.ts:53](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/LogStore/LogStore.ts#L53)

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

Defined in: [src/stores/LogStore/LogStore.ts:45](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/LogStore/LogStore.ts#L45)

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

Defined in: [src/stores/LogStore/LogStore.ts:34](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/LogStore/LogStore.ts#L34)

#### Parameters

##### entry

[`LogEntry`](https://cartavis.org/carta-frontend/next/api/stores/classes/LogEntry.md)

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

Defined in: [src/stores/LogStore/LogStore.ts:49](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/LogStore/LogStore.ts#L49)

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

Defined in: [src/stores/LogStore/LogStore.ts:73](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/LogStore/LogStore.ts#L73)

#### Returns

`void`

***

### setHiddenTags()

```ts
setHiddenTags(tags): void;
```

Defined in: [src/stores/LogStore/LogStore.ts:65](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/LogStore/LogStore.ts#L65)

#### Parameters

##### tags

`string`\[]

#### Returns

`void`

***

### setLevel()

```ts
setLevel(level): void;
```

Defined in: [src/stores/LogStore/LogStore.ts:69](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/LogStore/LogStore.ts#L69)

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

Defined in: [src/stores/LogStore/LogStore.ts:57](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/LogStore/LogStore.ts#L57)

#### Parameters

##### tag

`string`

#### Returns

`void`
