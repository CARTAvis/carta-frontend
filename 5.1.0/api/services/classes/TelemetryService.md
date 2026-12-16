> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: TelemetryService

Defined in: services/TelemetryService.ts:49

## Properties

### ServerUrl

```ts
readonly static ServerUrl: "https://telemetry.cartavis.org" = "https://telemetry.cartavis.org";
```

Defined in: services/TelemetryService.ts:52

## Accessors

### consentRequired

#### Get Signature

```ts
get consentRequired(): boolean;
```

Defined in: services/TelemetryService.ts:73

##### Returns

`boolean`

***

### decodedUserId

#### Get Signature

```ts
get decodedUserId(): string;
```

Defined in: services/TelemetryService.ts:78

##### Returns

`string`

***

### effectiveTelemetryMode

#### Get Signature

```ts
get effectiveTelemetryMode(): TelemetryMode;
```

Defined in: services/TelemetryService.ts:65

##### Returns

[`TelemetryMode`](https://cartavis.org/carta-frontend/5.1.0/api/services/enumerations/TelemetryMode.md)

***

### Instance

#### Get Signature

```ts
get static Instance(): TelemetryService;
```

Defined in: services/TelemetryService.ts:58

##### Returns

`TelemetryService`

## Methods

### addFileCloseEntry()

```ts
addFileCloseEntry(id): Promise<void>;
```

Defined in: services/TelemetryService.ts:266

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
   generated
): Promise<void>;
```

Defined in: services/TelemetryService.ts:261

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

##### generated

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

Defined in: services/TelemetryService.ts:270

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

Defined in: services/TelemetryService.ts:287

#### Parameters

##### action

[`TelemetryAction`](https://cartavis.org/carta-frontend/5.1.0/api/services/enumerations/TelemetryAction.md)

##### details?

`object`

##### id?

`string`

#### Returns

`Promise`\<`void`>

***

### checkAndGenerateId()

```ts
checkAndGenerateId(flush?, forceNewId?): Generator<any, boolean, unknown>;
```

Defined in: services/TelemetryService.ts:104

#### Parameters

##### flush?

`boolean` = `false`

##### forceNewId?

`boolean` = `false`

#### Returns

`Generator`\<`any`, `boolean`, `unknown`>

***

### clearTelemetry()

```ts
clearTelemetry(): Promise<void>;
```

Defined in: services/TelemetryService.ts:243

#### Returns

`Promise`\<`void`>

***

### flushTelemetry()

```ts
flushTelemetry(includeEndSession?): Promise<void>;
```

Defined in: services/TelemetryService.ts:199

#### Parameters

##### includeEndSession?

`boolean` = `false`

#### Returns

`Promise`\<`void`>

***

### getDb()

```ts
getDb(): Promise<IDBPDatabase<TelemetryDb>>;
```

Defined in: services/TelemetryService.ts:248

#### Returns

`Promise`\<`IDBPDatabase`\<`TelemetryDb`>>

***

### optIn()

```ts
optIn(mode): Promise<void>;
```

Defined in: services/TelemetryService.ts:159

#### Parameters

##### mode

[`TelemetryMode`](https://cartavis.org/carta-frontend/5.1.0/api/services/enumerations/TelemetryMode.md)

#### Returns

`Promise`\<`void`>

***

### optOut()

```ts
optOut(): Promise<void>;
```

Defined in: services/TelemetryService.ts:179

#### Returns

`Promise`\<`void`>
