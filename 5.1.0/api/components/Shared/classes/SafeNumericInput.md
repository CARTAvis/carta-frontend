> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: SafeNumericInput

Defined in: components/Shared/SafeNumericInput/SafeNumericInput.tsx:14

## Extends

- `unknown`\<[`SafeNumericInputProps`](https://cartavis.org/carta-frontend/5.1.0/api/components/Shared/interfaces/SafeNumericInputProps.md)>

## Constructors

### Constructor

```ts
new SafeNumericInput(props): SafeNumericInput;
```

Defined in: components/Shared/SafeNumericInput/SafeNumericInput.tsx:39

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

Defined in: components/Shared/SafeNumericInput/SafeNumericInput.tsx:17

## Methods

### componentDidMount()

```ts
componentDidMount(): void;
```

Defined in: components/Shared/SafeNumericInput/SafeNumericInput.tsx:20

#### Returns

`void`

***

### handleOnBlur()

```ts
handleOnBlur(): void;
```

Defined in: components/Shared/SafeNumericInput/SafeNumericInput.tsx:61

#### Returns

`void`

***

### handleOnFocus()

```ts
handleOnFocus(): void;
```

Defined in: components/Shared/SafeNumericInput/SafeNumericInput.tsx:57

#### Returns

`void`

***

### render()

```ts
render(): any;
```

Defined in: components/Shared/SafeNumericInput/SafeNumericInput.tsx:84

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

Defined in: components/Shared/SafeNumericInput/SafeNumericInput.tsx:69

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
setFocused(value): void;
```

Defined in: components/Shared/SafeNumericInput/SafeNumericInput.tsx:53

#### Parameters

##### value

`boolean`

#### Returns

`void`

***

### setValueString()

```ts
setValueString(valueString): void;
```

Defined in: components/Shared/SafeNumericInput/SafeNumericInput.tsx:65

#### Parameters

##### valueString

`string`

#### Returns

`void`
