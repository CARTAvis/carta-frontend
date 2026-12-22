> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: MirrorSiteStore

Defined in: [src/stores/CatalogOnlineQuery/MirrorSiteStore.ts:15](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/CatalogOnlineQuery/MirrorSiteStore.ts#L15)

## Constructors

### Constructor

```ts
new MirrorSiteStore(): MirrorSiteStore;
```

Defined in: [src/stores/CatalogOnlineQuery/MirrorSiteStore.ts:27](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/CatalogOnlineQuery/MirrorSiteStore.ts#L27)

#### Returns

`MirrorSiteStore`

## Accessors

### Instance

#### Get Signature

```ts
get static Instance(): MirrorSiteStore;
```

Defined in: [src/stores/CatalogOnlineQuery/MirrorSiteStore.ts:20](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/CatalogOnlineQuery/MirrorSiteStore.ts#L20)

##### Returns

`MirrorSiteStore`

## Methods

### clearActiveMirrors()

```ts
clearActiveMirrors(): void;
```

Defined in: [src/stores/CatalogOnlineQuery/MirrorSiteStore.ts:110](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/CatalogOnlineQuery/MirrorSiteStore.ts#L110)

Lets each database use the first mirror of the preferences again. The preferences do not change.

#### Returns

`void`

***

### getActiveMirror()

```ts
getActiveMirror(database): string | undefined;
```

Defined in: [src/stores/CatalogOnlineQuery/MirrorSiteStore.ts:46](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/CatalogOnlineQuery/MirrorSiteStore.ts#L46)

#### Parameters

##### database

[`CatalogDatabase`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/CatalogDatabase.md)

#### Returns

`string` | `undefined`

***

### getMirrorSites()

```ts
getMirrorSites(database): string[];
```

Defined in: [src/stores/CatalogOnlineQuery/MirrorSiteStore.ts:31](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/CatalogOnlineQuery/MirrorSiteStore.ts#L31)

#### Parameters

##### database

[`CatalogDatabase`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/CatalogDatabase.md)

#### Returns

`string`\[]

***

### isMirrorBlocked()

```ts
isMirrorBlocked(mirror): boolean;
```

Defined in: [src/stores/CatalogOnlineQuery/MirrorSiteStore.ts:64](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/CatalogOnlineQuery/MirrorSiteStore.ts#L64)

#### Parameters

##### mirror

`string`

#### Returns

`boolean`

***

### isMirrorUnavailable()

```ts
isMirrorUnavailable(database, mirror): boolean;
```

Defined in: [src/stores/CatalogOnlineQuery/MirrorSiteStore.ts:80](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/CatalogOnlineQuery/MirrorSiteStore.ts#L80)

#### Parameters

##### database

[`CatalogDatabase`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/CatalogDatabase.md)

##### mirror

`string`

#### Returns

`boolean`

***

### isMirrorUserDisabled()

```ts
isMirrorUserDisabled(database, mirror): boolean;
```

Defined in: [src/stores/CatalogOnlineQuery/MirrorSiteStore.ts:75](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/CatalogOnlineQuery/MirrorSiteStore.ts#L75)

#### Parameters

##### database

[`CatalogDatabase`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/CatalogDatabase.md)

##### mirror

`string`

#### Returns

`boolean`

***

### resetAllSettings()

```ts
resetAllSettings(): void;
```

Defined in: [src/stores/CatalogOnlineQuery/MirrorSiteStore.ts:119](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/CatalogOnlineQuery/MirrorSiteStore.ts#L119)

#### Returns

`void`

***

### resetMirrorSettings()

```ts
resetMirrorSettings(database): void;
```

Defined in: [src/stores/CatalogOnlineQuery/MirrorSiteStore.ts:114](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/CatalogOnlineQuery/MirrorSiteStore.ts#L114)

#### Parameters

##### database

[`CatalogDatabase`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/CatalogDatabase.md)

#### Returns

`void`

***

### setActiveMirror()

```ts
setActiveMirror(database, mirror): void;
```

Defined in: [src/stores/CatalogOnlineQuery/MirrorSiteStore.ts:57](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/CatalogOnlineQuery/MirrorSiteStore.ts#L57)

#### Parameters

##### database

[`CatalogDatabase`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/CatalogDatabase.md)

##### mirror

`string`

#### Returns

`void`

***

### setEnabledMirrors()

```ts
setEnabledMirrors(database, mirrors): void;
```

Defined in: [src/stores/CatalogOnlineQuery/MirrorSiteStore.ts:35](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/CatalogOnlineQuery/MirrorSiteStore.ts#L35)

#### Parameters

##### database

[`CatalogDatabase`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/CatalogDatabase.md)

##### mirrors

readonly `string`\[]

#### Returns

`void`

***

### toggleMirror()

```ts
toggleMirror(database, mirror): void;
```

Defined in: [src/stores/CatalogOnlineQuery/MirrorSiteStore.ts:84](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/CatalogOnlineQuery/MirrorSiteStore.ts#L84)

#### Parameters

##### database

[`CatalogDatabase`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/CatalogDatabase.md)

##### mirror

`string`

#### Returns

`void`
