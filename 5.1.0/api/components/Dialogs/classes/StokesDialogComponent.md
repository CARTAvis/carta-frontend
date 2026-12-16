> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: StokesDialogComponent

Defined in: components/Dialogs/StokesDialog/StokesDialogComponent.tsx:17

## Extends

- `unknown`

## Constructors

### Constructor

```ts
new StokesDialogComponent(props): StokesDialogComponent;
```

Defined in: components/Dialogs/StokesDialog/StokesDialogComponent.tsx:74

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

Defined in: components/Dialogs/StokesDialog/StokesDialogComponent.tsx:23

***

### stokesHeader

```ts
stokesHeader: Map<string, IFileInfoExtended>;
```

Defined in: components/Dialogs/StokesDialog/StokesDialogComponent.tsx:24

## Accessors

### fileNames

#### Get Signature

```ts
get fileNames(): string[];
```

Defined in: components/Dialogs/StokesDialog/StokesDialogComponent.tsx:52

##### Returns

`string`\[]

***

### noneType

#### Get Signature

```ts
get noneType(): boolean;
```

Defined in: components/Dialogs/StokesDialog/StokesDialogComponent.tsx:64

##### Returns

`boolean`

***

### stokesDialogVisible

#### Get Signature

```ts
get stokesDialogVisible(): boolean;
```

Defined in: components/Dialogs/StokesDialog/StokesDialogComponent.tsx:60

##### Returns

`boolean`

## Methods

### render()

```ts
render(): any;
```

Defined in: components/Dialogs/StokesDialog/StokesDialogComponent.tsx:97

#### Returns

`any`

***

### setStokes()

```ts
setStokes(fileName, stoke): void;
```

Defined in: components/Dialogs/StokesDialog/StokesDialogComponent.tsx:44

#### Parameters

##### fileName

`string`

##### stoke

`IStokesFile`

#### Returns

`void`

***

### setStokesHeader()

```ts
setStokesHeader(fileName, fileInfoExtended): void;
```

Defined in: components/Dialogs/StokesDialog/StokesDialogComponent.tsx:48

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

Defined in: components/Dialogs/StokesDialog/StokesDialogComponent.tsx:26

#### Parameters

##### fileName

`string`

##### type

`PolarizationType`

#### Returns

`void`
