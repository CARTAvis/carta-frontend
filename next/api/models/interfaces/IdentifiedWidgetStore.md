> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: IdentifiedWidgetStore

Defined in: [src/models/Config/ConfigurableStore.ts:24](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/models/Config/ConfigurableStore.ts#L24)

A widget store that carries the widget's own ID. The Widget Config of the widget is saved under
this ID. This ID stays the same across sessions. The ID that the layout engine gives the widget
changes each time an arrangement is applied.

## Extended by

- [`WorkspaceConfigurableWidget`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md)

## Properties

### widgetId

```ts
widgetId: string;
```

Defined in: [src/models/Config/ConfigurableStore.ts:25](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/models/Config/ConfigurableStore.ts#L25)
