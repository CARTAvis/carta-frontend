> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: SafeNumericInput

Defined in: [src/components/Shared/SafeNumericInput/SafeNumericInput.tsx:14](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/SafeNumericInput/SafeNumericInput.tsx#L14)

## Extends

- `unknown`\<[`SafeNumericInputProps`](https://cartavis.org/carta-frontend/next/api/components/Shared/interfaces/SafeNumericInputProps.md)>

## Constructors

### Constructor

```ts
new SafeNumericInput(props): SafeNumericInput;
```

Defined in: [src/components/Shared/SafeNumericInput/SafeNumericInput.tsx:39](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/SafeNumericInput/SafeNumericInput.tsx#L39)

#### Parameters

##### props

`any`

#### Returns

`SafeNumericInput`

#### Overrides

`React.Component<SafeNumericInputProps>.constructor`

## Properties

### valueString

```ts
valueString: string;
```

Defined in: [src/components/Shared/SafeNumericInput/SafeNumericInput.tsx:17](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/SafeNumericInput/SafeNumericInput.tsx#L17)

## Methods

### componentDidMount()

```ts
componentDidMount(): void;
```

Defined in: [src/components/Shared/SafeNumericInput/SafeNumericInput.tsx:20](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/SafeNumericInput/SafeNumericInput.tsx#L20)

#### Returns

`void`

***

### componentDidUpdate()

```ts
componentDidUpdate(prevProps): void;
```

Defined in: [src/components/Shared/SafeNumericInput/SafeNumericInput.tsx:44](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/SafeNumericInput/SafeNumericInput.tsx#L44)

#### Parameters

##### prevProps

[`SafeNumericInputProps`](https://cartavis.org/carta-frontend/next/api/components/Shared/interfaces/SafeNumericInputProps.md)

#### Returns

`void`

***

### handleOnBlur()

```ts
handleOnBlur(): void;
```

Defined in: [src/components/Shared/SafeNumericInput/SafeNumericInput.tsx:59](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/SafeNumericInput/SafeNumericInput.tsx#L59)

#### Returns

`void`

***

### handleOnFocus()

```ts
handleOnFocus(): void;
```

Defined in: [src/components/Shared/SafeNumericInput/SafeNumericInput.tsx:55](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/SafeNumericInput/SafeNumericInput.tsx#L55)

#### Returns

`void`

***

### render()

```ts
render(): any;
```

Defined in: [src/components/Shared/SafeNumericInput/SafeNumericInput.tsx:87](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/SafeNumericInput/SafeNumericInput.tsx#L87)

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

Defined in: [src/components/Shared/SafeNumericInput/SafeNumericInput.tsx:67](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/SafeNumericInput/SafeNumericInput.tsx#L67)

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

### setFocused()

```ts
setFocused(isFocused): void;
```

Defined in: [src/components/Shared/SafeNumericInput/SafeNumericInput.tsx:51](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/SafeNumericInput/SafeNumericInput.tsx#L51)

#### Parameters

##### isFocused

`boolean`

#### Returns

`void`

***

### setValueString()

```ts
setValueString(valueString): void;
```

Defined in: [src/components/Shared/SafeNumericInput/SafeNumericInput.tsx:63](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Shared/SafeNumericInput/SafeNumericInput.tsx#L63)

#### Parameters

##### valueString

`string`

#### Returns

`void`
