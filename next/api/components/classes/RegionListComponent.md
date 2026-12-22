> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: RegionListComponent

Defined in: [src/components/RegionList/RegionListComponent.tsx:20](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/components/RegionList/RegionListComponent.tsx#L20)

## Extends

- `unknown`\<[`WidgetProps`](https://cartavis.org/carta-frontend/next/api/stores/classes/WidgetProps.md)>

## Constructors

### Constructor

```ts
new RegionListComponent(props): RegionListComponent;
```

Defined in: [src/components/RegionList/RegionListComponent.tsx:84](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/components/RegionList/RegionListComponent.tsx#L84)

#### Parameters

##### props

`any`

#### Returns

`RegionListComponent`

#### Overrides

`React.Component<WidgetProps>.constructor`

## Properties

### firstVisibleRow

```ts
firstVisibleRow: number = 0;
```

Defined in: [src/components/RegionList/RegionListComponent.tsx:62](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/components/RegionList/RegionListComponent.tsx#L62)

***

### height

```ts
height: number = 0;
```

Defined in: [src/components/RegionList/RegionListComponent.tsx:61](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/components/RegionList/RegionListComponent.tsx#L61)

***

### lastVisibleRow

```ts
lastVisibleRow: number = 0;
```

Defined in: [src/components/RegionList/RegionListComponent.tsx:63](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/components/RegionList/RegionListComponent.tsx#L63)

***

### width

```ts
width: number = 0;
```

Defined in: [src/components/RegionList/RegionListComponent.tsx:60](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/components/RegionList/RegionListComponent.tsx#L60)

## Accessors

### validRegions

#### Get Signature

```ts
get validRegions(): RegionStore[];
```

Defined in: [src/components/RegionList/RegionListComponent.tsx:52](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/components/RegionList/RegionListComponent.tsx#L52)

##### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md)\[]

***

### WidgetConfig

#### Get Signature

```ts
get static WidgetConfig(): DefaultWidgetConfig;
```

Defined in: [src/components/RegionList/RegionListComponent.tsx:38](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/components/RegionList/RegionListComponent.tsx#L38)

##### Returns

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/DefaultWidgetConfig.md)

## Methods

### componentDidMount()

```ts
componentDidMount(): void;
```

Defined in: [src/components/RegionList/RegionListComponent.tsx:89](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/components/RegionList/RegionListComponent.tsx#L89)

#### Returns

`void`

***

### componentDidUpdate()

```ts
componentDidUpdate(): void;
```

Defined in: [src/components/RegionList/RegionListComponent.tsx:113](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/components/RegionList/RegionListComponent.tsx#L113)

#### Returns

`void`

***

### componentWillUnmount()

```ts
componentWillUnmount(): void;
```

Defined in: [src/components/RegionList/RegionListComponent.tsx:121](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/components/RegionList/RegionListComponent.tsx#L121)

#### Returns

`void`

***

### render()

```ts
render(): any;
```

Defined in: [src/components/RegionList/RegionListComponent.tsx:386](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/components/RegionList/RegionListComponent.tsx#L386)

#### Returns

`any`
