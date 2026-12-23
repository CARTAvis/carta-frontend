> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: StatsComponent

Defined in: [src/components/Stats/StatsComponent.tsx:22](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/components/Stats/StatsComponent.tsx#L22)

## Extends

- `unknown`\<[`WidgetProps`](https://cartavis.org/carta-frontend/next/api/stores/classes/WidgetProps.md)>

## Constructors

### Constructor

```ts
new StatsComponent(props): StatsComponent;
```

Defined in: [src/components/Stats/StatsComponent.tsx:86](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/components/Stats/StatsComponent.tsx#L86)

#### Parameters

##### props

[`WidgetProps`](https://cartavis.org/carta-frontend/next/api/stores/classes/WidgetProps.md)

#### Returns

`StatsComponent`

#### Overrides

`React.Component<WidgetProps>.constructor`

## Properties

### height

```ts
height: number = 325;
```

Defined in: [src/components/Stats/StatsComponent.tsx:42](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/components/Stats/StatsComponent.tsx#L42)

***

### isMouseEntered

```ts
isMouseEntered: boolean = false;
```

Defined in: [src/components/Stats/StatsComponent.tsx:43](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/components/Stats/StatsComponent.tsx#L43)

***

### width

```ts
width: number = 490;
```

Defined in: [src/components/Stats/StatsComponent.tsx:41](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/components/Stats/StatsComponent.tsx#L41)

## Accessors

### statsData

#### Get Signature

```ts
get statsData(): any;
```

Defined in: [src/components/Stats/StatsComponent.tsx:49](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/components/Stats/StatsComponent.tsx#L49)

##### Returns

`any`

***

### widgetStore

#### Get Signature

```ts
get widgetStore(): StatsWidgetStore;
```

Defined in: [src/components/Stats/StatsComponent.tsx:45](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/components/Stats/StatsComponent.tsx#L45)

##### Returns

[`StatsWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/StatsWidgetStore.md)

***

### WidgetConfig

#### Get Signature

```ts
get static WidgetConfig(): DefaultWidgetConfig;
```

Defined in: [src/components/Stats/StatsComponent.tsx:27](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/components/Stats/StatsComponent.tsx#L27)

##### Returns

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/DefaultWidgetConfig.md)

## Methods

### componentWillUnmount()

```ts
componentWillUnmount(): void;
```

Defined in: [src/components/Stats/StatsComponent.tsx:123](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/components/Stats/StatsComponent.tsx#L123)

#### Returns

`void`

***

### exportData()

```ts
exportData(): void;
```

Defined in: [src/components/Stats/StatsComponent.tsx:244](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/components/Stats/StatsComponent.tsx#L244)

#### Returns

`void`

***

### hideMouseEnterWidget()

```ts
hideMouseEnterWidget(): void;
```

Defined in: [src/components/Stats/StatsComponent.tsx:76](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/components/Stats/StatsComponent.tsx#L76)

#### Returns

`void`

***

### onMouseEnter()

```ts
onMouseEnter(): void;
```

Defined in: [src/components/Stats/StatsComponent.tsx:133](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/components/Stats/StatsComponent.tsx#L133)

#### Returns

`void`

***

### onMouseLeave()

```ts
onMouseLeave(): void;
```

Defined in: [src/components/Stats/StatsComponent.tsx:137](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/components/Stats/StatsComponent.tsx#L137)

#### Returns

`void`

***

### render()

```ts
render(): any;
```

Defined in: [src/components/Stats/StatsComponent.tsx:275](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/components/Stats/StatsComponent.tsx#L275)

#### Returns

`any`

***

### showMouseEnterWidget()

```ts
showMouseEnterWidget(): void;
```

Defined in: [src/components/Stats/StatsComponent.tsx:72](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/components/Stats/StatsComponent.tsx#L72)

#### Returns

`void`
