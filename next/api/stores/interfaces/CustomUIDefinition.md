> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: CustomUIDefinition

Defined in: [src/stores/CustomUI/CustomUIStore.ts:32](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/CustomUI/CustomUIStore.ts#L32)

## Extends

- [`CustomUIDefinitionInput`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CustomUIDefinitionInput.md)

## Properties

### formData?

```ts
formData?: any;
```

Defined in: [src/stores/CustomUI/CustomUIStore.ts:23](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/CustomUI/CustomUIStore.ts#L23)

#### Inherited from

[`CustomUIDefinitionInput`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CustomUIDefinitionInput.md).[`formData`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CustomUIDefinitionInput.md#formdata)

***

### formKey

```ts
formKey: number;
```

Defined in: [src/stores/CustomUI/CustomUIStore.ts:36](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/CustomUI/CustomUIStore.ts#L36)

Changes when only functions in the data are new, such as a callback of a plot. A form does not see that as a change.

***

### height?

```ts
height?: number;
```

Defined in: [src/stores/CustomUI/CustomUIStore.ts:19](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/CustomUI/CustomUIStore.ts#L19)

#### Inherited from

[`CustomUIDefinitionInput`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CustomUIDefinitionInput.md).[`height`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CustomUIDefinitionInput.md#height)

***

### id

```ts
id: string;
```

Defined in: [src/stores/CustomUI/CustomUIStore.ts:33](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/CustomUI/CustomUIStore.ts#L33)

***

### isPlot?

```ts
isPlot?: boolean;
```

Defined in: [src/stores/CustomUI/CustomUIStore.ts:27](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/CustomUI/CustomUIStore.ts#L27)

Draws `formData.plot` without a form around it. Set by `app.ui.plot`.

#### Inherited from

[`CustomUIDefinitionInput`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CustomUIDefinitionInput.md).[`isPlot`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CustomUIDefinitionInput.md#isplot)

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

#### Inherited from

[`CustomUIDefinitionInput`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CustomUIDefinitionInput.md).[`onChange`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CustomUIDefinitionInput.md#onchange)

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

#### Inherited from

[`CustomUIDefinitionInput`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CustomUIDefinitionInput.md).[`onSubmit`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CustomUIDefinitionInput.md#onsubmit)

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

#### Inherited from

[`CustomUIDefinitionInput`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CustomUIDefinitionInput.md).[`render`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CustomUIDefinitionInput.md#render)

***

### schema?

```ts
schema?: any;
```

Defined in: [src/stores/CustomUI/CustomUIStore.ts:21](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/CustomUI/CustomUIStore.ts#L21)

#### Inherited from

[`CustomUIDefinitionInput`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CustomUIDefinitionInput.md).[`schema`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CustomUIDefinitionInput.md#schema)

***

### surface

```ts
surface: "dialog" | "widget";
```

Defined in: [src/stores/CustomUI/CustomUIStore.ts:34](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/CustomUI/CustomUIStore.ts#L34)

***

### title?

```ts
title?: string;
```

Defined in: [src/stores/CustomUI/CustomUIStore.ts:17](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/CustomUI/CustomUIStore.ts#L17)

#### Inherited from

[`CustomUIDefinitionInput`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CustomUIDefinitionInput.md).[`title`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CustomUIDefinitionInput.md#title)

***

### uiSchema?

```ts
uiSchema?: any;
```

Defined in: [src/stores/CustomUI/CustomUIStore.ts:22](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/CustomUI/CustomUIStore.ts#L22)

#### Inherited from

[`CustomUIDefinitionInput`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CustomUIDefinitionInput.md).[`uiSchema`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CustomUIDefinitionInput.md#uischema)

***

### width?

```ts
width?: number;
```

Defined in: [src/stores/CustomUI/CustomUIStore.ts:18](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/CustomUI/CustomUIStore.ts#L18)

#### Inherited from

[`CustomUIDefinitionInput`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CustomUIDefinitionInput.md).[`width`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CustomUIDefinitionInput.md#width)
