> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: LayoutStore

Defined in: [src/stores/LayoutStore/LayoutStore.ts:12](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/LayoutStore/LayoutStore.ts#L12)

## Properties

### currentLayoutName

```ts
currentLayoutName: string;
```

Defined in: [src/stores/LayoutStore/LayoutStore.ts:31](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/LayoutStore/LayoutStore.ts#L31)

***

### hasServerSupport

```ts
hasServerSupport: boolean = false;
```

Defined in: [src/stores/LayoutStore/LayoutStore.ts:33](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/LayoutStore/LayoutStore.ts#L33)

***

### layoutDialogMode

```ts
layoutDialogMode: 
  | LayoutDialogMode
  | undefined = LayoutDialogMode.Layout;
```

Defined in: [src/stores/LayoutStore/LayoutStore.ts:34](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/LayoutStore/LayoutStore.ts#L34)

***

### layoutModel

```ts
layoutModel: any = null;
```

Defined in: [src/stores/LayoutStore/LayoutStore.ts:25](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/LayoutStore/LayoutStore.ts#L25)

***

### layoutRef

```ts
layoutRef: RefObject<any>;
```

Defined in: [src/stores/LayoutStore/LayoutStore.ts:37](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/LayoutStore/LayoutStore.ts#L37)

***

### TOASTER_TIMEOUT

```ts
readonly static TOASTER_TIMEOUT: 1500 = 1500;
```

Defined in: [src/stores/LayoutStore/LayoutStore.ts:22](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/LayoutStore/LayoutStore.ts#L22)

## Accessors

### allLayoutNames

#### Get Signature

```ts
get allLayoutNames(): string[];
```

Defined in: [src/stores/LayoutStore/LayoutStore.ts:78](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/LayoutStore/LayoutStore.ts#L78)

##### Returns

`string`\[]

***

### hasPopoutWidget

#### Get Signature

```ts
get hasPopoutWidget(): boolean;
```

Defined in: [src/stores/LayoutStore/LayoutStore.ts:95](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/LayoutStore/LayoutStore.ts#L95)

##### Returns

`boolean`

***

### numSavedLayouts

#### Get Signature

```ts
get numSavedLayouts(): number;
```

Defined in: [src/stores/LayoutStore/LayoutStore.ts:91](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/LayoutStore/LayoutStore.ts#L91)

##### Returns

`number`

***

### orderedLayoutNames

#### Get Signature

```ts
get orderedLayoutNames(): string[];
```

Defined in: [src/stores/LayoutStore/LayoutStore.ts:86](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/LayoutStore/LayoutStore.ts#L86)

##### Returns

`string`\[]

***

### userLayoutNames

#### Get Signature

```ts
get userLayoutNames(): string[];
```

Defined in: [src/stores/LayoutStore/LayoutStore.ts:82](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/LayoutStore/LayoutStore.ts#L82)

##### Returns

`string`\[]

***

### Instance

#### Get Signature

```ts
get static Instance(): LayoutStore;
```

Defined in: [src/stores/LayoutStore/LayoutStore.ts:15](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/LayoutStore/LayoutStore.ts#L15)

##### Returns

`LayoutStore`

## Methods

### applyLayout()

```ts
applyLayout(layoutName): boolean;
```

Defined in: [src/stores/LayoutStore/LayoutStore.ts:117](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/LayoutStore/LayoutStore.ts#L117)

#### Parameters

##### layoutName

`string`

#### Returns

`boolean`

***

### applyLayoutConfig()

```ts
applyLayoutConfig(
   config, 
   layoutName?, 
   persistence?, 
   problems?
): boolean;
```

Defined in: [src/stores/LayoutStore/LayoutStore.ts:138](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/LayoutStore/LayoutStore.ts#L138)

Put a layout config in place, replacing every widget the session is showing.

#### Parameters

##### config

\| \{
`docked?`: `any`;
`floating?`: `any`\[];
}
\| `null`
\| `undefined`

the layout: a saved layout, or the layout copy of a workspace.

##### layoutName?

`string` = `""`

the saved layout it came from, or "" for the layout copy of a workspace.

##### persistence?

[`LayoutPersistence`](https://cartavis.org/carta-frontend/next/api/models/index.md#layoutpersistence) = `"regular"`

the kind of layout. A regular layout is applied as it is. The
layout copy of a workspace is validated by the workspace schema, and also
applies what only a workspace keeps, such as the image view grid and the
WCS overlay.

##### problems?

`string`\[] = `[]`

receives what could not be applied as the layout saved it. Only the layout
copy of a workspace can have such problems.

#### Returns

`boolean`

whether the layout could be applied.

***

### currentLayoutConfig()

```ts
currentLayoutConfig(persistence?): 
  | {
  docked: any;
  floating: any[];
  layoutVersion: number;
}
  | undefined;
```

Defined in: [src/stores/LayoutStore/LayoutStore.ts:216](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/LayoutStore/LayoutStore.ts#L216)

The layout the session is showing.

#### Parameters

##### persistence?

[`LayoutPersistence`](https://cartavis.org/carta-frontend/next/api/models/index.md#layoutpersistence) = `"regular"`

the kind of layout to write. A workspace writes its own copy of the layout.

#### Returns

\| \{
`docked`: `any`;
`floating`: `any`\[];
`layoutVersion`: `number`;
}
\| `undefined`

***

### deleteLayout()

```ts
deleteLayout(layoutName): Generator<void | Promise<any>, void, unknown>;
```

Defined in: [src/stores/LayoutStore/LayoutStore.ts:342](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/LayoutStore/LayoutStore.ts#L342)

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
| undefined>, boolean, unknown>;
```

Defined in: [src/stores/LayoutStore/LayoutStore.ts:53](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/LayoutStore/LayoutStore.ts#L53)

Loads the layouts of the user. Returns whether they could be loaded.

#### Returns

`Generator`\<`Promise`\<
\| \{
}
\| `undefined`>, `boolean`, `unknown`>

***

### isComponentHidden()

```ts
isComponentHidden(component): boolean;
```

Defined in: [src/stores/LayoutStore/LayoutStore.ts:188](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/LayoutStore/LayoutStore.ts#L188)

Returns whether the layout shows no widget of the kind `component`, for example when the widget
is closed, behind another tab, in a closed border, or hidden by another maximized tab set.
Returns false when there is no layout yet, because it is then not known. The layout marks the
selected tab of each tab set as shown when it draws it, so call this after the layout is drawn.

#### Parameters

##### component

`string`

#### Returns

`boolean`

***

### layoutExists()

```ts
layoutExists(layoutName): boolean;
```

Defined in: [src/stores/LayoutStore/LayoutStore.ts:44](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/LayoutStore/LayoutStore.ts#L44)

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

Defined in: [src/stores/LayoutStore/LayoutStore.ts:278](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/LayoutStore/LayoutStore.ts#L278)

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
saveLayout(): Generator<Promise<boolean>, boolean, unknown>;
```

Defined in: [src/stores/LayoutStore/LayoutStore.ts:225](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/LayoutStore/LayoutStore.ts#L225)

Saves the current layout under the name to be saved. Returns whether it was saved.

#### Returns

`Generator`\<`Promise`\<`boolean`>, `boolean`, `unknown`>

***

### setLayoutToBeSaved()

```ts
setLayoutToBeSaved(layoutName): void;
```

Defined in: [src/stores/LayoutStore/LayoutStore.ts:48](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/LayoutStore/LayoutStore.ts#L48)

#### Parameters

##### layoutName

`string`

#### Returns

`void`
