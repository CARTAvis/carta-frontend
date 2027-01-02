> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: CustomUIDefinitionInput

Defined in: [src/stores/CustomUI/CustomUIStore.ts:16](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/CustomUI/CustomUIStore.ts#L16)

## Extended by

- [`CustomUIDefinition`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CustomUIDefinition.md)

## Properties

### formData?

```ts
formData?: any;
```

Defined in: [src/stores/CustomUI/CustomUIStore.ts:23](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/CustomUI/CustomUIStore.ts#L23)

***

### height?

```ts
height?: number;
```

Defined in: [src/stores/CustomUI/CustomUIStore.ts:19](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/CustomUI/CustomUIStore.ts#L19)

***

### isPlot?

```ts
isPlot?: boolean;
```

Defined in: [src/stores/CustomUI/CustomUIStore.ts:27](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/CustomUI/CustomUIStore.ts#L27)

Draws `formData.plot` without a form around it. Set by `app.ui.plot`.

***

### onChange?

```ts
onChange?: (formData) => void;
```

Defined in: [src/stores/CustomUI/CustomUIStore.ts:24](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/CustomUI/CustomUIStore.ts#L24)

#### Parameters

##### formData

`any`

#### Returns

`void`

***

### onSubmit?

```ts
onSubmit?: (formData) => void;
```

Defined in: [src/stores/CustomUI/CustomUIStore.ts:25](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/CustomUI/CustomUIStore.ts#L25)

#### Parameters

##### formData

`any`

#### Returns

`void`

***

### render?

```ts
render?: (container) => void | (() => void);
```

Defined in: [src/stores/CustomUI/CustomUIStore.ts:29](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/CustomUI/CustomUIStore.ts#L29)

#### Parameters

##### container

`HTMLElement`

#### Returns

`void` | (() => `void`)

***

### schema?

```ts
schema?: any;
```

Defined in: [src/stores/CustomUI/CustomUIStore.ts:21](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/CustomUI/CustomUIStore.ts#L21)

***

### title?

```ts
title?: string;
```

Defined in: [src/stores/CustomUI/CustomUIStore.ts:17](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/CustomUI/CustomUIStore.ts#L17)

***

### uiSchema?

```ts
uiSchema?: any;
```

Defined in: [src/stores/CustomUI/CustomUIStore.ts:22](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/CustomUI/CustomUIStore.ts#L22)

***

### width?

```ts
width?: number;
```

Defined in: [src/stores/CustomUI/CustomUIStore.ts:18](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/CustomUI/CustomUIStore.ts#L18)
