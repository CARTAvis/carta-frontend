> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: LayoutConfig

Defined in: models/Layout/LayoutConfig.ts:11

## Constructors

### Constructor

```ts
new LayoutConfig(): LayoutConfig;
```

#### Returns

`LayoutConfig`

## Properties

### currentSchemaVersion

```ts
static currentSchemaVersion: number = 2;
```

Defined in: models/Layout/LayoutConfig.ts:13

***

### layoutValidator

```ts
static layoutValidator: any;
```

Defined in: models/Layout/LayoutConfig.ts:12

## Methods

### createConfigToApply()

```ts
static createConfigToApply(
   newParentContent, 
   parentContent, 
   componentConfigs
): void;
```

Defined in: models/Layout/LayoutConfig.ts:252

Legacy compatibility: Collects component configs from abstract layout tree.
Used when applying a layout to initialize widget stores before creating the FlexLayout model.

#### Parameters

##### newParentContent

`any`

##### parentContent

`any`

##### componentConfigs

`any`\[]

#### Returns

`void`

***

### createConfigToSave()

```ts
static createConfigToSave(appStore, modelJson): 
  | {
  docked: {
     content: any[];
     type: string;
  };
  floating: any[];
  layoutVersion: number;
}
  | null;
```

Defined in: models/Layout/LayoutConfig.ts:157

Creates the abstract config from the current FlexLayout model for saving.

#### Parameters

##### appStore

[`AppStore`](https://cartavis.org/carta-frontend/api/stores/classes/AppStore.md)

##### modelJson

`any`

#### Returns

\| \{
`docked`: \{
`content`: `any`\[];
`type`: `string`;
};
`floating`: `any`\[];
`layoutVersion`: `number`;
}
\| `null`

***

### createFlexLayoutModelJson()

```ts
static createFlexLayoutModelJson(dockedConfig, componentConfigs): IJsonModel;
```

Defined in: models/Layout/LayoutConfig.ts:105

Converts the app's abstract layout config into a FlexLayout IJsonModel.
Also collects component configs for initializing widget stores.

#### Parameters

##### dockedConfig

`any`

##### componentConfigs

`any`\[]

#### Returns

`IJsonModel`

***

### getPresetConfig()

```ts
static getPresetConfig(presetName): 
  | {
  docked: {
     content: object[];
     type: string;
  };
  floating: never[];
  layoutVersion: number;
}
  | null;
```

Defined in: models/Layout/LayoutConfig.ts:15

#### Parameters

##### presetName

`string`

#### Returns

\| \{
`docked`: \{
`content`: `object`\[];
`type`: `string`;
};
`floating`: `never`\[];
`layoutVersion`: `number`;
}
\| `null`

***

### isUserLayoutValid()

```ts
static isUserLayoutValid(layoutName, layoutConfig): boolean;
```

Defined in: models/Layout/LayoutConfig.ts:83

#### Parameters

##### layoutName

`string`

##### layoutConfig

`any`

#### Returns

`boolean`

***

### upgradeLayout()

```ts
static upgradeLayout(layout): void;
```

Defined in: models/Layout/LayoutConfig.ts:52

#### Parameters

##### layout

###### docked

`any`

###### floating

`any`

###### layoutVersion

`1` | `2`

#### Returns

`void`
