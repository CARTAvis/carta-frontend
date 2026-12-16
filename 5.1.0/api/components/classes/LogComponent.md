> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: LogComponent

Defined in: components/Log/LogComponent.tsx:12

## Extends

- `unknown`\<[`WidgetProps`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/WidgetProps.md)>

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

### WIDGET_CONFIG

#### Get Signature

```ts
get static WIDGET_CONFIG(): DefaultWidgetConfig;
```

Defined in: components/Log/LogComponent.tsx:13

##### Returns

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/5.1.0/api/stores/interfaces/DefaultWidgetConfig.md)

## Methods

### onClearClicked()

```ts
onClearClicked(): void;
```

Defined in: components/Log/LogComponent.tsx:27

#### Returns

`void`

***

### onLogLevelChanged()

```ts
onLogLevelChanged(event): void;
```

Defined in: components/Log/LogComponent.tsx:35

#### Parameters

##### event

`FormEvent`\<`HTMLSelectElement`>

#### Returns

`void`

***

### onTagClicked()

```ts
onTagClicked(tag): void;
```

Defined in: components/Log/LogComponent.tsx:31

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

Defined in: components/Log/LogComponent.tsx:67

#### Returns

`any`
