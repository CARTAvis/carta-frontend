> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: LayoutStore

Defined in: stores/LayoutStore/LayoutStore.ts:12

## Properties

### currentLayoutName

```ts
currentLayoutName: string;
```

Defined in: stores/LayoutStore/LayoutStore.ts:26

***

### hasServerSupport

```ts
hasServerSupport: boolean = false;
```

Defined in: stores/LayoutStore/LayoutStore.ts:28

***

### layoutDialogMode

```ts
layoutDialogMode: 
  | LayoutDialogMode
  | undefined = LayoutDialogMode.Layout;
```

Defined in: stores/LayoutStore/LayoutStore.ts:29

***

### layoutModel

```ts
layoutModel: any = null;
```

Defined in: stores/LayoutStore/LayoutStore.ts:25

***

### layoutRef

```ts
layoutRef: RefObject<Layout>;
```

Defined in: stores/LayoutStore/LayoutStore.ts:32

***

### TOASTER_TIMEOUT

```ts
readonly static TOASTER_TIMEOUT: 1500 = 1500;
```

Defined in: stores/LayoutStore/LayoutStore.ts:22

## Accessors

### allLayoutNames

#### Get Signature

```ts
get allLayoutNames(): string[];
```

Defined in: stores/LayoutStore/LayoutStore.ts:70

##### Returns

`string`\[]

***

### hasPopoutWidget

#### Get Signature

```ts
get hasPopoutWidget(): boolean;
```

Defined in: stores/LayoutStore/LayoutStore.ts:87

##### Returns

`boolean`

***

### numSavedLayouts

#### Get Signature

```ts
get numSavedLayouts(): number;
```

Defined in: stores/LayoutStore/LayoutStore.ts:83

##### Returns

`number`

***

### orderedLayoutNames

#### Get Signature

```ts
get orderedLayoutNames(): string[];
```

Defined in: stores/LayoutStore/LayoutStore.ts:78

##### Returns

`string`\[]

***

### userLayoutNames

#### Get Signature

```ts
get userLayoutNames(): string[];
```

Defined in: stores/LayoutStore/LayoutStore.ts:74

##### Returns

`string`\[]

***

### Instance

#### Get Signature

```ts
get static Instance(): LayoutStore;
```

Defined in: stores/LayoutStore/LayoutStore.ts:15

##### Returns

`LayoutStore`

## Methods

### applyLayout()

```ts
applyLayout(layoutName): boolean;
```

Defined in: stores/LayoutStore/LayoutStore.ts:102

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

Defined in: stores/LayoutStore/LayoutStore.ts:255

#### Parameters

##### layoutName

`string`

#### Returns

`Generator`\<`void` | `Promise`\<`any`>, `void`, `unknown`>

***

### fetchLayouts()

```ts
fetchLayouts(): Generator<Promise<
  | {
}
| undefined>, void, unknown>;
```

Defined in: stores/LayoutStore/LayoutStore.ts:47

#### Returns

`Generator`\<`Promise`\<
\| \{
}
\| `undefined`>, `void`, `unknown`>

***

### layoutExists()

```ts
layoutExists(layoutName): boolean;
```

Defined in: stores/LayoutStore/LayoutStore.ts:39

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

Defined in: stores/LayoutStore/LayoutStore.ts:198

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

Defined in: stores/LayoutStore/LayoutStore.ts:139

#### Returns

`Generator`\<`Promise`\<`boolean`>, `void`, `unknown`>

***

### setLayoutToBeSaved()

```ts
setLayoutToBeSaved(layoutName): void;
```

Defined in: stores/LayoutStore/LayoutStore.ts:43

#### Parameters

##### layoutName

`string`

#### Returns

`void`
