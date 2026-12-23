> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: SafeNumericInput

Defined in: [src/components/Shared/SafeNumericInput/SafeNumericInput.tsx:24](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/components/Shared/SafeNumericInput/SafeNumericInput.tsx#L24)

## Extends

- `unknown`\<[`SafeNumericInputProps`](https://cartavis.org/carta-frontend/next/api/components/Shared/interfaces/SafeNumericInputProps.md), `SafeNumericInputState`>

## Constructors

### Constructor

```ts
new SafeNumericInput(): SafeNumericInput;
```

#### Returns

`SafeNumericInput`

#### Inherited from

`React.Component<SafeNumericInputProps, SafeNumericInputState>.constructor`

## Properties

### state

```ts
state: SafeNumericInputState;
```

Defined in: [src/components/Shared/SafeNumericInput/SafeNumericInput.tsx:28](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/components/Shared/SafeNumericInput/SafeNumericInput.tsx#L28)

## Methods

### componentDidMount()

```ts
componentDidMount(): void;
```

Defined in: [src/components/Shared/SafeNumericInput/SafeNumericInput.tsx:55](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/components/Shared/SafeNumericInput/SafeNumericInput.tsx#L55)

#### Returns

`void`

***

### handleKeyDownCapture()

```ts
handleKeyDownCapture(ev): void;
```

Defined in: [src/components/Shared/SafeNumericInput/SafeNumericInput.tsx:119](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/components/Shared/SafeNumericInput/SafeNumericInput.tsx#L119)

#### Parameters

##### ev

`KeyboardEvent`\<`HTMLInputElement`>

#### Returns

`void`

***

### handleOnBlur()

```ts
handleOnBlur(): void;
```

Defined in: [src/components/Shared/SafeNumericInput/SafeNumericInput.tsx:78](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/components/Shared/SafeNumericInput/SafeNumericInput.tsx#L78)

#### Returns

`void`

***

### handleOnFocus()

```ts
handleOnFocus(): void;
```

Defined in: [src/components/Shared/SafeNumericInput/SafeNumericInput.tsx:74](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/components/Shared/SafeNumericInput/SafeNumericInput.tsx#L74)

#### Returns

`void`

***

### render()

```ts
render(): any;
```

Defined in: [src/components/Shared/SafeNumericInput/SafeNumericInput.tsx:140](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/components/Shared/SafeNumericInput/SafeNumericInput.tsx#L140)

#### Returns

`any`

***

### safeHandleValueChanged()

```ts
safeHandleValueChanged(
   valueAsNumber, 
   valueAsString, 
   inputElement
): void;
```

Defined in: [src/components/Shared/SafeNumericInput/SafeNumericInput.tsx:82](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/components/Shared/SafeNumericInput/SafeNumericInput.tsx#L82)

#### Parameters

##### valueAsNumber

`number`

##### valueAsString

`string`

##### inputElement

`HTMLInputElement`

#### Returns

`void`

***

### getDerivedStateFromProps()

```ts
static getDerivedStateFromProps(props, state): Partial<SafeNumericInputState> | null;
```

Defined in: [src/components/Shared/SafeNumericInput/SafeNumericInput.tsx:39](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/components/Shared/SafeNumericInput/SafeNumericInput.tsx#L39)

#### Parameters

##### props

[`SafeNumericInputProps`](https://cartavis.org/carta-frontend/next/api/components/Shared/interfaces/SafeNumericInputProps.md)

##### state

`SafeNumericInputState`

#### Returns

`Partial`\<`SafeNumericInputState`> | `null`
