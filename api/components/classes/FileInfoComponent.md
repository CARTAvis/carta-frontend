> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: FileInfoComponent

Defined in: components/FileInfo/FileInfoComponent.tsx:18

## Extends

- `unknown`\<\{
  `catalogFileInfo`: `CARTA.ICatalogFileInfo` | `null`;
  `catalogHeaderTable?`: [`SimpleTableComponentProps`](https://cartavis.org/carta-frontend/api/components/Shared/classes/SimpleTableComponentProps.md);
  `errorMessage`: `string`;
  `fileInfoExtended`: `CARTA.IFileInfoExtended` | `null`;
  `handleTabChange`: (`tab`) => `void`;
  `HDUOptions?`: \{
  `handleSelectedHDUChange`: (`hdu`) => `void`;
  `HDUList`: `OptionProps`\[];
  };
  `infoTypes`: [`FileInfoType`](https://cartavis.org/carta-frontend/api/enums/enumerations/FileInfoType.md)\[];
  `isLoading`: `boolean`;
  `regionFileInfo`: `string`;
  `selectedFile?`: `CARTA.IFileInfo` | `CARTA.ICatalogFileInfo`;
  `selectedTab`: `TabId`;
  }>

## Constructors

### Constructor

```ts
new FileInfoComponent(props): FileInfoComponent;
```

Defined in: components/FileInfo/FileInfoComponent.tsx:180

#### Parameters

##### props

`any`

#### Returns

`FileInfoComponent`

#### Overrides

React.Component\<\{ infoTypes: FileInfoType\[]; HDUOptions?: \{HDUList: OptionProps\[]; handleSelectedHDUChange: (hdu: string) => void}; fileInfoExtended: CARTA.IFileInfoExtended | null; regionFileInfo: string; catalogFileInfo: CARTA.ICatalogFileInfo | null; selectedTab: TabId; handleTabChange: (tab: TabId) => void; isLoading: boolean; errorMessage: string; catalogHeaderTable?: SimpleTableComponentProps; selectedFile?: CARTA.IFileInfo | CARTA.ICatalogFileInfo; }>.constructor

## Properties

### isMouseEntered

```ts
isMouseEntered: boolean = false;
```

Defined in: components/FileInfo/FileInfoComponent.tsx:33

***

### matchedIter

```ts
matchedIter: number = 0;
```

Defined in: components/FileInfo/FileInfoComponent.tsx:32

***

### searchString

```ts
searchString: string = "";
```

Defined in: components/FileInfo/FileInfoComponent.tsx:31

## Methods

### addMatchedIter()

```ts
addMatchedIter(): void;
```

Defined in: components/FileInfo/FileInfoComponent.tsx:65

#### Returns

`void`

***

### addMatchedTotal()

```ts
addMatchedTotal(inputNum): void;
```

Defined in: components/FileInfo/FileInfoComponent.tsx:89

#### Parameters

##### inputNum

`number`

#### Returns

`void`

***

### componentWillUnmount()

```ts
componentWillUnmount(): void;
```

Defined in: components/FileInfo/FileInfoComponent.tsx:185

#### Returns

`void`

***

### initMatchedIter()

```ts
initMatchedIter(): void;
```

Defined in: components/FileInfo/FileInfoComponent.tsx:85

#### Returns

`void`

***

### minusMatchedIter()

```ts
minusMatchedIter(): void;
```

Defined in: components/FileInfo/FileInfoComponent.tsx:75

#### Returns

`void`

***

### onMouseEnter()

```ts
onMouseEnter(): void;
```

Defined in: components/FileInfo/FileInfoComponent.tsx:45

#### Returns

`void`

***

### onMouseLeave()

```ts
onMouseLeave(): void;
```

Defined in: components/FileInfo/FileInfoComponent.tsx:49

#### Returns

`void`

***

### render()

```ts
render(): any;
```

Defined in: components/FileInfo/FileInfoComponent.tsx:462

#### Returns

`any`

***

### resetMatchedIter()

```ts
resetMatchedIter(): void;
```

Defined in: components/FileInfo/FileInfoComponent.tsx:61

#### Returns

`void`

***

### resetSearchString()

```ts
resetSearchString(): void;
```

Defined in: components/FileInfo/FileInfoComponent.tsx:53

#### Returns

`void`

***

### setSearchString()

```ts
setSearchString(inputSearchString): void;
```

Defined in: components/FileInfo/FileInfoComponent.tsx:57

#### Parameters

##### inputSearchString

`string`

#### Returns

`void`
