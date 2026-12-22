> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: StatsComponent

Defined in: [src/components/Stats/StatsComponent.tsx:26](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Stats/StatsComponent.tsx#L26)

## Extends

- `unknown`\<[`WidgetProps`](https://cartavis.org/carta-frontend/next/api/stores/classes/WidgetProps.md)>

## Constructors

### Constructor

```ts
new StatsComponent(props): StatsComponent;
```

Defined in: [src/components/Stats/StatsComponent.tsx:106](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Stats/StatsComponent.tsx#L106)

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

Defined in: [src/components/Stats/StatsComponent.tsx:46](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Stats/StatsComponent.tsx#L46)

***

### isMouseEntered

```ts
isMouseEntered: boolean = false;
```

Defined in: [src/components/Stats/StatsComponent.tsx:47](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Stats/StatsComponent.tsx#L47)

***

### width

```ts
width: number = 490;
```

Defined in: [src/components/Stats/StatsComponent.tsx:45](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Stats/StatsComponent.tsx#L45)

## Accessors

### statsData

#### Get Signature

```ts
get statsData(): any;
```

Defined in: [src/components/Stats/StatsComponent.tsx:53](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Stats/StatsComponent.tsx#L53)

##### Returns

`any`

***

### widgetStore

#### Get Signature

```ts
get widgetStore(): StatsWidgetStore;
```

Defined in: [src/components/Stats/StatsComponent.tsx:49](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Stats/StatsComponent.tsx#L49)

##### Returns

[`StatsWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/StatsWidgetStore.md)

***

### WidgetConfig

#### Get Signature

```ts
get static WidgetConfig(): DefaultWidgetConfig;
```

Defined in: [src/components/Stats/StatsComponent.tsx:31](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Stats/StatsComponent.tsx#L31)

##### Returns

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/DefaultWidgetConfig.md)

## Methods

### componentWillUnmount()

```ts
componentWillUnmount(): void;
```

Defined in: [src/components/Stats/StatsComponent.tsx:143](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Stats/StatsComponent.tsx#L143)

#### Returns

`void`

***

### exportData()

```ts
exportData(): void;
```

Defined in: [src/components/Stats/StatsComponent.tsx:259](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Stats/StatsComponent.tsx#L259)

#### Returns

`void`

***

### hideMouseEnterWidget()

```ts
hideMouseEnterWidget(): void;
```

Defined in: [src/components/Stats/StatsComponent.tsx:80](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Stats/StatsComponent.tsx#L80)

#### Returns

`void`

***

### onMouseEnter()

```ts
onMouseEnter(): void;
```

Defined in: [src/components/Stats/StatsComponent.tsx:153](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Stats/StatsComponent.tsx#L153)

#### Returns

`void`

***

### onMouseLeave()

```ts
onMouseLeave(): void;
```

Defined in: [src/components/Stats/StatsComponent.tsx:157](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Stats/StatsComponent.tsx#L157)

#### Returns

`void`

***

### render()

```ts
render(): any;
```

Defined in: [src/components/Stats/StatsComponent.tsx:290](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Stats/StatsComponent.tsx#L290)

#### Returns

`any`

***

### showMouseEnterWidget()

```ts
showMouseEnterWidget(): void;
```

Defined in: [src/components/Stats/StatsComponent.tsx:76](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Stats/StatsComponent.tsx#L76)

#### Returns

`void`
