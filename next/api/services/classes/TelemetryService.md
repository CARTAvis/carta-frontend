> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: TelemetryService

Defined in: [src/services/TelemetryService.ts:30](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/services/TelemetryService.ts#L30)

## Properties

### SERVER_URL

```ts
readonly static SERVER_URL: "https://telemetry.cartavis.org" = "https://telemetry.cartavis.org";
```

Defined in: [src/services/TelemetryService.ts:33](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/services/TelemetryService.ts#L33)

## Accessors

### decodedUserId

#### Get Signature

```ts
get decodedUserId(): string;
```

Defined in: [src/services/TelemetryService.ts:59](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/services/TelemetryService.ts#L59)

##### Returns

`string`

***

### effectiveTelemetryMode

#### Get Signature

```ts
get effectiveTelemetryMode(): TelemetryMode;
```

Defined in: [src/services/TelemetryService.ts:46](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/services/TelemetryService.ts#L46)

##### Returns

[`TelemetryMode`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/TelemetryMode.md)

***

### isConsentRequired

#### Get Signature

```ts
get isConsentRequired(): boolean;
```

Defined in: [src/services/TelemetryService.ts:54](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/services/TelemetryService.ts#L54)

##### Returns

`boolean`

***

### Instance

#### Get Signature

```ts
get static Instance(): TelemetryService;
```

Defined in: [src/services/TelemetryService.ts:39](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/services/TelemetryService.ts#L39)

##### Returns

`TelemetryService`

## Methods

### addFileCloseEntry()

```ts
addFileCloseEntry(id): Promise<void>;
```

Defined in: [src/services/TelemetryService.ts:262](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/services/TelemetryService.ts#L262)

#### Parameters

##### id

`number`

#### Returns

`Promise`\<`void`>

***

### addFileOpenEntry()

```ts
addFileOpenEntry(
   id, 
   type, 
   width, 
   height, 
   depth, 
   stokes, 
   isGenerated
): Promise<void>;
```

Defined in: [src/services/TelemetryService.ts:257](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/services/TelemetryService.ts#L257)

#### Parameters

##### id

`number`

##### type

`FileType`

##### width

`number`

##### height

`number`

##### depth

`number`

##### stokes

`number`

##### isGenerated

`boolean`

#### Returns

`Promise`\<`void`>

***

### addSpectralProfileEntry()

```ts
addSpectralProfileEntry(
   profileLength, 
   regionType, 
   regionId, 
   width, 
   height, 
   depth
): void;
```

Defined in: [src/services/TelemetryService.ts:266](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/services/TelemetryService.ts#L266)

#### Parameters

##### profileLength

`number`

##### regionType

`RegionType`

##### regionId

`number`

##### width

`number`

##### height

`number`

##### depth

`number`

#### Returns

`void`

***

### addTelemetryEntry()

```ts
addTelemetryEntry(
   action, 
   details?, 
   id?
): Promise<void>;
```

Defined in: [src/services/TelemetryService.ts:283](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/services/TelemetryService.ts#L283)

#### Parameters

##### action

[`TelemetryAction`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/TelemetryAction.md)

##### details?

`object`

##### id?

`string`

#### Returns

`Promise`\<`void`>

***

### checkAndGenerateId()

```ts
checkAndGenerateId(shouldFlush?, shouldForceNewId?): Generator<any, boolean, unknown>;
```

Defined in: [src/services/TelemetryService.ts:95](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/services/TelemetryService.ts#L95)

#### Parameters

##### shouldFlush?

`boolean` = `false`

##### shouldForceNewId?

`boolean` = `false`

#### Returns

`Generator`\<`any`, `boolean`, `unknown`>

***

### clearTelemetry()

```ts
clearTelemetry(): Promise<void>;
```

Defined in: [src/services/TelemetryService.ts:239](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/services/TelemetryService.ts#L239)

#### Returns

`Promise`\<`void`>

***

### dispose()

```ts
dispose(): void;
```

Defined in: [src/services/TelemetryService.ts:89](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/services/TelemetryService.ts#L89)

#### Returns

`void`

***

### flushTelemetry()

```ts
flushTelemetry(shouldIncludeEndSession?): Promise<void>;
```

Defined in: [src/services/TelemetryService.ts:194](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/services/TelemetryService.ts#L194)

#### Parameters

##### shouldIncludeEndSession?

`boolean` = `false`

#### Returns

`Promise`\<`void`>

***

### getDb()

```ts
getDb(): Promise<IDBPDatabase<TelemetryDb>>;
```

Defined in: [src/services/TelemetryService.ts:244](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/services/TelemetryService.ts#L244)

#### Returns

`Promise`\<`IDBPDatabase`\<`TelemetryDb`>>

***

### optIn()

```ts
optIn(mode): Promise<void>;
```

Defined in: [src/services/TelemetryService.ts:152](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/services/TelemetryService.ts#L152)

#### Parameters

##### mode

[`TelemetryMode`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/TelemetryMode.md)

#### Returns

`Promise`\<`void`>

***

### optOut()

```ts
optOut(): Promise<void>;
```

Defined in: [src/services/TelemetryService.ts:173](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/services/TelemetryService.ts#L173)

#### Returns

`Promise`\<`void`>
