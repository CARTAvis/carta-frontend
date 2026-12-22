> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: LayoutConfig

Defined in: [src/models/Layout/LayoutConfig.ts:12](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/models/Layout/LayoutConfig.ts#L12)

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

Defined in: [src/models/Layout/LayoutConfig.ts:16](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/models/Layout/LayoutConfig.ts#L16)

***

### layoutValidator

```ts
static layoutValidator: any;
```

Defined in: [src/models/Layout/LayoutConfig.ts:13](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/models/Layout/LayoutConfig.ts#L13)

***

### workspaceLayoutValidator

```ts
static workspaceLayoutValidator: any;
```

Defined in: [src/models/Layout/LayoutConfig.ts:15](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/models/Layout/LayoutConfig.ts#L15)

Validates the layout copy of a workspace, by the definition of the layout in the workspace schema.

## Methods

### createConfigToApply()

```ts
static createConfigToApply(
   newParentContent, 
   parentContent, 
   componentConfigs, 
   persistence
): void;
```

Defined in: [src/models/Layout/LayoutConfig.ts:318](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/models/Layout/LayoutConfig.ts#L318)

Legacy compatibility: Collects component configs from abstract layout tree.
Used when applying a layout to initialize widget stores before creating the FlexLayout model.

#### Parameters

##### newParentContent

`any`

##### parentContent

`any`

##### componentConfigs

`any`\[]

##### persistence

[`LayoutPersistence`](https://cartavis.org/carta-frontend/next/api/models/index.md#layoutpersistence)

the kind of layout. Only the layout copy of a workspace keeps a stack maximized.

#### Returns

`void`

***

### createConfigToSave()

```ts
static createConfigToSave(
   appStore, 
   modelJson, 
   persistence
): 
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

Defined in: [src/models/Layout/LayoutConfig.ts:208](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/models/Layout/LayoutConfig.ts#L208)

Creates the abstract config from the current FlexLayout model for saving. It names none of the
session's images.

#### Parameters

##### appStore

[`AppStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/AppStore.md)

##### modelJson

`any`

##### persistence

[`LayoutPersistence`](https://cartavis.org/carta-frontend/next/api/models/index.md#layoutpersistence)

the kind of layout. A regular layout keeps no maximized stack. It saves
the floating widgets in the order of the list of floating widgets, and
saves a position of 0 as an empty value. The layout
copy of a workspace also keeps the own ID of each widget and the settings
that only a workspace needs, a maximized stack, and a floating widget at
the left or top edge. It saves the floating widgets in their stacking order.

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
static createFlexLayoutModelJson(
   dockedConfig, 
   componentConfigs, 
   persistence
): IJsonModel;
```

Defined in: [src/models/Layout/LayoutConfig.ts:147](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/models/Layout/LayoutConfig.ts#L147)

Converts the app's abstract layout config into a FlexLayout IJsonModel.
Also collects component configs for initializing widget stores.

#### Parameters

##### dockedConfig

`any`

##### componentConfigs

`any`\[]

##### persistence

[`LayoutPersistence`](https://cartavis.org/carta-frontend/next/api/models/index.md#layoutpersistence)

the kind of layout.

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

Defined in: [src/models/Layout/LayoutConfig.ts:18](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/models/Layout/LayoutConfig.ts#L18)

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

Defined in: [src/models/Layout/LayoutConfig.ts:123](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/models/Layout/LayoutConfig.ts#L123)

#### Parameters

##### layoutName

`string`

##### layoutConfig

`any`

#### Returns

`boolean`

***

### prepareLayout()

```ts
static prepareLayout(layout, persistence): any;
```

Defined in: [src/models/Layout/LayoutConfig.ts:98](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/models/Layout/LayoutConfig.ts#L98)

Prepares a layout that is about to replace the live layout.

A regular layout is applied as it is. It is upgraded and validated
when it is loaded from the server or the local storage. A preset layout is in the current form.

The layout copy of a workspace is upgraded and validated without changing the caller's object.
Layout validation applies defaults, so validating the copy in place would mutate the
workspace. It is validated by the definition of the layout in the workspace schema, before the
current layout is cleared.

#### Parameters

##### layout

\| \{
`docked?`: `any`;
`floating?`: `any`\[];
`layoutVersion?`: `number`;
}
\| `null`
\| `undefined`

##### persistence

[`LayoutPersistence`](https://cartavis.org/carta-frontend/next/api/models/index.md#layoutpersistence)

#### Returns

`any`

the layout to apply, or undefined when there is none or the layout copy of a workspace is not valid.

***

### upgradeLayout()

```ts
static upgradeLayout(layout): void;
```

Defined in: [src/models/Layout/LayoutConfig.ts:55](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/models/Layout/LayoutConfig.ts#L55)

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
