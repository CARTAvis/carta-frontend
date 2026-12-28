> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: StokesDialogComponent

Defined in: [src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx:18](https://github.com/CARTAvis/carta-frontend/blob/496216934aa2a3e13670ba4a02c961ff25d94c2a/src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx#L18)

## Extends

- `unknown`

## Constructors

### Constructor

```ts
new StokesDialogComponent(props): StokesDialogComponent;
```

Defined in: [src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx:76](https://github.com/CARTAvis/carta-frontend/blob/496216934aa2a3e13670ba4a02c961ff25d94c2a/src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx#L76)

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

Defined in: [src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx:25](https://github.com/CARTAvis/carta-frontend/blob/496216934aa2a3e13670ba4a02c961ff25d94c2a/src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx#L25)

The files to merge, by file name and HDU. A file can have a polarization in each of its HDUs.

***

### stokesHeader

```ts
stokesHeader: Map<string, $Properties>;
```

Defined in: [src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx:26](https://github.com/CARTAvis/carta-frontend/blob/496216934aa2a3e13670ba4a02c961ff25d94c2a/src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx#L26)

## Accessors

### canLoad

#### Get Signature

```ts
get canLoad(): boolean;
```

Defined in: [src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx:72](https://github.com/CARTAvis/carta-frontend/blob/496216934aa2a3e13670ba4a02c961ff25d94c2a/src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx#L72)

##### Returns

`boolean`

***

### fileNames

#### Get Signature

```ts
get fileNames(): string[];
```

Defined in: [src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx:63](https://github.com/CARTAvis/carta-frontend/blob/496216934aa2a3e13670ba4a02c961ff25d94c2a/src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx#L63)

The names to show. The HDU follows the name of a file that is in the table more than once.

##### Returns

`string`\[]

***

### isStokesDialogVisible

#### Get Signature

```ts
get isStokesDialogVisible(): boolean;
```

Defined in: [src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx:68](https://github.com/CARTAvis/carta-frontend/blob/496216934aa2a3e13670ba4a02c961ff25d94c2a/src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx#L68)

##### Returns

`boolean`

## Methods

### componentWillUnmount()

```ts
componentWillUnmount(): void;
```

Defined in: [src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx:101](https://github.com/CARTAvis/carta-frontend/blob/496216934aa2a3e13670ba4a02c961ff25d94c2a/src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx#L101)

#### Returns

`void`

***

### render()

```ts
render(): any;
```

Defined in: [src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx:106](https://github.com/CARTAvis/carta-frontend/blob/496216934aa2a3e13670ba4a02c961ff25d94c2a/src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx#L106)

#### Returns

`any`

***

### setStokes()

```ts
setStokes(stokes): void;
```

Defined in: [src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx:54](https://github.com/CARTAvis/carta-frontend/blob/496216934aa2a3e13670ba4a02c961ff25d94c2a/src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx#L54)

#### Parameters

##### stokes

`$Properties`

#### Returns

`void`

***

### setStokesHeader()

```ts
setStokesHeader(fileName, fileInfoExtended): void;
```

Defined in: [src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx:58](https://github.com/CARTAvis/carta-frontend/blob/496216934aa2a3e13670ba4a02c961ff25d94c2a/src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx#L58)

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
updateStokesType(key, type): void;
```

Defined in: [src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx:33](https://github.com/CARTAvis/carta-frontend/blob/496216934aa2a3e13670ba4a02c961ff25d94c2a/src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx#L33)

#### Parameters

##### key

`string`

##### type

`PolarizationType`

#### Returns

`void`
