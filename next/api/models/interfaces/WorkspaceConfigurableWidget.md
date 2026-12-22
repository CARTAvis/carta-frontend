> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WorkspaceConfigurableWidget\<TConfig>

Defined in: [src/models/Widget/WidgetWorkspaceConfig.ts:94](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Widget/WidgetWorkspaceConfig.ts#L94)

A widget store that saves a Widget Config in a workspace.

A restore applies the config in three steps:

1. Point the widget at its image and region.
2. Apply what the widget shows of them.
3. Zoom the widget to its saved range.

Each step can reset the result of a later step, so the widget settles between the steps. Each
step returns the problems as sentences about the widget. The third step can return nothing when
it has no problems. When the first step has problems, the third step does not apply the zoom
range. A widget can also skip the zoom when the second step has problems.

## Extends

- [`IdentifiedWidgetStore`](https://cartavis.org/carta-frontend/next/api/models/interfaces/IdentifiedWidgetStore.md)

## Type Parameters

### TConfig

`TConfig`

## Properties

### tabTitle?

```ts
readonly tabTitle?: string;
```

Defined in: [src/models/Widget/WidgetWorkspaceConfig.ts:99](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Widget/WidgetWorkspaceConfig.ts#L99)

The title of the widget's tab, when it depends on the image or region that the widget shows.
A tab that is not shown is not mounted, so the restore names it from this title.

***

### widgetId

```ts
widgetId: string;
```

Defined in: [src/models/Config/ConfigurableStore.ts:25](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Config/ConfigurableStore.ts#L25)

#### Inherited from

[`IdentifiedWidgetStore`](https://cartavis.org/carta-frontend/next/api/models/interfaces/IdentifiedWidgetStore.md).[`widgetId`](https://cartavis.org/carta-frontend/next/api/models/interfaces/IdentifiedWidgetStore.md#widgetid)

## Methods

### applyWorkspaceBinding()

```ts
applyWorkspaceBinding(config, ids): string[];
```

Defined in: [src/models/Widget/WidgetWorkspaceConfig.ts:101](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Widget/WidgetWorkspaceConfig.ts#L101)

#### Parameters

##### config

`TConfig`

##### ids

[`WorkspaceIdReader`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceIdReader.md)

#### Returns

`string`\[]

***

### applyWorkspaceConfig()

```ts
applyWorkspaceConfig(config, ids): string[];
```

Defined in: [src/models/Widget/WidgetWorkspaceConfig.ts:102](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Widget/WidgetWorkspaceConfig.ts#L102)

#### Parameters

##### config

`TConfig`

##### ids

[`WorkspaceIdReader`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceIdReader.md)

#### Returns

`string`\[]

***

### applyWorkspaceView()

```ts
applyWorkspaceView(config, ids): void | string[];
```

Defined in: [src/models/Widget/WidgetWorkspaceConfig.ts:103](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Widget/WidgetWorkspaceConfig.ts#L103)

#### Parameters

##### config

`TConfig`

##### ids

[`WorkspaceIdReader`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceIdReader.md)

#### Returns

`void` | `string`\[]

***

### restoreWorkspaceResult()?

```ts
restoreWorkspaceResult?(config, isWanted?): Promise<string[]>;
```

Defined in: [src/models/Widget/WidgetWorkspaceConfig.ts:113](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Widget/WidgetWorkspaceConfig.ts#L113)

Fetches again the data that the widget showed and that the workspace does not save, such as
the result of an online query. Runs after the other steps.

#### Parameters

##### config

`TConfig`

##### isWanted?

() => `boolean`

returns false when the restore no longer waits for the result, because the
user skipped the wait or another workspace started to load. The widget then
does not apply the saved settings of the result.

#### Returns

`Promise`\<`string`\[]>

the problems, as sentences about the widget.

***

### toWorkspaceConfig()

```ts
toWorkspaceConfig(ids): TConfig;
```

Defined in: [src/models/Widget/WidgetWorkspaceConfig.ts:100](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Widget/WidgetWorkspaceConfig.ts#L100)

#### Parameters

##### ids

[`WorkspaceIdWriter`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceIdWriter.md)

#### Returns

`TConfig`
