> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WorkspaceLayoutConfigurable\<TConfig>

Defined in: [src/models/Config/ConfigurableStore.ts:42](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/models/Config/ConfigurableStore.ts#L42)

A widget store that keeps more settings in the layout copy of a workspace than in a regular
layout. `toWorkspaceLayoutConfig` returns the settings of a regular layout and the extra
settings. `applyWorkspaceLayoutConfig` applies them.

## Type Parameters

### TConfig

`TConfig`

## Methods

### applyWorkspaceLayoutConfig()

```ts
applyWorkspaceLayoutConfig(config): void;
```

Defined in: [src/models/Config/ConfigurableStore.ts:44](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/models/Config/ConfigurableStore.ts#L44)

#### Parameters

##### config

[`Persisted`](https://cartavis.org/carta-frontend/next/api/models/index.md#persisted)\<`TConfig`>

#### Returns

`void`

***

### toWorkspaceLayoutConfig()

```ts
toWorkspaceLayoutConfig(): TConfig;
```

Defined in: [src/models/Config/ConfigurableStore.ts:43](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/models/Config/ConfigurableStore.ts#L43)

#### Returns

`TConfig`
