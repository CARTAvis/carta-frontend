> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: TelemetryService

Defined in: services/TelemetryService.ts:30

## Properties

### SERVER_URL

```ts
readonly static SERVER_URL: "https://telemetry.cartavis.org" = "https://telemetry.cartavis.org";
```

Defined in: services/TelemetryService.ts:33

## Accessors

### decodedUserId

#### Get Signature

```ts
get decodedUserId(): string;
```

Defined in: services/TelemetryService.ts:59

##### Returns

`string`

***

### effectiveTelemetryMode

#### Get Signature

```ts
get effectiveTelemetryMode(): TelemetryMode;
```

Defined in: services/TelemetryService.ts:46

##### Returns

[`TelemetryMode`](https://cartavis.org/carta-frontend/api/enums/enumerations/TelemetryMode.md)

***

### isConsentRequired

#### Get Signature

```ts
get isConsentRequired(): boolean;
```

Defined in: services/TelemetryService.ts:54

##### Returns

`boolean`

***

### Instance

#### Get Signature

```ts
get static Instance(): TelemetryService;
```

Defined in: services/TelemetryService.ts:39

##### Returns

`TelemetryService`

## Methods

### addFileCloseEntry()

```ts
addFileCloseEntry(id): Promise<void>;
```

Defined in: services/TelemetryService.ts:260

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

Defined in: services/TelemetryService.ts:255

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

Defined in: services/TelemetryService.ts:264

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

Defined in: services/TelemetryService.ts:281

#### Parameters

##### action

[`TelemetryAction`](https://cartavis.org/carta-frontend/api/enums/enumerations/TelemetryAction.md)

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

Defined in: services/TelemetryService.ts:93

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

Defined in: services/TelemetryService.ts:237

#### Returns

`Promise`\<`void`>

***

### dispose()

```ts
dispose(): void;
```

Defined in: services/TelemetryService.ts:87

#### Returns

`void`

***

### flushTelemetry()

```ts
flushTelemetry(shouldIncludeEndSession?): Promise<void>;
```

Defined in: services/TelemetryService.ts:192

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

Defined in: services/TelemetryService.ts:242

#### Returns

`Promise`\<`IDBPDatabase`\<`TelemetryDb`>>

***

### optIn()

```ts
optIn(mode): Promise<void>;
```

Defined in: services/TelemetryService.ts:150

#### Parameters

##### mode

[`TelemetryMode`](https://cartavis.org/carta-frontend/api/enums/enumerations/TelemetryMode.md)

#### Returns

`Promise`\<`void`>

***

### optOut()

```ts
optOut(): Promise<void>;
```

Defined in: services/TelemetryService.ts:171

#### Returns

`Promise`\<`void`>
