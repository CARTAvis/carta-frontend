> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: LayoutStore

Defined in: [src/stores/LayoutStore/LayoutStore.ts:12](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/LayoutStore/LayoutStore.ts#L12)

## Properties

### currentLayoutName

```ts
currentLayoutName: string;
```

Defined in: [src/stores/LayoutStore/LayoutStore.ts:31](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/LayoutStore/LayoutStore.ts#L31)

***

### hasServerSupport

```ts
hasServerSupport: boolean = false;
```

Defined in: [src/stores/LayoutStore/LayoutStore.ts:33](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/LayoutStore/LayoutStore.ts#L33)

***

### layoutDialogMode

```ts
layoutDialogMode: 
  | LayoutDialogMode
  | undefined = LayoutDialogMode.Layout;
```

Defined in: [src/stores/LayoutStore/LayoutStore.ts:34](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/LayoutStore/LayoutStore.ts#L34)

***

### layoutModel

```ts
layoutModel: any = null;
```

Defined in: [src/stores/LayoutStore/LayoutStore.ts:25](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/LayoutStore/LayoutStore.ts#L25)

***

### layoutRef

```ts
layoutRef: RefObject<any>;
```

Defined in: [src/stores/LayoutStore/LayoutStore.ts:37](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/LayoutStore/LayoutStore.ts#L37)

***

### TOASTER_TIMEOUT

```ts
readonly static TOASTER_TIMEOUT: 1500 = 1500;
```

Defined in: [src/stores/LayoutStore/LayoutStore.ts:22](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/LayoutStore/LayoutStore.ts#L22)

## Accessors

### allLayoutNames

#### Get Signature

```ts
get allLayoutNames(): string[];
```

Defined in: [src/stores/LayoutStore/LayoutStore.ts:75](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/LayoutStore/LayoutStore.ts#L75)

##### Returns

`string`\[]

***

### hasPopoutWidget

#### Get Signature

```ts
get hasPopoutWidget(): boolean;
```

Defined in: [src/stores/LayoutStore/LayoutStore.ts:92](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/LayoutStore/LayoutStore.ts#L92)

##### Returns

`boolean`

***

### numSavedLayouts

#### Get Signature

```ts
get numSavedLayouts(): number;
```

Defined in: [src/stores/LayoutStore/LayoutStore.ts:88](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/LayoutStore/LayoutStore.ts#L88)

##### Returns

`number`

***

### orderedLayoutNames

#### Get Signature

```ts
get orderedLayoutNames(): string[];
```

Defined in: [src/stores/LayoutStore/LayoutStore.ts:83](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/LayoutStore/LayoutStore.ts#L83)

##### Returns

`string`\[]

***

### userLayoutNames

#### Get Signature

```ts
get userLayoutNames(): string[];
```

Defined in: [src/stores/LayoutStore/LayoutStore.ts:79](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/LayoutStore/LayoutStore.ts#L79)

##### Returns

`string`\[]

***

### Instance

#### Get Signature

```ts
get static Instance(): LayoutStore;
```

Defined in: [src/stores/LayoutStore/LayoutStore.ts:15](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/LayoutStore/LayoutStore.ts#L15)

##### Returns

`LayoutStore`

## Methods

### applyLayout()

```ts
applyLayout(layoutName): boolean;
```

Defined in: [src/stores/LayoutStore/LayoutStore.ts:114](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/LayoutStore/LayoutStore.ts#L114)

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

Defined in: [src/stores/LayoutStore/LayoutStore.ts:135](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/LayoutStore/LayoutStore.ts#L135)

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

Defined in: [src/stores/LayoutStore/LayoutStore.ts:213](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/LayoutStore/LayoutStore.ts#L213)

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

Defined in: [src/stores/LayoutStore/LayoutStore.ts:350](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/LayoutStore/LayoutStore.ts#L350)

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

Defined in: [src/stores/LayoutStore/LayoutStore.ts:52](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/LayoutStore/LayoutStore.ts#L52)

#### Returns

`Generator`\<`Promise`\<
\| \{
}
\| `undefined`>, `void`, `unknown`>

***

### isComponentHidden()

```ts
isComponentHidden(component): boolean;
```

Defined in: [src/stores/LayoutStore/LayoutStore.ts:185](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/LayoutStore/LayoutStore.ts#L185)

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

Defined in: [src/stores/LayoutStore/LayoutStore.ts:44](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/LayoutStore/LayoutStore.ts#L44)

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

Defined in: [src/stores/LayoutStore/LayoutStore.ts:288](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/LayoutStore/LayoutStore.ts#L288)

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

Defined in: [src/stores/LayoutStore/LayoutStore.ts:221](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/LayoutStore/LayoutStore.ts#L221)

#### Returns

`Generator`\<`Promise`\<`boolean`>, `void`, `unknown`>

***

### setLayoutToBeSaved()

```ts
setLayoutToBeSaved(layoutName): void;
```

Defined in: [src/stores/LayoutStore/LayoutStore.ts:48](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/LayoutStore/LayoutStore.ts#L48)

#### Parameters

##### layoutName

`string`

#### Returns

`void`
