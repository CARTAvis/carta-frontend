> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: SafeNumericInput

Defined in: [src/components/Shared/SafeNumericInput/SafeNumericInput.tsx:24](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/components/Shared/SafeNumericInput/SafeNumericInput.tsx#L24)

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

Defined in: [src/components/Shared/SafeNumericInput/SafeNumericInput.tsx:38](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/components/Shared/SafeNumericInput/SafeNumericInput.tsx#L38)

## Methods

### componentDidMount()

```ts
componentDidMount(): void;
```

Defined in: [src/components/Shared/SafeNumericInput/SafeNumericInput.tsx:65](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/components/Shared/SafeNumericInput/SafeNumericInput.tsx#L65)

#### Returns

`void`

***

### handleKeyDownCapture()

```ts
handleKeyDownCapture(ev): void;
```

Defined in: [src/components/Shared/SafeNumericInput/SafeNumericInput.tsx:156](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/components/Shared/SafeNumericInput/SafeNumericInput.tsx#L156)

#### Parameters

##### ev

`KeyboardEvent`\<`HTMLInputElement`>

#### Returns

`void`

***

### handleOnBlur()

```ts
handleOnBlur(ev): void;
```

Defined in: [src/components/Shared/SafeNumericInput/SafeNumericInput.tsx:90](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/components/Shared/SafeNumericInput/SafeNumericInput.tsx#L90)

#### Parameters

##### ev

`FocusEvent`\<`HTMLInputElement`>

#### Returns

`void`

***

### handleOnFocus()

```ts
handleOnFocus(): void;
```

Defined in: [src/components/Shared/SafeNumericInput/SafeNumericInput.tsx:84](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/components/Shared/SafeNumericInput/SafeNumericInput.tsx#L84)

#### Returns

`void`

***

### render()

```ts
render(): any;
```

Defined in: [src/components/Shared/SafeNumericInput/SafeNumericInput.tsx:177](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/components/Shared/SafeNumericInput/SafeNumericInput.tsx#L177)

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

Defined in: [src/components/Shared/SafeNumericInput/SafeNumericInput.tsx:119](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/components/Shared/SafeNumericInput/SafeNumericInput.tsx#L119)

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

Defined in: [src/components/Shared/SafeNumericInput/SafeNumericInput.tsx:49](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/components/Shared/SafeNumericInput/SafeNumericInput.tsx#L49)

#### Parameters

##### props

[`SafeNumericInputProps`](https://cartavis.org/carta-frontend/next/api/components/Shared/interfaces/SafeNumericInputProps.md)

##### state

`SafeNumericInputState`

#### Returns

`Partial`\<`SafeNumericInputState`> | `null`
