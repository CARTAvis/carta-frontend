> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: StatsWidgetConfig

Defined in: [src/stores/Widgets/StatsWidgetStore/StatsWidgetStore.ts:10](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/Widgets/StatsWidgetStore/StatsWidgetStore.ts#L10)

The settings that a statistics widget saves in the layout copy of a workspace. A regular layout saves no settings for it.

## Properties

### widgetId

```ts
widgetId: string;
```

Defined in: [src/stores/Widgets/StatsWidgetStore/StatsWidgetStore.ts:12](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/Widgets/StatsWidgetStore/StatsWidgetStore.ts#L12)

The own ID of the widget. It stays the same in every session that restores the workspace.
