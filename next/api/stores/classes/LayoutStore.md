> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: LayoutStore

Defined in: [src/stores/LayoutStore/LayoutStore.ts:13](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/LayoutStore/LayoutStore.ts#L13)

## Properties

### currentLayoutName

```ts
currentLayoutName: string;
```

Defined in: [src/stores/LayoutStore/LayoutStore.ts:32](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/LayoutStore/LayoutStore.ts#L32)

***

### hasServerSupport

```ts
hasServerSupport: boolean = false;
```

Defined in: [src/stores/LayoutStore/LayoutStore.ts:34](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/LayoutStore/LayoutStore.ts#L34)

***

### layoutDialogMode

```ts
layoutDialogMode: 
  | LayoutDialogMode
  | undefined = LayoutDialogMode.Layout;
```

Defined in: [src/stores/LayoutStore/LayoutStore.ts:35](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/LayoutStore/LayoutStore.ts#L35)

***

### layoutModel

```ts
layoutModel: any = null;
```

Defined in: [src/stores/LayoutStore/LayoutStore.ts:26](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/LayoutStore/LayoutStore.ts#L26)

***

### layoutRef

```ts
layoutRef: RefObject<any>;
```

Defined in: [src/stores/LayoutStore/LayoutStore.ts:38](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/LayoutStore/LayoutStore.ts#L38)

***

### TOASTER_TIMEOUT

```ts
readonly static TOASTER_TIMEOUT: 1500 = 1500;
```

Defined in: [src/stores/LayoutStore/LayoutStore.ts:23](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/LayoutStore/LayoutStore.ts#L23)

## Accessors

### allLayoutNames

#### Get Signature

```ts
get allLayoutNames(): string[];
```

Defined in: [src/stores/LayoutStore/LayoutStore.ts:79](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/LayoutStore/LayoutStore.ts#L79)

##### Returns

`string`\[]

***

### hasPopoutWidget

#### Get Signature

```ts
get hasPopoutWidget(): boolean;
```

Defined in: [src/stores/LayoutStore/LayoutStore.ts:96](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/LayoutStore/LayoutStore.ts#L96)

##### Returns

`boolean`

***

### numSavedLayouts

#### Get Signature

```ts
get numSavedLayouts(): number;
```

Defined in: [src/stores/LayoutStore/LayoutStore.ts:92](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/LayoutStore/LayoutStore.ts#L92)

##### Returns

`number`

***

### orderedLayoutNames

#### Get Signature

```ts
get orderedLayoutNames(): string[];
```

Defined in: [src/stores/LayoutStore/LayoutStore.ts:87](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/LayoutStore/LayoutStore.ts#L87)

##### Returns

`string`\[]

***

### userLayoutNames

#### Get Signature

```ts
get userLayoutNames(): string[];
```

Defined in: [src/stores/LayoutStore/LayoutStore.ts:83](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/LayoutStore/LayoutStore.ts#L83)

##### Returns

`string`\[]

***

### Instance

#### Get Signature

```ts
get static Instance(): LayoutStore;
```

Defined in: [src/stores/LayoutStore/LayoutStore.ts:16](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/LayoutStore/LayoutStore.ts#L16)

##### Returns

`LayoutStore`

## Methods

### applyLayout()

```ts
applyLayout(layoutName): boolean;
```

Defined in: [src/stores/LayoutStore/LayoutStore.ts:130](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/LayoutStore/LayoutStore.ts#L130)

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

Defined in: [src/stores/LayoutStore/LayoutStore.ts:151](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/LayoutStore/LayoutStore.ts#L151)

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

### closeTab()

```ts
closeTab(id): void;
```

Defined in: [src/stores/LayoutStore/LayoutStore.ts:112](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/LayoutStore/LayoutStore.ts#L112)

#### Parameters

##### id

`string`

#### Returns

`void`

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

Defined in: [src/stores/LayoutStore/LayoutStore.ts:230](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/LayoutStore/LayoutStore.ts#L230)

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

Defined in: [src/stores/LayoutStore/LayoutStore.ts:356](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/LayoutStore/LayoutStore.ts#L356)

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

Defined in: [src/stores/LayoutStore/LayoutStore.ts:54](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/LayoutStore/LayoutStore.ts#L54)

Loads the layouts of the user. Returns whether they could be loaded.

#### Returns

`Generator`\<`Promise`\<
\| \{
}
\| `undefined`>, `boolean`, `unknown`>

***

### hasTab()

```ts
hasTab(id): boolean;
```

Defined in: [src/stores/LayoutStore/LayoutStore.ts:107](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/LayoutStore/LayoutStore.ts#L107)

Returns whether the layout has a tab with this ID.

#### Parameters

##### id

`string`

#### Returns

`boolean`

***

### isComponentHidden()

```ts
isComponentHidden(component): boolean;
```

Defined in: [src/stores/LayoutStore/LayoutStore.ts:202](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/LayoutStore/LayoutStore.ts#L202)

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

Defined in: [src/stores/LayoutStore/LayoutStore.ts:45](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/LayoutStore/LayoutStore.ts#L45)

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

Defined in: [src/stores/LayoutStore/LayoutStore.ts:292](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/LayoutStore/LayoutStore.ts#L292)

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

Defined in: [src/stores/LayoutStore/LayoutStore.ts:239](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/LayoutStore/LayoutStore.ts#L239)

Saves the current layout under the name to be saved. Returns whether it was saved.

#### Returns

`Generator`\<`Promise`\<`boolean`>, `boolean`, `unknown`>

***

### setLayoutToBeSaved()

```ts
setLayoutToBeSaved(layoutName): void;
```

Defined in: [src/stores/LayoutStore/LayoutStore.ts:49](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/LayoutStore/LayoutStore.ts#L49)

#### Parameters

##### layoutName

`string`

#### Returns

`void`
