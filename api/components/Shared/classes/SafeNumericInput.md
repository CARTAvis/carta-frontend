> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: SafeNumericInput

Defined in: components/Shared/SafeNumericInput/SafeNumericInput.tsx:14

## Extends

- `unknown`\<[`SafeNumericInputProps`](https://cartavis.org/carta-frontend/api/components/Shared/interfaces/SafeNumericInputProps.md)>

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

### componentDidUpdate()

```ts
componentDidUpdate(prevProps): void;
```

Defined in: components/Shared/SafeNumericInput/SafeNumericInput.tsx:44

#### Parameters

##### prevProps

[`SafeNumericInputProps`](https://cartavis.org/carta-frontend/api/components/Shared/interfaces/SafeNumericInputProps.md)

#### Returns

`void`

***

### handleOnBlur()

```ts
handleOnBlur(): void;
```

Defined in: components/Shared/SafeNumericInput/SafeNumericInput.tsx:59

#### Returns

`void`

***

### handleOnFocus()

```ts
handleOnFocus(): void;
```

Defined in: components/Shared/SafeNumericInput/SafeNumericInput.tsx:55

#### Returns

`void`

***

### render()

```ts
render(): any;
```

Defined in: components/Shared/SafeNumericInput/SafeNumericInput.tsx:82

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

Defined in: components/Shared/SafeNumericInput/SafeNumericInput.tsx:67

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

Defined in: components/Shared/SafeNumericInput/SafeNumericInput.tsx:51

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

Defined in: components/Shared/SafeNumericInput/SafeNumericInput.tsx:63

#### Parameters

##### valueString

`string`

#### Returns

`void`
