> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: TelemetryService

Defined in: [src/services/TelemetryService.ts:30](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/services/TelemetryService.ts#L30)

## Properties

### SERVER_URL

```ts
readonly static SERVER_URL: "https://telemetry.cartavis.org" = "https://telemetry.cartavis.org";
```

Defined in: [src/services/TelemetryService.ts:33](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/services/TelemetryService.ts#L33)

## Accessors

### decodedUserId

#### Get Signature

```ts
get decodedUserId(): string;
```

Defined in: [src/services/TelemetryService.ts:59](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/services/TelemetryService.ts#L59)

##### Returns

`string`

***

### effectiveTelemetryMode

#### Get Signature

```ts
get effectiveTelemetryMode(): TelemetryMode;
```

Defined in: [src/services/TelemetryService.ts:46](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/services/TelemetryService.ts#L46)

##### Returns

[`TelemetryMode`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/TelemetryMode.md)

***

### isConsentRequired

#### Get Signature

```ts
get isConsentRequired(): boolean;
```

Defined in: [src/services/TelemetryService.ts:54](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/services/TelemetryService.ts#L54)

##### Returns

`boolean`

***

### Instance

#### Get Signature

```ts
get static Instance(): TelemetryService;
```

Defined in: [src/services/TelemetryService.ts:39](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/services/TelemetryService.ts#L39)

##### Returns

`TelemetryService`

## Methods

### addFileCloseEntry()

```ts
addFileCloseEntry(id): Promise<void>;
```

Defined in: [src/services/TelemetryService.ts:273](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/services/TelemetryService.ts#L273)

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

Defined in: [src/services/TelemetryService.ts:268](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/services/TelemetryService.ts#L268)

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

Defined in: [src/services/TelemetryService.ts:277](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/services/TelemetryService.ts#L277)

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

Defined in: [src/services/TelemetryService.ts:294](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/services/TelemetryService.ts#L294)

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

Defined in: [src/services/TelemetryService.ts:93](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/services/TelemetryService.ts#L93)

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

Defined in: [src/services/TelemetryService.ts:250](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/services/TelemetryService.ts#L250)

#### Returns

`Promise`\<`void`>

***

### dispose()

```ts
dispose(): void;
```

Defined in: [src/services/TelemetryService.ts:88](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/services/TelemetryService.ts#L88)

#### Returns

`void`

***

### flushTelemetry()

```ts
flushTelemetry(shouldIncludeEndSession?): Promise<void>;
```

Defined in: [src/services/TelemetryService.ts:192](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/services/TelemetryService.ts#L192)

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

Defined in: [src/services/TelemetryService.ts:255](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/services/TelemetryService.ts#L255)

#### Returns

`Promise`\<`IDBPDatabase`\<`TelemetryDb`>>

***

### optIn()

```ts
optIn(mode): Promise<void>;
```

Defined in: [src/services/TelemetryService.ts:150](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/services/TelemetryService.ts#L150)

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

Defined in: [src/services/TelemetryService.ts:171](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/services/TelemetryService.ts#L171)

#### Returns

`Promise`\<`void`>
