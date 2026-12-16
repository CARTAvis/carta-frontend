> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: SpectralLineQueryComponent

Defined in: components/SpectralLineQuery/SpectralLineQueryComponent.tsx:21

## Extends

- `unknown`\<[`WidgetProps`](https://cartavis.org/carta-frontend/api/stores/classes/WidgetProps.md)>

## Constructors

### Constructor

```ts
new SpectralLineQueryComponent(props): SpectralLineQueryComponent;
```

Defined in: components/SpectralLineQuery/SpectralLineQueryComponent.tsx:44

#### Parameters

##### props

[`WidgetProps`](https://cartavis.org/carta-frontend/api/stores/classes/WidgetProps.md)

#### Returns

`SpectralLineQueryComponent`

#### Overrides

`React.Component<WidgetProps>.constructor`

## Properties

### headerTableColumnWidths

```ts
headerTableColumnWidths: number[];
```

Defined in: components/SpectralLineQuery/SpectralLineQueryComponent.tsx:24

***

### height

```ts
height: number = 600;
```

Defined in: components/SpectralLineQuery/SpectralLineQueryComponent.tsx:23

***

### width

```ts
width: number = 750;
```

Defined in: components/SpectralLineQuery/SpectralLineQueryComponent.tsx:22

## Accessors

### widgetStore

#### Get Signature

```ts
get widgetStore(): SpectralLineQueryWidgetStore;
```

Defined in: components/SpectralLineQuery/SpectralLineQueryComponent.tsx:55

##### Returns

[`SpectralLineQueryWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/SpectralLineQueryWidgetStore.md)

***

### WidgetConfig

#### Get Signature

```ts
get static WidgetConfig(): DefaultWidgetConfig;
```

Defined in: components/SpectralLineQuery/SpectralLineQueryComponent.tsx:30

##### Returns

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/api/models/interfaces/DefaultWidgetConfig.md)

## Methods

### componentWillUnmount()

```ts
componentWillUnmount(): void;
```

Defined in: components/SpectralLineQuery/SpectralLineQueryComponent.tsx:50

#### Returns

`void`

***

### onResize()

```ts
onResize(width, height): void;
```

Defined in: components/SpectralLineQuery/SpectralLineQueryComponent.tsx:67

#### Parameters

##### width

`number`

##### height

`number`

#### Returns

`void`

***

### render()

```ts
render(): any;
```

Defined in: components/SpectralLineQuery/SpectralLineQueryComponent.tsx:257

#### Returns

`any`

***

### setHeaderTableColumnWidths()

```ts
setHeaderTableColumnWidths(vals): void;
```

Defined in: components/SpectralLineQuery/SpectralLineQueryComponent.tsx:117

#### Parameters

##### vals

`number`\[]

#### Returns

`void`
