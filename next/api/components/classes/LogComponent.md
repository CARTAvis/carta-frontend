> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: LogComponent

Defined in: [src/components/Log/LogComponent.tsx:14](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Log/LogComponent.tsx#L14)

## Extends

- `unknown`\<[`WidgetProps`](https://cartavis.org/carta-frontend/next/api/stores/classes/WidgetProps.md)>

## Constructors

### Constructor

```ts
new LogComponent(): LogComponent;
```

#### Returns

`LogComponent`

#### Inherited from

`React.Component<WidgetProps>.constructor`

## Accessors

### WidgetConfig

#### Get Signature

```ts
get static WidgetConfig(): DefaultWidgetConfig;
```

Defined in: [src/components/Log/LogComponent.tsx:15](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Log/LogComponent.tsx#L15)

##### Returns

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/DefaultWidgetConfig.md)

## Methods

### onClearClicked()

```ts
onClearClicked(): void;
```

Defined in: [src/components/Log/LogComponent.tsx:29](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Log/LogComponent.tsx#L29)

#### Returns

`void`

***

### onLogLevelChanged()

```ts
onLogLevelChanged(event): void;
```

Defined in: [src/components/Log/LogComponent.tsx:37](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Log/LogComponent.tsx#L37)

#### Parameters

##### event

`ChangeEvent`\<`HTMLSelectElement`>

#### Returns

`void`

***

### onTagClicked()

```ts
onTagClicked(tag): void;
```

Defined in: [src/components/Log/LogComponent.tsx:33](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Log/LogComponent.tsx#L33)

#### Parameters

##### tag

`string`

#### Returns

`void`

***

### render()

```ts
render(): any;
```

Defined in: [src/components/Log/LogComponent.tsx:69](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/Log/LogComponent.tsx#L69)

#### Returns

`any`
