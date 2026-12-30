> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: FileInfoComponent

Defined in: [src/components/FileInfo/FileInfoComponent.tsx:19](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/components/FileInfo/FileInfoComponent.tsx#L19)

## Extends

- `unknown`\<\{
  `catalogFileInfo`: `CARTA.CatalogFileInfo.$Properties` | `null`;
  `catalogHeaderTable?`: [`SimpleTableComponentProps`](https://cartavis.org/carta-frontend/next/api/components/Shared/classes/SimpleTableComponentProps.md);
  `errorMessage`: `string`;
  `fileInfoExtended`: `CARTA.FileInfoExtended.$Properties` | `null`;
  `handleTabChange`: (`tab`) => `void`;
  `HDUOptions?`: \{
  `handleSelectedHDUChange`: (`hdu`) => `void`;
  `HDUList`: `OptionProps`\[];
  };
  `infoTypes`: [`FileInfoType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/FileInfoType.md)\[];
  `isLoading`: `boolean`;
  `isSpectralAxisNonlinear?`: `boolean`;
  `onSearchChange?`: (`searchString`) => `void`;
  `regionFileInfo`: `string`;
  `searchString?`: `string`;
  `selectedFile?`: `CARTA.FileInfo.$Properties` | `CARTA.CatalogFileInfo.$Properties`;
  `selectedTab`: `TabId`;
  }>

## Constructors

### Constructor

```ts
new FileInfoComponent(props): FileInfoComponent;
```

Defined in: [src/components/FileInfo/FileInfoComponent.tsx:205](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/components/FileInfo/FileInfoComponent.tsx#L205)

#### Parameters

##### props

`any`

#### Returns

`FileInfoComponent`

#### Overrides

React.Component\<\{ infoTypes: FileInfoType\[]; HDUOptions?: \{HDUList: OptionProps\[]; handleSelectedHDUChange: (hdu: string) => void}; fileInfoExtended: CARTA.FileInfoExtended.$Properties | null; isSpectralAxisNonlinear?: boolean; regionFileInfo: string; catalogFileInfo: CARTA.CatalogFileInfo.$Properties | null; selectedTab: TabId; handleTabChange: (tab: TabId) => void; isLoading: boolean; errorMessage: string; catalogHeaderTable?: SimpleTableComponentProps; selectedFile?: CARTA.FileInfo.$Properties | CARTA.CatalogFileInfo.$Properties; /\*\* The text of the header search to open the search with, as a workspace restore gives it. Undefined opens no search. \*/ searchString?: string; /\*\* Called with the text of the header search, or with undefined when the search closes. \*/ onSearchChange?: (searchString: string | undefined) => void; }>.constructor

## Properties

### isMouseEntered

```ts
isMouseEntered: boolean = false;
```

Defined in: [src/components/FileInfo/FileInfoComponent.tsx:39](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/components/FileInfo/FileInfoComponent.tsx#L39)

***

### matchedIter

```ts
matchedIter: number = 0;
```

Defined in: [src/components/FileInfo/FileInfoComponent.tsx:38](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/components/FileInfo/FileInfoComponent.tsx#L38)

***

### searchString

```ts
searchString: string = "";
```

Defined in: [src/components/FileInfo/FileInfoComponent.tsx:37](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/components/FileInfo/FileInfoComponent.tsx#L37)

## Methods

### addMatchedIter()

```ts
addMatchedIter(): void;
```

Defined in: [src/components/FileInfo/FileInfoComponent.tsx:79](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/components/FileInfo/FileInfoComponent.tsx#L79)

#### Returns

`void`

***

### addMatchedTotal()

```ts
addMatchedTotal(inputNum): void;
```

Defined in: [src/components/FileInfo/FileInfoComponent.tsx:103](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/components/FileInfo/FileInfoComponent.tsx#L103)

#### Parameters

##### inputNum

`number`

#### Returns

`void`

***

### componentDidMount()

```ts
componentDidMount(): void;
```

Defined in: [src/components/FileInfo/FileInfoComponent.tsx:212](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/components/FileInfo/FileInfoComponent.tsx#L212)

#### Returns

`void`

***

### componentDidUpdate()

```ts
componentDidUpdate(prevProps): void;
```

Defined in: [src/components/FileInfo/FileInfoComponent.tsx:226](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/components/FileInfo/FileInfoComponent.tsx#L226)

#### Parameters

##### prevProps

`Readonly`\<\{
`fileInfoExtended`: `CARTA.FileInfoExtended.$Properties` | `null`;
}>

#### Returns

`void`

***

### componentWillUnmount()

```ts
componentWillUnmount(): void;
```

Defined in: [src/components/FileInfo/FileInfoComponent.tsx:219](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/components/FileInfo/FileInfoComponent.tsx#L219)

#### Returns

`void`

***

### initMatchedIter()

```ts
initMatchedIter(): void;
```

Defined in: [src/components/FileInfo/FileInfoComponent.tsx:99](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/components/FileInfo/FileInfoComponent.tsx#L99)

#### Returns

`void`

***

### minusMatchedIter()

```ts
minusMatchedIter(): void;
```

Defined in: [src/components/FileInfo/FileInfoComponent.tsx:89](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/components/FileInfo/FileInfoComponent.tsx#L89)

#### Returns

`void`

***

### onMouseEnter()

```ts
onMouseEnter(): void;
```

Defined in: [src/components/FileInfo/FileInfoComponent.tsx:59](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/components/FileInfo/FileInfoComponent.tsx#L59)

#### Returns

`void`

***

### onMouseLeave()

```ts
onMouseLeave(): void;
```

Defined in: [src/components/FileInfo/FileInfoComponent.tsx:63](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/components/FileInfo/FileInfoComponent.tsx#L63)

#### Returns

`void`

***

### render()

```ts
render(): any;
```

Defined in: [src/components/FileInfo/FileInfoComponent.tsx:508](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/components/FileInfo/FileInfoComponent.tsx#L508)

#### Returns

`any`

***

### resetMatchedIter()

```ts
resetMatchedIter(): void;
```

Defined in: [src/components/FileInfo/FileInfoComponent.tsx:75](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/components/FileInfo/FileInfoComponent.tsx#L75)

#### Returns

`void`

***

### resetSearchString()

```ts
resetSearchString(): void;
```

Defined in: [src/components/FileInfo/FileInfoComponent.tsx:67](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/components/FileInfo/FileInfoComponent.tsx#L67)

#### Returns

`void`

***

### setSearchString()

```ts
setSearchString(inputSearchString): void;
```

Defined in: [src/components/FileInfo/FileInfoComponent.tsx:71](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/components/FileInfo/FileInfoComponent.tsx#L71)

#### Parameters

##### inputSearchString

`string`

#### Returns

`void`
