> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: LogComponent

Defined in: components/Log/LogComponent.tsx:14

## Extends

- `unknown`\<[`WidgetProps`](https://cartavis.org/carta-frontend/api/stores/classes/WidgetProps.md)>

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

Defined in: components/Log/LogComponent.tsx:15

##### Returns

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/api/models/interfaces/DefaultWidgetConfig.md)

## Methods

### onClearClicked()

```ts
onClearClicked(): void;
```

Defined in: components/Log/LogComponent.tsx:29

#### Returns

`void`

***

### onLogLevelChanged()

```ts
onLogLevelChanged(event): void;
```

Defined in: components/Log/LogComponent.tsx:37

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

Defined in: components/Log/LogComponent.tsx:33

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

Defined in: components/Log/LogComponent.tsx:69

#### Returns

`any`
