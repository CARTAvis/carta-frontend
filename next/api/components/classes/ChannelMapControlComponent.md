> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: ChannelMapControlComponent

Defined in: [src/components/ChannelMapControl/ChannelMapControlComponent.tsx:15](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/components/ChannelMapControl/ChannelMapControlComponent.tsx#L15)

## Extends

- `unknown`\<[`WidgetProps`](https://cartavis.org/carta-frontend/next/api/stores/classes/WidgetProps.md)>

## Constructors

### Constructor

```ts
new ChannelMapControlComponent(props): ChannelMapControlComponent;
```

Defined in: [src/components/ChannelMapControl/ChannelMapControlComponent.tsx:33](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/components/ChannelMapControl/ChannelMapControlComponent.tsx#L33)

#### Parameters

##### props

`any`

#### Returns

`ChannelMapControlComponent`

#### Overrides

`React.Component<WidgetProps>.constructor`

## Properties

### height

```ts
height: number = 600;
```

Defined in: [src/components/ChannelMapControl/ChannelMapControlComponent.tsx:31](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/components/ChannelMapControl/ChannelMapControlComponent.tsx#L31)

***

### width

```ts
width: number = 490;
```

Defined in: [src/components/ChannelMapControl/ChannelMapControlComponent.tsx:30](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/components/ChannelMapControl/ChannelMapControlComponent.tsx#L30)

## Accessors

### WidgetConfig

#### Get Signature

```ts
get static WidgetConfig(): DefaultWidgetConfig;
```

Defined in: [src/components/ChannelMapControl/ChannelMapControlComponent.tsx:16](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/components/ChannelMapControl/ChannelMapControlComponent.tsx#L16)

##### Returns

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/DefaultWidgetConfig.md)

## Methods

### onChannelChanged()

```ts
onChannelChanged(val): void;
```

Defined in: [src/components/ChannelMapControl/ChannelMapControlComponent.tsx:43](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/components/ChannelMapControl/ChannelMapControlComponent.tsx#L43)

#### Parameters

##### val

`number`

#### Returns

`void`

***

### onResize()

```ts
onResize(width, height): void;
```

Defined in: [src/components/ChannelMapControl/ChannelMapControlComponent.tsx:38](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/components/ChannelMapControl/ChannelMapControlComponent.tsx#L38)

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

Defined in: [src/components/ChannelMapControl/ChannelMapControlComponent.tsx:51](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/components/ChannelMapControl/ChannelMapControlComponent.tsx#L51)

#### Returns

`any`
