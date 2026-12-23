> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: LayerListWidgetConfig

Defined in: [src/stores/Widgets/LayerListWidgetStore/LayerListWidgetStore.ts:12](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/LayerListWidgetStore/LayerListWidgetStore.ts#L12)

What the layout copy of a workspace keeps of an Image List widget. A regular layout keeps nothing of it.

## Properties

### columnWidths

```ts
columnWidths: number[];
```

Defined in: [src/stores/Widgets/LayerListWidgetStore/LayerListWidgetStore.ts:18](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/LayerListWidgetStore/LayerListWidgetStore.ts#L18)

The widths of the columns of the image list, in pixels.

***

### restFrequencyImageIndex?

```ts
restFrequencyImageIndex?: number;
```

Defined in: [src/stores/Widgets/LayerListWidgetStore/LayerListWidgetStore.ts:16](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/LayerListWidgetStore/LayerListWidgetStore.ts#L16)

The image that the rest frequency tab shows, by its place among the images that the workspace saves. Left out for the active image.

***

### settingsTabId

```ts
settingsTabId: LayerListSettingsTabs;
```

Defined in: [src/stores/Widgets/LayerListWidgetStore/LayerListWidgetStore.ts:14](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/LayerListWidgetStore/LayerListWidgetStore.ts#L14)

The tab of the settings panel.

***

### widgetId?

```ts
widgetId?: string;
```

Defined in: [src/stores/Widgets/LayerListWidgetStore/LayerListWidgetStore.ts:20](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/LayerListWidgetStore/LayerListWidgetStore.ts#L20)

The own ID of the widget. A workspace finds the widget of a settings panel by this ID.
