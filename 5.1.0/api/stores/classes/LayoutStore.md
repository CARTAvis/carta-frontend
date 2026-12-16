> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: LayoutStore

Defined in: stores/LayoutStore/LayoutStore.ts:16

## Properties

### currentLayoutName

```ts
currentLayoutName: string;
```

Defined in: stores/LayoutStore/LayoutStore.ts:31

***

### dockedLayout

```ts
dockedLayout: any;
```

Defined in: stores/LayoutStore/LayoutStore.ts:30

***

### layoutDialogMode

```ts
layoutDialogMode: LayoutDialogMode;
```

Defined in: stores/LayoutStore/LayoutStore.ts:34

***

### supportsServer

```ts
supportsServer: boolean;
```

Defined in: stores/LayoutStore/LayoutStore.ts:33

***

### ToasterTimeout

```ts
readonly static ToasterTimeout: 1500 = 1500;
```

Defined in: stores/LayoutStore/LayoutStore.ts:26

## Accessors

### allLayoutNames

#### Get Signature

```ts
get allLayoutNames(): string[];
```

Defined in: stores/LayoutStore/LayoutStore.ts:77

##### Returns

`string`\[]

***

### numSavedLayouts

#### Get Signature

```ts
get numSavedLayouts(): number;
```

Defined in: stores/LayoutStore/LayoutStore.ts:90

##### Returns

`number`

***

### orderedLayoutNames

#### Get Signature

```ts
get orderedLayoutNames(): string[];
```

Defined in: stores/LayoutStore/LayoutStore.ts:85

##### Returns

`string`\[]

***

### userLayoutNames

#### Get Signature

```ts
get userLayoutNames(): string[];
```

Defined in: stores/LayoutStore/LayoutStore.ts:81

##### Returns

`string`\[]

***

### Instance

#### Get Signature

```ts
get static Instance(): LayoutStore;
```

Defined in: stores/LayoutStore/LayoutStore.ts:19

##### Returns

`LayoutStore`

## Methods

### applyLayout()

```ts
applyLayout(layoutName): boolean;
```

Defined in: stores/LayoutStore/LayoutStore.ts:94

#### Parameters

##### layoutName

`string`

#### Returns

`boolean`

***

### deleteLayout()

```ts
deleteLayout(layoutName): Generator<void | Promise<any>, void, unknown>;
```

Defined in: stores/LayoutStore/LayoutStore.ts:257

#### Parameters

##### layoutName

`string`

#### Returns

`Generator`\<`void` | `Promise`\<`any`>, `void`, `unknown`>

***

### fetchLayouts()

```ts
fetchLayouts(): Generator<Promise<{
}>, void, unknown>;
```

Defined in: stores/LayoutStore/LayoutStore.ts:54

#### Returns

`Generator`\<`Promise`\<\{
}>, `void`, `unknown`>

***

### layoutExists()

```ts
layoutExists(layoutName): boolean;
```

Defined in: stores/LayoutStore/LayoutStore.ts:46

#### Parameters

##### layoutName

`string`

#### Returns

`boolean`

***

### renameLayout()

```ts
renameLayout(oldName, newName): Generator<void | Promise<any>, void, unknown>;
```

Defined in: stores/LayoutStore/LayoutStore.ts:200

#### Parameters

##### oldName

`string`

##### newName

`string`

#### Returns

`Generator`\<`void` | `Promise`\<`any`>, `void`, `unknown`>

***

### saveLayout()

```ts
saveLayout(): Generator<Promise<boolean>, void, unknown>;
```

Defined in: stores/LayoutStore/LayoutStore.ts:146

#### Returns

`Generator`\<`Promise`\<`boolean`>, `void`, `unknown`>

***

### setLayoutToBeSaved()

```ts
setLayoutToBeSaved(layoutName): void;
```

Defined in: stores/LayoutStore/LayoutStore.ts:50

#### Parameters

##### layoutName

`string`

#### Returns

`void`
