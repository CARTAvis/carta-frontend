> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: DynamicLayoutStore

Defined in: [src/stores/DynamicLayoutStore/DynamicLayoutStore.ts:9](https://github.com/CARTAvis/carta-frontend/blob/e17f6c77431d105491e290dbb4965b92888cac56/src/stores/DynamicLayoutStore/DynamicLayoutStore.ts#L9)

## Constructors

### Constructor

```ts
new DynamicLayoutStore(): DynamicLayoutStore;
```

Defined in: [src/stores/DynamicLayoutStore/DynamicLayoutStore.ts:28](https://github.com/CARTAvis/carta-frontend/blob/e17f6c77431d105491e290dbb4965b92888cac56/src/stores/DynamicLayoutStore/DynamicLayoutStore.ts#L28)

#### Returns

`DynamicLayoutStore`

## Properties

### dynamicLayoutName

```ts
dynamicLayoutName: string | null = null;
```

Defined in: [src/stores/DynamicLayoutStore/DynamicLayoutStore.ts:21](https://github.com/CARTAvis/carta-frontend/blob/e17f6c77431d105491e290dbb4965b92888cac56/src/stores/DynamicLayoutStore/DynamicLayoutStore.ts#L21)

***

### TOASTER_TIMEOUT

```ts
readonly static TOASTER_TIMEOUT: 1500 = 1500;
```

Defined in: [src/stores/DynamicLayoutStore/DynamicLayoutStore.ts:12](https://github.com/CARTAvis/carta-frontend/blob/e17f6c77431d105491e290dbb4965b92888cac56/src/stores/DynamicLayoutStore/DynamicLayoutStore.ts#L12)

## Accessors

### isMappingExisted

#### Get Signature

```ts
get isMappingExisted(): boolean;
```

Defined in: [src/stores/DynamicLayoutStore/DynamicLayoutStore.ts:23](https://github.com/CARTAvis/carta-frontend/blob/e17f6c77431d105491e290dbb4965b92888cac56/src/stores/DynamicLayoutStore/DynamicLayoutStore.ts#L23)

##### Returns

`boolean`

***

### Instance

#### Get Signature

```ts
get static Instance(): DynamicLayoutStore;
```

Defined in: [src/stores/DynamicLayoutStore/DynamicLayoutStore.ts:14](https://github.com/CARTAvis/carta-frontend/blob/e17f6c77431d105491e290dbb4965b92888cac56/src/stores/DynamicLayoutStore/DynamicLayoutStore.ts#L14)

##### Returns

`DynamicLayoutStore`

## Methods

### applyMatchedLayout()

```ts
applyMatchedLayout(): void;
```

Defined in: [src/stores/DynamicLayoutStore/DynamicLayoutStore.ts:63](https://github.com/CARTAvis/carta-frontend/blob/e17f6c77431d105491e290dbb4965b92888cac56/src/stores/DynamicLayoutStore/DynamicLayoutStore.ts#L63)

Applies the layout that matches the files being opened, if dynamic layout is on. A layout replaces every widget and
closes the pop-out windows, so the layout stays as it is while a widget is popped out.

#### Returns

`void`

***

### deleteLayoutMapping()

```ts
deleteLayoutMapping(layoutMappingCtype): void;
```

Defined in: [src/stores/DynamicLayoutStore/DynamicLayoutStore.ts:149](https://github.com/CARTAvis/carta-frontend/blob/e17f6c77431d105491e290dbb4965b92888cac56/src/stores/DynamicLayoutStore/DynamicLayoutStore.ts#L149)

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

Defined in: [src/stores/DynamicLayoutStore/DynamicLayoutStore.ts:132](https://github.com/CARTAvis/carta-frontend/blob/e17f6c77431d105491e290dbb4965b92888cac56/src/stores/DynamicLayoutStore/DynamicLayoutStore.ts#L132)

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

Defined in: [src/stores/DynamicLayoutStore/DynamicLayoutStore.ts:32](https://github.com/CARTAvis/carta-frontend/blob/e17f6c77431d105491e290dbb4965b92888cac56/src/stores/DynamicLayoutStore/DynamicLayoutStore.ts#L32)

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

Defined in: [src/stores/DynamicLayoutStore/DynamicLayoutStore.ts:115](https://github.com/CARTAvis/carta-frontend/blob/e17f6c77431d105491e290dbb4965b92888cac56/src/stores/DynamicLayoutStore/DynamicLayoutStore.ts#L115)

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

Defined in: [src/stores/DynamicLayoutStore/DynamicLayoutStore.ts:70](https://github.com/CARTAvis/carta-frontend/blob/e17f6c77431d105491e290dbb4965b92888cac56/src/stores/DynamicLayoutStore/DynamicLayoutStore.ts#L70)

#### Parameters

##### layoutName

`string`

##### layoutMappingCtype

`string`

#### Returns

`Generator`\<`Promise`\<`boolean`>, `void`, `unknown`>
