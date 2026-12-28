> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WidgetRegistration

Defined in: [src/models/Widget/Widget.ts:70](https://github.com/CARTAvis/carta-frontend/blob/5f8f8adbab9086ced3977bc4f2021c7e5ad2f3f3/src/models/Widget/Widget.ts#L70)

## Properties

### component

```ts
component: ComponentType<DockedWidgetComponentProps>;
```

Defined in: [src/models/Widget/Widget.ts:73](https://github.com/CARTAvis/carta-frontend/blob/5f8f8adbab9086ced3977bc4f2021c7e5ad2f3f3/src/models/Widget/Widget.ts#L73)

***

### config

```ts
config: DefaultWidgetConfig;
```

Defined in: [src/models/Widget/Widget.ts:71](https://github.com/CARTAvis/carta-frontend/blob/5f8f8adbab9086ced3977bc4f2021c7e5ad2f3f3/src/models/Widget/Widget.ts#L71)

***

### createStore?

```ts
createStore?: () => object;
```

Defined in: [src/models/Widget/Widget.ts:75](https://github.com/CARTAvis/carta-frontend/blob/5f8f8adbab9086ced3977bc4f2021c7e5ad2f3f3/src/models/Widget/Widget.ts#L75)

Creates the store for each instance of the widget. A widget without `createStore` either has only one instance, or creates its stores itself.

#### Returns

`object`

***

### settingsConfig?

```ts
settingsConfig?: DefaultWidgetConfig;
```

Defined in: [src/models/Widget/Widget.ts:72](https://github.com/CARTAvis/carta-frontend/blob/5f8f8adbab9086ced3977bc4f2021c7e5ad2f3f3/src/models/Widget/Widget.ts#L72)
