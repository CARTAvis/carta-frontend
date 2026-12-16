> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: DynamicLayoutStore

Defined in: stores/DynamicLayoutStore/DynamicLayoutStore.ts:9

## Constructors

### Constructor

```ts
new DynamicLayoutStore(): DynamicLayoutStore;
```

Defined in: stores/DynamicLayoutStore/DynamicLayoutStore.ts:28

#### Returns

`DynamicLayoutStore`

## Properties

### dynamicLayoutName

```ts
dynamicLayoutName: string | null = null;
```

Defined in: stores/DynamicLayoutStore/DynamicLayoutStore.ts:21

***

### TOASTER_TIMEOUT

```ts
readonly static TOASTER_TIMEOUT: 1500 = 1500;
```

Defined in: stores/DynamicLayoutStore/DynamicLayoutStore.ts:12

## Accessors

### isMappingExisted

#### Get Signature

```ts
get isMappingExisted(): boolean;
```

Defined in: stores/DynamicLayoutStore/DynamicLayoutStore.ts:23

##### Returns

`boolean`

***

### Instance

#### Get Signature

```ts
get static Instance(): DynamicLayoutStore;
```

Defined in: stores/DynamicLayoutStore/DynamicLayoutStore.ts:14

##### Returns

`DynamicLayoutStore`

## Methods

### deleteLayoutMapping()

```ts
deleteLayoutMapping(layoutMappingCtype): void;
```

Defined in: stores/DynamicLayoutStore/DynamicLayoutStore.ts:136

#### Parameters

##### layoutMappingCtype

`string`

#### Returns

`void`

***

### deleteLayoutMappingByLayoutName()

```ts
deleteLayoutMappingByLayoutName(layoutName): void;
```

Defined in: stores/DynamicLayoutStore/DynamicLayoutStore.ts:119

#### Parameters

##### layoutName

`string`

#### Returns

`void`

***

### matchLayoutMapping()

```ts
matchLayoutMapping(selectedFilesCtypes): void;
```

Defined in: stores/DynamicLayoutStore/DynamicLayoutStore.ts:32

#### Parameters

##### selectedFilesCtypes

###### ctype

`string`\[]

###### rank

`number`\[]

#### Returns

`void`

***

### modifyLayoutMapping()

```ts
modifyLayoutMapping(layoutName, newLayoutName): void;
```

Defined in: stores/DynamicLayoutStore/DynamicLayoutStore.ts:102

#### Parameters

##### layoutName

`string`

##### newLayoutName

`string`

#### Returns

`void`

***

### saveLayoutMapping()

```ts
saveLayoutMapping(layoutName, layoutMappingCtype): Generator<Promise<boolean>, void, unknown>;
```

Defined in: stores/DynamicLayoutStore/DynamicLayoutStore.ts:59

#### Parameters

##### layoutName

`string`

##### layoutMappingCtype

`string`

#### Returns

`Generator`\<`Promise`\<`boolean`>, `void`, `unknown`>
