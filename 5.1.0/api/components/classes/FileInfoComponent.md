> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: FileInfoComponent

Defined in: components/FileInfo/FileInfoComponent.tsx:28

## Extends

- `unknown`\<\{
  `catalogFileInfo`: `CARTA.ICatalogFileInfo`;
  `catalogHeaderTable?`: [`SimpleTableComponentProps`](https://cartavis.org/carta-frontend/5.1.0/api/components/Shared/classes/SimpleTableComponentProps.md);
  `errorMessage`: `string`;
  `fileInfoExtended`: `CARTA.IFileInfoExtended`;
  `handleTabChange`: (`tab`) => `void`;
  `HDUOptions?`: \{
  `handleSelectedHDUChange`: (`hdu`) => `void`;
  `HDUList`: `OptionProps`\[];
  };
  `infoTypes`: [`FileInfoType`](https://cartavis.org/carta-frontend/5.1.0/api/components/enumerations/FileInfoType.md)\[];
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

Defined in: components/FileInfo/FileInfoComponent.tsx:193

#### Parameters

##### props

`any`

#### Returns

`FileInfoComponent`

#### Overrides

React.Component\<\{ infoTypes: FileInfoType\[]; HDUOptions?: \{HDUList: OptionProps\[]; handleSelectedHDUChange: (hdu: string) => void}; fileInfoExtended: CARTA.IFileInfoExtended; regionFileInfo: string; catalogFileInfo: CARTA.ICatalogFileInfo; selectedTab: TabId; handleTabChange: (tab: TabId) => void; isLoading: boolean; errorMessage: string; catalogHeaderTable?: SimpleTableComponentProps; selectedFile?: CARTA.IFileInfo | CARTA.ICatalogFileInfo; }>.constructor

## Properties

### isMouseEntered

```ts
isMouseEntered: boolean = false;
```

Defined in: components/FileInfo/FileInfoComponent.tsx:43

***

### matchedIter

```ts
matchedIter: number = 0;
```

Defined in: components/FileInfo/FileInfoComponent.tsx:42

***

### searchString

```ts
searchString: string = "";
```

Defined in: components/FileInfo/FileInfoComponent.tsx:41

## Methods

### addMatchedIter()

```ts
addMatchedIter(): void;
```

Defined in: components/FileInfo/FileInfoComponent.tsx:75

#### Returns

`void`

***

### addMatchedTotal()

```ts
addMatchedTotal(inputNum): void;
```

Defined in: components/FileInfo/FileInfoComponent.tsx:99

#### Parameters

##### inputNum

`number`

#### Returns

`void`

***

### initMatchedIter()

```ts
initMatchedIter(): void;
```

Defined in: components/FileInfo/FileInfoComponent.tsx:95

#### Returns

`void`

***

### minusMatchedIter()

```ts
minusMatchedIter(): void;
```

Defined in: components/FileInfo/FileInfoComponent.tsx:85

#### Returns

`void`

***

### onMouseEnter()

```ts
onMouseEnter(): void;
```

Defined in: components/FileInfo/FileInfoComponent.tsx:55

#### Returns

`void`

***

### onMouseLeave()

```ts
onMouseLeave(): void;
```

Defined in: components/FileInfo/FileInfoComponent.tsx:59

#### Returns

`void`

***

### render()

```ts
render(): any;
```

Defined in: components/FileInfo/FileInfoComponent.tsx:469

#### Returns

`any`

***

### resetMatchedIter()

```ts
resetMatchedIter(): void;
```

Defined in: components/FileInfo/FileInfoComponent.tsx:71

#### Returns

`void`

***

### resetSearchString()

```ts
resetSearchString(): void;
```

Defined in: components/FileInfo/FileInfoComponent.tsx:63

#### Returns

`void`

***

### setSearchString()

```ts
setSearchString(inputSearchString): void;
```

Defined in: components/FileInfo/FileInfoComponent.tsx:67

#### Parameters

##### inputSearchString

`string`

#### Returns

`void`
