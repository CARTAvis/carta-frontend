> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: RegionListComponent

Defined in: components/RegionList/RegionListComponent.tsx:19

## Extends

- `unknown`\<[`WidgetProps`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/WidgetProps.md)>

## Constructors

### Constructor

```ts
new RegionListComponent(props): RegionListComponent;
```

Defined in: components/RegionList/RegionListComponent.tsx:71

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

Defined in: components/RegionList/RegionListComponent.tsx:56

***

### height

```ts
height: number = 0;
```

Defined in: components/RegionList/RegionListComponent.tsx:55

***

### lastVisibleRow

```ts
lastVisibleRow: number = 0;
```

Defined in: components/RegionList/RegionListComponent.tsx:57

***

### regionsLock

```ts
regionsLock: boolean = false;
```

Defined in: components/RegionList/RegionListComponent.tsx:59

***

### regionsVisibility

```ts
regionsVisibility: RegionsOpacity = RegionsOpacity.Visible;
```

Defined in: components/RegionList/RegionListComponent.tsx:58

***

### width

```ts
width: number = 0;
```

Defined in: components/RegionList/RegionListComponent.tsx:54

## Accessors

### validRegions

#### Get Signature

```ts
get validRegions(): RegionStore[];
```

Defined in: components/RegionList/RegionListComponent.tsx:46

##### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md)\[]

***

### WIDGET_CONFIG

#### Get Signature

```ts
get static WIDGET_CONFIG(): DefaultWidgetConfig;
```

Defined in: components/RegionList/RegionListComponent.tsx:32

##### Returns

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/5.1.0/api/stores/interfaces/DefaultWidgetConfig.md)

## Methods

### render()

```ts
render(): any;
```

Defined in: components/RegionList/RegionListComponent.tsx:171

#### Returns

`any`
