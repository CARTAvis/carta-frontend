> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: ConfigurableStore\<TConfig, TInput>

Defined in: [src/models/Config/ConfigurableStore.ts:14](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Config/ConfigurableStore.ts#L14)

A store whose state can be saved as a config and applied again.

`TInput` is the type that [ConfigurableStore.applyConfig](#applyconfig) accepts. It is the config itself
when the config is validated before it reaches the store. It is [Persisted](https://cartavis.org/carta-frontend/next/api/models/index.md#persisted) when the store
validates the config.

## Type Parameters

### TConfig

`TConfig`

### TInput

`TInput` = `TConfig`

## Methods

### applyConfig()

```ts
applyConfig(config): void;
```

Defined in: [src/models/Config/ConfigurableStore.ts:16](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Config/ConfigurableStore.ts#L16)

#### Parameters

##### config

`TInput`

#### Returns

`void`

***

### toConfig()

```ts
toConfig(): TConfig;
```

Defined in: [src/models/Config/ConfigurableStore.ts:15](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Config/ConfigurableStore.ts#L15)

#### Returns

`TConfig`
