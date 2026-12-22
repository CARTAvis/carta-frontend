> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: CatalogWidgetLayoutSettings

Defined in: [src/stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:17](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/Widgets/CatalogWidget/CatalogWidgetStore.ts#L17)

State owned by one catalog widget rather than by the catalog it displays. The layout copy of a workspace keeps it.

## Properties

### catalogFileId?

```ts
catalogFileId?: number;
```

Defined in: [src/stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:21](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/Widgets/CatalogWidget/CatalogWidgetStore.ts#L21)

Kept for layouts written while a widget named its catalog by the file ID of the session that saved it.

***

### headerTableColumnWidths?

```ts
headerTableColumnWidths?: number[];
```

Defined in: [src/stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:24](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/Widgets/CatalogWidget/CatalogWidgetStore.ts#L24)

Widths of the header table's columns, as the user left them.

***

### settingsTabId?

```ts
settingsTabId?: CatalogSettingsTabs;
```

Defined in: [src/stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:27](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/Widgets/CatalogWidget/CatalogWidgetStore.ts#L27)

The settings section this widget was left on, for whichever catalog it shows. A Workspace keeps
the section of each catalog itself, since a Layout names no catalog.

***

### tableSeparatorPosition?

```ts
tableSeparatorPosition?: string;
```

Defined in: [src/stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:22](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/Widgets/CatalogWidget/CatalogWidgetStore.ts#L22)

***

### widgetId?

```ts
widgetId?: string;
```

Defined in: [src/stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:19](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/Widgets/CatalogWidget/CatalogWidgetStore.ts#L19)

The widget's own identity, stable across the sessions a workspace spans.
