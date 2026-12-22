> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: StokesDialogComponent

Defined in: [src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx:18](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx#L18)

## Extends

- `unknown`

## Constructors

### Constructor

```ts
new StokesDialogComponent(props): StokesDialogComponent;
```

Defined in: [src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx:79](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx#L79)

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
stokes: Map<string, $Properties>;
```

Defined in: [src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx:24](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx#L24)

***

### stokesHeader

```ts
stokesHeader: Map<string, $Properties>;
```

Defined in: [src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx:25](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx#L25)

## Accessors

### fileNames

#### Get Signature

```ts
get fileNames(): string[];
```

Defined in: [src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx:57](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx#L57)

##### Returns

`string`\[]

***

### isNoneType

#### Get Signature

```ts
get isNoneType(): boolean;
```

Defined in: [src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx:69](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx#L69)

##### Returns

`boolean`

***

### isStokesDialogVisible

#### Get Signature

```ts
get isStokesDialogVisible(): boolean;
```

Defined in: [src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx:65](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx#L65)

##### Returns

`boolean`

## Methods

### componentWillUnmount()

```ts
componentWillUnmount(): void;
```

Defined in: [src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx:104](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx#L104)

#### Returns

`void`

***

### render()

```ts
render(): any;
```

Defined in: [src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx:109](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx#L109)

#### Returns

`any`

***

### setStokes()

```ts
setStokes(fileName, stokes): void;
```

Defined in: [src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx:49](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx#L49)

#### Parameters

##### fileName

`string`

##### stokes

`$Properties`

#### Returns

`void`

***

### setStokesHeader()

```ts
setStokesHeader(fileName, fileInfoExtended): void;
```

Defined in: [src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx:53](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx#L53)

#### Parameters

##### fileName

`string`

##### fileInfoExtended

`$Properties`

#### Returns

`void`

***

### updateStokesType()

```ts
updateStokesType(fileName, type): void;
```

Defined in: [src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx:28](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx#L28)

#### Parameters

##### fileName

`string`

##### type

`PolarizationType`

#### Returns

`void`
