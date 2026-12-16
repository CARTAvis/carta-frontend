> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: StatsComponent

Defined in: components/Stats/StatsComponent.tsx:19

## Extends

- `unknown`\<[`WidgetProps`](https://cartavis.org/carta-frontend/api/stores/classes/WidgetProps.md)>

## Constructors

### Constructor

```ts
new StatsComponent(props): StatsComponent;
```

Defined in: components/Stats/StatsComponent.tsx:105

#### Parameters

##### props

[`WidgetProps`](https://cartavis.org/carta-frontend/api/stores/classes/WidgetProps.md)

#### Returns

`StatsComponent`

#### Overrides

`React.Component<WidgetProps>.constructor`

## Properties

### height

```ts
height: number = 325;
```

Defined in: components/Stats/StatsComponent.tsx:38

***

### isMouseEntered

```ts
isMouseEntered: boolean = false;
```

Defined in: components/Stats/StatsComponent.tsx:39

***

### width

```ts
width: number = 490;
```

Defined in: components/Stats/StatsComponent.tsx:37

## Accessors

### statsData

#### Get Signature

```ts
get statsData(): any;
```

Defined in: components/Stats/StatsComponent.tsx:53

##### Returns

`any`

***

### widgetStore

#### Get Signature

```ts
get widgetStore(): StatsWidgetStore;
```

Defined in: components/Stats/StatsComponent.tsx:41

##### Returns

[`StatsWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/StatsWidgetStore.md)

***

### WidgetConfig

#### Get Signature

```ts
get static WidgetConfig(): DefaultWidgetConfig;
```

Defined in: components/Stats/StatsComponent.tsx:23

##### Returns

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/api/models/interfaces/DefaultWidgetConfig.md)

## Methods

### componentWillUnmount()

```ts
componentWillUnmount(): void;
```

Defined in: components/Stats/StatsComponent.tsx:158

#### Returns

`void`

***

### exportData()

```ts
exportData(): void;
```

Defined in: components/Stats/StatsComponent.tsx:214

#### Returns

`void`

***

### hideMouseEnterWidget()

```ts
hideMouseEnterWidget(): void;
```

Defined in: components/Stats/StatsComponent.tsx:82

#### Returns

`void`

***

### onMouseEnter()

```ts
onMouseEnter(): void;
```

Defined in: components/Stats/StatsComponent.tsx:168

#### Returns

`void`

***

### onMouseLeave()

```ts
onMouseLeave(): void;
```

Defined in: components/Stats/StatsComponent.tsx:172

#### Returns

`void`

***

### render()

```ts
render(): any;
```

Defined in: components/Stats/StatsComponent.tsx:251

#### Returns

`any`

***

### showMouseEnterWidget()

```ts
showMouseEnterWidget(): void;
```

Defined in: components/Stats/StatsComponent.tsx:78

#### Returns

`void`
