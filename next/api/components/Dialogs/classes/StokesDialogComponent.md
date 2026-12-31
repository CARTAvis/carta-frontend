> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: StokesDialogComponent

Defined in: [src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx:18](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx#L18)

## Extends

- `unknown`

## Constructors

### Constructor

```ts
new StokesDialogComponent(props): StokesDialogComponent;
```

Defined in: [src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx:82](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx#L82)

#### Parameters

##### props

`any`

#### Returns

`StokesDialogComponent`

#### Overrides

`React.Component.constructor`

## Properties

### failedFileNames

```ts
failedFileNames: string[] = [];
```

Defined in: [src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx:30](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx#L30)

The names of the selected files whose information cannot be read.

***

### pendingFileNum

```ts
pendingFileNum: number = 0;
```

Defined in: [src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx:28](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx#L28)

The number of selected files whose information has not come yet.

***

### stokes

```ts
stokes: Map<string, $Properties>;
```

Defined in: [src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx:25](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx#L25)

The files to merge, by file name and HDU. A file can have a polarization in each of its HDUs.

***

### stokesHeader

```ts
stokesHeader: Map<string, $Properties>;
```

Defined in: [src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx:26](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx#L26)

## Accessors

### canLoad

#### Get Signature

```ts
get canLoad(): boolean;
```

Defined in: [src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx:78](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx#L78)

##### Returns

`boolean`

***

### fileNames

#### Get Signature

```ts
get fileNames(): string[];
```

Defined in: [src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx:69](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx#L69)

The names to show. The HDU follows the name of a file that is in the table more than once.

##### Returns

`string`\[]

***

### isStokesDialogVisible

#### Get Signature

```ts
get isStokesDialogVisible(): boolean;
```

Defined in: [src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx:74](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx#L74)

##### Returns

`boolean`

## Methods

### componentWillUnmount()

```ts
componentWillUnmount(): void;
```

Defined in: [src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx:129](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx#L129)

#### Returns

`void`

***

### render()

```ts
render(): any;
```

Defined in: [src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx:134](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx#L134)

#### Returns

`any`

***

### setStokes()

```ts
setStokes(stokes): void;
```

Defined in: [src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx:60](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx#L60)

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

Defined in: [src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx:64](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx#L64)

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

Defined in: [src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx:39](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/components/Dialogs/StokesDialog/StokesDialogComponent.tsx#L39)

#### Parameters

##### key

`string`

##### type

`PolarizationType`

#### Returns

`void`
