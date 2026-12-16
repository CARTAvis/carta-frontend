> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: DynamicLayoutStore

Defined in: stores/DynamicLayoutStore/DynamicLayoutStore.ts:8

## Constructors

### Constructor

```ts
new DynamicLayoutStore(): DynamicLayoutStore;
```

Defined in: stores/DynamicLayoutStore/DynamicLayoutStore.ts:27

#### Returns

`DynamicLayoutStore`

## Properties

### dynamicLayoutName

```ts
dynamicLayoutName: string;
```

Defined in: stores/DynamicLayoutStore/DynamicLayoutStore.ts:20

***

### ToasterTimeout

```ts
readonly static ToasterTimeout: 1500 = 1500;
```

Defined in: stores/DynamicLayoutStore/DynamicLayoutStore.ts:11

## Accessors

### isMappingExisted

#### Get Signature

```ts
get isMappingExisted(): boolean;
```

Defined in: stores/DynamicLayoutStore/DynamicLayoutStore.ts:22

##### Returns

`boolean`

***

### Instance

#### Get Signature

```ts
get static Instance(): DynamicLayoutStore;
```

Defined in: stores/DynamicLayoutStore/DynamicLayoutStore.ts:13

##### Returns

`DynamicLayoutStore`

## Methods

### deleteLayoutMapping()

```ts
deleteLayoutMapping(layoutMappingCtype): void;
```

Defined in: stores/DynamicLayoutStore/DynamicLayoutStore.ts:137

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

Defined in: stores/DynamicLayoutStore/DynamicLayoutStore.ts:120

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

Defined in: stores/DynamicLayoutStore/DynamicLayoutStore.ts:33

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

Defined in: stores/DynamicLayoutStore/DynamicLayoutStore.ts:103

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

Defined in: stores/DynamicLayoutStore/DynamicLayoutStore.ts:60

#### Parameters

##### layoutName

`string`

##### layoutMappingCtype

`string`

#### Returns

`Generator`\<`Promise`\<`boolean`>, `void`, `unknown`>
