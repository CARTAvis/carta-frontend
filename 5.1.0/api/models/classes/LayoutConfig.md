> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: LayoutConfig

Defined in: models/Layout/LayoutConfig.ts:150

## Constructors

### Constructor

```ts
new LayoutConfig(): LayoutConfig;
```

#### Returns

`LayoutConfig`

## Properties

### CurrentSchemaVersion

```ts
static CurrentSchemaVersion: number = 2;
```

Defined in: models/Layout/LayoutConfig.ts:152

***

### LayoutValidator

```ts
static LayoutValidator: any;
```

Defined in: models/Layout/LayoutConfig.ts:151

## Methods

### CreateConfigToApply()

```ts
static CreateConfigToApply(
   newParentContent, 
   parentContent, 
   componentConfigs
): void;
```

Defined in: models/Layout/LayoutConfig.ts:348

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

### CreateConfigToSave()

```ts
static CreateConfigToSave(appStore, rootConfig): object;
```

Defined in: models/Layout/LayoutConfig.ts:233

#### Parameters

##### appStore

[`AppStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/AppStore.md)

##### rootConfig

`any`

#### Returns

`object`

##### docked

```ts
docked: object;
```

###### docked.content

```ts
content: any[] = [];
```

###### docked.type

```ts
type: any = rootConfig.type;
```

##### floating

```ts
floating: any[];
```

##### layoutVersion

```ts
layoutVersion: number = LayoutConfig.CurrentSchemaVersion;
```

***

### GetPresetConfig()

```ts
static GetPresetConfig(presetName): object;
```

Defined in: models/Layout/LayoutConfig.ts:154

#### Parameters

##### presetName

`string`

#### Returns

`object`

##### docked

```ts
docked: object;
```

###### docked.content

```ts
content: (
  | {
  content: any[];
  type: string;
  width: number;
}
  | {
  content: any;
  type: string;
  width?: undefined;
})[];
```

###### docked.type

```ts
type: string = "row";
```

##### floating

```ts
floating: any[] = [];
```

##### layoutVersion

```ts
layoutVersion: number = LayoutConfig.CurrentSchemaVersion;
```

***

### IsUserLayoutValid()

```ts
static IsUserLayoutValid(layoutName, layoutConfig): boolean;
```

Defined in: models/Layout/LayoutConfig.ts:215

#### Parameters

##### layoutName

`string`

##### layoutConfig

`any`

#### Returns

`boolean`

***

### UpgradeLayout()

```ts
static UpgradeLayout(layout): void;
```

Defined in: models/Layout/LayoutConfig.ts:184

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
