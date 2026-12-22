> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: CatalogWidgetStore

Defined in: [src/stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:30](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/CatalogWidget/CatalogWidgetStore.ts#L30)

## Constructors

### Constructor

```ts
new CatalogWidgetStore(widgetId?): CatalogWidgetStore;
```

Defined in: [src/stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:50](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/CatalogWidget/CatalogWidgetStore.ts#L50)

#### Parameters

##### widgetId?

`string` = `""`

#### Returns

`CatalogWidgetStore`

## Properties

### headerTableColumnWidths

```ts
headerTableColumnWidths: number[];
```

Defined in: [src/stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:40](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/CatalogWidget/CatalogWidgetStore.ts#L40)

Widths of the header table's columns. The table lists the catalog's columns but belongs to the
widget showing it, so two widgets on one catalog size their headers independently.

***

### tableSeparatorPosition

```ts
tableSeparatorPosition: string = PreferenceStore.Instance.catalogTableSeparatorPosition;
```

Defined in: [src/stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:35](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/CatalogWidget/CatalogWidgetStore.ts#L35)

***

### widgetId

```ts
widgetId: string;
```

Defined in: [src/stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:34](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/CatalogWidget/CatalogWidgetStore.ts#L34)

## Methods

### applyLayoutSettings()

```ts
applyLayoutSettings(settings, shownCatalogFileId?): void;
```

Defined in: [src/stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:160](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/CatalogWidget/CatalogWidgetStore.ts#L160)

Put back what a layout held for this widget.

Which catalog the widget is on is settled before this is called, and is not read out of the
settings here: a section the widget was left on is kept per catalog, and filing it under an
ID that is about to be replaced files it where nothing looks for it.

#### Parameters

##### settings

\| [`CatalogWidgetLayoutSettings`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogWidgetLayoutSettings.md)
\| `null`
\| `undefined`

##### shownCatalogFileId?

`number`

#### Returns

`void`

***

### applyWorkspaceSettingsTabs()

```ts
applyWorkspaceSettingsTabs(settingsTabs): void;
```

Defined in: [src/stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:144](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/CatalogWidget/CatalogWidgetStore.ts#L144)

Put back the section of each catalog a Workspace kept, for the catalogs it brought back.

#### Parameters

##### settingsTabs

`Record`\<`string`, `number`>

#### Returns

`void`

***

### forgetCatalog()

```ts
forgetCatalog(catalogFileId): void;
```

Defined in: [src/stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:92](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/CatalogWidget/CatalogWidgetStore.ts#L92)

Drop the section kept for a catalog that has closed: its file ID goes to the next one opened.

#### Parameters

##### catalogFileId

`number`

#### Returns

`void`

***

### setHeaderTableColumnWidth()

```ts
setHeaderTableColumnWidth(index, width): void;
```

Defined in: [src/stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:64](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/CatalogWidget/CatalogWidgetStore.ts#L64)

Resize one header table column, growing the widths to cover every column if they do not yet.

#### Parameters

##### index

`number`

##### width

`number`

#### Returns

`void`

***

### setSettingsTab()

```ts
setSettingsTab(catalogFileId, tabId): void;
```

Defined in: [src/stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:83](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/CatalogWidget/CatalogWidgetStore.ts#L83)

#### Parameters

##### catalogFileId

`number` | `undefined`

##### tabId

[`CatalogSettingsTabs`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/CatalogSettingsTabs.md)

#### Returns

`void`

***

### setTableSeparatorPosition()

```ts
setTableSeparatorPosition(position): void;
```

Defined in: [src/stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:59](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/CatalogWidget/CatalogWidgetStore.ts#L59)

#### Parameters

##### position

`string`

#### Returns

`void`

***

### settingsTabFor()

```ts
settingsTabFor(catalogFileId): CatalogSettingsTabs;
```

Defined in: [src/stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:79](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/CatalogWidget/CatalogWidgetStore.ts#L79)

The settings section this widget was left on for one catalog.

#### Parameters

##### catalogFileId

`number` | `undefined`

#### Returns

[`CatalogSettingsTabs`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/CatalogSettingsTabs.md)

***

### setWidgetId()

```ts
setWidgetId(widgetId): void;
```

Defined in: [src/stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:55](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/CatalogWidget/CatalogWidgetStore.ts#L55)

#### Parameters

##### widgetId

`string`

#### Returns

`void`

***

### toLayoutSettings()

```ts
toLayoutSettings(shownCatalogFileId?): CatalogWidgetLayoutSettings;
```

Defined in: [src/stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:120](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/CatalogWidget/CatalogWidgetStore.ts#L120)

#### Parameters

##### shownCatalogFileId?

`number`

the catalog the widget shows, whose section the layout keeps.

#### Returns

[`CatalogWidgetLayoutSettings`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogWidgetLayoutSettings.md)

***

### toRegularLayoutSettings()

```ts
toRegularLayoutSettings(shownCatalogFileId, displayStore): 
  | CatalogWidgetRegularLayoutSettings
  | undefined;
```

Defined in: [src/stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:103](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/CatalogWidget/CatalogWidgetStore.ts#L103)

Returns what a regular layout keeps for this widget. When the widget shows no catalog, it
returns undefined, and the layout keeps no settings for the widget.

#### Parameters

##### shownCatalogFileId

`number` | `undefined`

the catalog the widget shows.

##### displayStore

[`CatalogDisplayStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/CatalogDisplayStore.md) | `undefined`

the display store of that catalog.

#### Returns

\| [`CatalogWidgetRegularLayoutSettings`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogWidgetRegularLayoutSettings.md)
\| `undefined`

***

### workspaceSettingsTabs()

```ts
workspaceSettingsTabs(): Record<string, CatalogSettingsTabs>;
```

Defined in: [src/stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:131](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/CatalogWidget/CatalogWidgetStore.ts#L131)

The settings section of each catalog the widget has shown, by the Workspace's own ID for that
catalog: the file IDs of a session are handed out again to other catalogs when it is reopened.

#### Returns

`Record`\<`string`, [`CatalogSettingsTabs`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/CatalogSettingsTabs.md)>
