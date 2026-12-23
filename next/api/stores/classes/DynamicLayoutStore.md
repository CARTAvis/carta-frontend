> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: DynamicLayoutStore

Defined in: [src/stores/DynamicLayoutStore/DynamicLayoutStore.ts:9](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/DynamicLayoutStore/DynamicLayoutStore.ts#L9)

## Constructors

### Constructor

```ts
new DynamicLayoutStore(): DynamicLayoutStore;
```

Defined in: [src/stores/DynamicLayoutStore/DynamicLayoutStore.ts:28](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/DynamicLayoutStore/DynamicLayoutStore.ts#L28)

#### Returns

`DynamicLayoutStore`

## Properties

### dynamicLayoutName

```ts
dynamicLayoutName: string | null = null;
```

Defined in: [src/stores/DynamicLayoutStore/DynamicLayoutStore.ts:21](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/DynamicLayoutStore/DynamicLayoutStore.ts#L21)

***

### TOASTER_TIMEOUT

```ts
readonly static TOASTER_TIMEOUT: 1500 = 1500;
```

Defined in: [src/stores/DynamicLayoutStore/DynamicLayoutStore.ts:12](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/DynamicLayoutStore/DynamicLayoutStore.ts#L12)

## Accessors

### isMappingExisted

#### Get Signature

```ts
get isMappingExisted(): boolean;
```

Defined in: [src/stores/DynamicLayoutStore/DynamicLayoutStore.ts:23](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/DynamicLayoutStore/DynamicLayoutStore.ts#L23)

##### Returns

`boolean`

***

### Instance

#### Get Signature

```ts
get static Instance(): DynamicLayoutStore;
```

Defined in: [src/stores/DynamicLayoutStore/DynamicLayoutStore.ts:14](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/DynamicLayoutStore/DynamicLayoutStore.ts#L14)

##### Returns

`DynamicLayoutStore`

## Methods

### deleteLayoutMapping()

```ts
deleteLayoutMapping(layoutMappingCtype): void;
```

Defined in: [src/stores/DynamicLayoutStore/DynamicLayoutStore.ts:136](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/DynamicLayoutStore/DynamicLayoutStore.ts#L136)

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

Defined in: [src/stores/DynamicLayoutStore/DynamicLayoutStore.ts:119](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/DynamicLayoutStore/DynamicLayoutStore.ts#L119)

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

Defined in: [src/stores/DynamicLayoutStore/DynamicLayoutStore.ts:32](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/DynamicLayoutStore/DynamicLayoutStore.ts#L32)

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

Defined in: [src/stores/DynamicLayoutStore/DynamicLayoutStore.ts:102](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/DynamicLayoutStore/DynamicLayoutStore.ts#L102)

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

Defined in: [src/stores/DynamicLayoutStore/DynamicLayoutStore.ts:59](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/DynamicLayoutStore/DynamicLayoutStore.ts#L59)

#### Parameters

##### layoutName

`string`

##### layoutMappingCtype

`string`

#### Returns

`Generator`\<`Promise`\<`boolean`>, `void`, `unknown`>
