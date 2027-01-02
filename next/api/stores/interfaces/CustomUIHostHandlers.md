> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: CustomUIHostHandlers

Defined in: [src/stores/CustomUI/CustomUIStore.ts:39](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/CustomUI/CustomUIStore.ts#L39)

## Properties

### closeDialog

```ts
closeDialog: (id) => void;
```

Defined in: [src/stores/CustomUI/CustomUIStore.ts:45](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/CustomUI/CustomUIStore.ts#L45)

#### Parameters

##### id

`string`

#### Returns

`void`

***

### closeWidget

```ts
closeWidget: (id) => void;
```

Defined in: [src/stores/CustomUI/CustomUIStore.ts:43](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/CustomUI/CustomUIStore.ts#L43)

#### Parameters

##### id

`string`

#### Returns

`void`

***

### floatWidget

```ts
floatWidget: (id, def) => void;
```

Defined in: [src/stores/CustomUI/CustomUIStore.ts:41](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/CustomUI/CustomUIStore.ts#L41)

#### Parameters

##### id

`string`

##### def

[`CustomUIDefinition`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CustomUIDefinition.md)

#### Returns

`void`

***

### isShown

```ts
isShown: (id, surface) => boolean;
```

Defined in: [src/stores/CustomUI/CustomUIStore.ts:40](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/CustomUI/CustomUIStore.ts#L40)

#### Parameters

##### id

`string`

##### surface

`"dialog"` | `"widget"`

#### Returns

`boolean`

***

### openDialog

```ts
openDialog: (id) => void;
```

Defined in: [src/stores/CustomUI/CustomUIStore.ts:44](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/CustomUI/CustomUIStore.ts#L44)

#### Parameters

##### id

`string`

#### Returns

`void`

***

### renameWidget

```ts
renameWidget: (id, def) => void;
```

Defined in: [src/stores/CustomUI/CustomUIStore.ts:42](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/CustomUI/CustomUIStore.ts#L42)

#### Parameters

##### id

`string`

##### def

[`CustomUIDefinition`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CustomUIDefinition.md)

#### Returns

`void`
