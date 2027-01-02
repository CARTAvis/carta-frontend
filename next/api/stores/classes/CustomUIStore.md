> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: CustomUIStore

Defined in: [src/stores/CustomUI/CustomUIStore.ts:63](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/CustomUI/CustomUIStore.ts#L63)

## Properties

### definitions

```ts
definitions: Map<string, CustomUIDefinition>;
```

Defined in: [src/stores/CustomUI/CustomUIStore.ts:73](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/CustomUI/CustomUIStore.ts#L73)

## Accessors

### Instance

#### Get Signature

```ts
get static Instance(): CustomUIStore;
```

Defined in: [src/stores/CustomUI/CustomUIStore.ts:66](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/CustomUI/CustomUIStore.ts#L66)

##### Returns

`CustomUIStore`

## Methods

### clear()

```ts
clear(): void;
```

Defined in: [src/stores/CustomUI/CustomUIStore.ts:232](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/CustomUI/CustomUIStore.ts#L232)

#### Returns

`void`

***

### close()

```ts
close(id): void;
```

Defined in: [src/stores/CustomUI/CustomUIStore.ts:180](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/CustomUI/CustomUIStore.ts#L180)

#### Parameters

##### id

`string`

#### Returns

`void`

***

### getData()

```ts
getData(id): any;
```

Defined in: [src/stores/CustomUI/CustomUIStore.ts:220](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/CustomUI/CustomUIStore.ts#L220)

#### Parameters

##### id

`string`

#### Returns

`any`

***

### notifyClosed()

```ts
notifyClosed(id): void;
```

Defined in: [src/stores/CustomUI/CustomUIStore.ts:164](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/CustomUI/CustomUIStore.ts#L164)

Invoked by the host wiring layer (the AppStore close-detection reaction) when a surface is
closed by the USER. Fires the registered onClose callback once, then forgets it. No-op if the
id is not currently open (so it cannot double-fire). Not part of the snippet-facing facade.

#### Parameters

##### id

`string`

#### Returns

`void`

***

### open()

```ts
open(id): CustomUIHandle | undefined;
```

Defined in: [src/stores/CustomUI/CustomUIStore.ts:118](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/CustomUI/CustomUIStore.ts#L118)

#### Parameters

##### id

`string`

#### Returns

[`CustomUIHandle`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CustomUIHandle.md) | `undefined`

***

### registerDialog()

```ts
registerDialog(id, def): void;
```

Defined in: [src/stores/CustomUI/CustomUIStore.ts:95](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/CustomUI/CustomUIStore.ts#L95)

#### Parameters

##### id

`string`

##### def

[`CustomUIDefinitionInput`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CustomUIDefinitionInput.md)

#### Returns

`void`

***

### registerWidget()

```ts
registerWidget(id, def): void;
```

Defined in: [src/stores/CustomUI/CustomUIStore.ts:94](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/CustomUI/CustomUIStore.ts#L94)

#### Parameters

##### id

`string`

##### def

[`CustomUIDefinitionInput`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CustomUIDefinitionInput.md)

#### Returns

`void`

***

### setCleanup()

```ts
setCleanup(id, cleanup): void;
```

Defined in: [src/stores/CustomUI/CustomUIStore.ts:90](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/CustomUI/CustomUIStore.ts#L90)

Registered by the imperative host so unregister/replace can tear the DOM content down.

#### Parameters

##### id

`string`

##### cleanup

() => `void`

#### Returns

`void`

***

### setHostHandlers()

```ts
setHostHandlers(handlers): void;
```

Defined in: [src/stores/CustomUI/CustomUIStore.ts:85](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/CustomUI/CustomUIStore.ts#L85)

#### Parameters

##### handlers

[`CustomUIHostHandlers`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CustomUIHostHandlers.md)

#### Returns

`void`

***

### unregister()

```ts
unregister(id): void;
```

Defined in: [src/stores/CustomUI/CustomUIStore.ts:222](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/CustomUI/CustomUIStore.ts#L222)

#### Parameters

##### id

`string`

#### Returns

`void`

***

### update()

```ts
update(id, formData): void;
```

Defined in: [src/stores/CustomUI/CustomUIStore.ts:206](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/CustomUI/CustomUIStore.ts#L206)

#### Parameters

##### id

`string`

##### formData

`any`

#### Returns

`void`
