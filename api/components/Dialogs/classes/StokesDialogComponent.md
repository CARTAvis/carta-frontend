> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: StokesDialogComponent

Defined in: components/Dialogs/StokesDialog/StokesDialogComponent.tsx:18

## Extends

- `unknown`

## Constructors

### Constructor

```ts
new StokesDialogComponent(props): StokesDialogComponent;
```

Defined in: components/Dialogs/StokesDialog/StokesDialogComponent.tsx:79

#### Parameters

##### props

`any`

#### Returns

`StokesDialogComponent`

#### Overrides

`React.Component.constructor`

## Properties

### stokes

```ts
stokes: Map<string, IStokesFile>;
```

Defined in: components/Dialogs/StokesDialog/StokesDialogComponent.tsx:24

***

### stokesHeader

```ts
stokesHeader: Map<string, IFileInfoExtended>;
```

Defined in: components/Dialogs/StokesDialog/StokesDialogComponent.tsx:25

## Accessors

### fileNames

#### Get Signature

```ts
get fileNames(): string[];
```

Defined in: components/Dialogs/StokesDialog/StokesDialogComponent.tsx:57

##### Returns

`string`\[]

***

### isNoneType

#### Get Signature

```ts
get isNoneType(): boolean;
```

Defined in: components/Dialogs/StokesDialog/StokesDialogComponent.tsx:69

##### Returns

`boolean`

***

### isStokesDialogVisible

#### Get Signature

```ts
get isStokesDialogVisible(): boolean;
```

Defined in: components/Dialogs/StokesDialog/StokesDialogComponent.tsx:65

##### Returns

`boolean`

## Methods

### componentWillUnmount()

```ts
componentWillUnmount(): void;
```

Defined in: components/Dialogs/StokesDialog/StokesDialogComponent.tsx:104

#### Returns

`void`

***

### render()

```ts
render(): any;
```

Defined in: components/Dialogs/StokesDialog/StokesDialogComponent.tsx:109

#### Returns

`any`

***

### setStokes()

```ts
setStokes(fileName, stokes): void;
```

Defined in: components/Dialogs/StokesDialog/StokesDialogComponent.tsx:49

#### Parameters

##### fileName

`string`

##### stokes

`IStokesFile`

#### Returns

`void`

***

### setStokesHeader()

```ts
setStokesHeader(fileName, fileInfoExtended): void;
```

Defined in: components/Dialogs/StokesDialog/StokesDialogComponent.tsx:53

#### Parameters

##### fileName

`string`

##### fileInfoExtended

`IFileInfoExtended`

#### Returns

`void`

***

### updateStokesType()

```ts
updateStokesType(fileName, type): void;
```

Defined in: components/Dialogs/StokesDialog/StokesDialogComponent.tsx:28

#### Parameters

##### fileName

`string`

##### type

`PolarizationType`

#### Returns

`void`
