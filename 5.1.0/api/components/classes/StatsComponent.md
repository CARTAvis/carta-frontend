> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: StatsComponent

Defined in: components/Stats/StatsComponent.tsx:18

## Extends

- `unknown`\<[`WidgetProps`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/WidgetProps.md)>

## Constructors

### Constructor

```ts
new StatsComponent(props): StatsComponent;
```

Defined in: components/Stats/StatsComponent.tsx:98

#### Parameters

##### props

[`WidgetProps`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/WidgetProps.md)

#### Returns

`StatsComponent`

#### Overrides

`React.Component<WidgetProps>.constructor`

## Properties

### height

```ts
height: number = 0;
```

Defined in: components/Stats/StatsComponent.tsx:34

***

### isMouseEntered

```ts
isMouseEntered: boolean = false;
```

Defined in: components/Stats/StatsComponent.tsx:35

***

### width

```ts
width: number = 0;
```

Defined in: components/Stats/StatsComponent.tsx:33

## Accessors

### statsData

#### Get Signature

```ts
get statsData(): RegionStatsData;
```

Defined in: components/Stats/StatsComponent.tsx:49

##### Returns

`RegionStatsData`

***

### widgetStore

#### Get Signature

```ts
get widgetStore(): StatsWidgetStore;
```

Defined in: components/Stats/StatsComponent.tsx:37

##### Returns

[`StatsWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/StatsWidgetStore.md)

***

### WIDGET_CONFIG

#### Get Signature

```ts
get static WIDGET_CONFIG(): DefaultWidgetConfig;
```

Defined in: components/Stats/StatsComponent.tsx:19

##### Returns

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/5.1.0/api/stores/interfaces/DefaultWidgetConfig.md)

## Methods

### exportData()

```ts
exportData(): void;
```

Defined in: components/Stats/StatsComponent.tsx:191

#### Returns

`void`

***

### hideMouseEnterWidget()

```ts
hideMouseEnterWidget(): void;
```

Defined in: components/Stats/StatsComponent.tsx:75

#### Returns

`void`

***

### onMouseEnter()

```ts
onMouseEnter(): void;
```

Defined in: components/Stats/StatsComponent.tsx:148

#### Returns

`void`

***

### onMouseLeave()

```ts
onMouseLeave(): void;
```

Defined in: components/Stats/StatsComponent.tsx:152

#### Returns

`void`

***

### render()

```ts
render(): any;
```

Defined in: components/Stats/StatsComponent.tsx:226

#### Returns

`any`

***

### showMouseEnterWidget()

```ts
showMouseEnterWidget(): void;
```

Defined in: components/Stats/StatsComponent.tsx:71

#### Returns

`void`
