> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WidgetRegistration

Defined in: [src/models/Widget/Widget.ts:71](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/models/Widget/Widget.ts#L71)

## Properties

### component

```ts
component: ComponentType<DockedWidgetComponentProps>;
```

Defined in: [src/models/Widget/Widget.ts:74](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/models/Widget/Widget.ts#L74)

***

### config

```ts
config: DefaultWidgetConfig;
```

Defined in: [src/models/Widget/Widget.ts:72](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/models/Widget/Widget.ts#L72)

***

### createStore?

```ts
createStore?: () => object;
```

Defined in: [src/models/Widget/Widget.ts:76](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/models/Widget/Widget.ts#L76)

Creates the store for each instance of the widget. A widget without `createStore` either has only one instance, or creates its stores itself.

#### Returns

`object`

***

### settingsConfig?

```ts
settingsConfig?: DefaultWidgetConfig;
```

Defined in: [src/models/Widget/Widget.ts:73](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/models/Widget/Widget.ts#L73)
