> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: WidgetConfig

Defined in: stores/Widgets/WidgetsStore.ts:55

## Implements

- [`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/api/models/interfaces/DefaultWidgetConfig.md)

## Constructors

### Constructor

```ts
new WidgetConfig(id, defaultConfig): WidgetConfig;
```

Defined in: stores/Widgets/WidgetsStore.ts:81

#### Parameters

##### id

`string`

##### defaultConfig

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/api/models/interfaces/DefaultWidgetConfig.md)

#### Returns

`WidgetConfig`

## Properties

### componentId?

```ts
componentId?: string;
```

Defined in: stores/Widgets/WidgetsStore.ts:69

#### Implementation of

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/api/models/interfaces/DefaultWidgetConfig.md).[`componentId`](https://cartavis.org/carta-frontend/api/models/interfaces/DefaultWidgetConfig.md#componentid)

***

### defaultHeight

```ts
defaultHeight: number;
```

Defined in: stores/Widgets/WidgetsStore.ts:61

#### Implementation of

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/api/models/interfaces/DefaultWidgetConfig.md).[`defaultHeight`](https://cartavis.org/carta-frontend/api/models/interfaces/DefaultWidgetConfig.md#defaultheight)

***

### defaultWidth

```ts
defaultWidth: number;
```

Defined in: stores/Widgets/WidgetsStore.ts:60

#### Implementation of

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/api/models/interfaces/DefaultWidgetConfig.md).[`defaultWidth`](https://cartavis.org/carta-frontend/api/models/interfaces/DefaultWidgetConfig.md#defaultwidth)

***

### defaultX?

```ts
defaultX?: number;
```

Defined in: stores/Widgets/WidgetsStore.ts:62

#### Implementation of

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/api/models/interfaces/DefaultWidgetConfig.md).[`defaultX`](https://cartavis.org/carta-frontend/api/models/interfaces/DefaultWidgetConfig.md#defaultx)

***

### defaultY?

```ts
defaultY?: number;
```

Defined in: stores/Widgets/WidgetsStore.ts:63

#### Implementation of

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/api/models/interfaces/DefaultWidgetConfig.md).[`defaultY`](https://cartavis.org/carta-frontend/api/models/interfaces/DefaultWidgetConfig.md#defaulty)

***

### helpType?

```ts
helpType?: 
  | HelpType
  | HelpType[];
```

Defined in: stores/Widgets/WidgetsStore.ts:68

#### Implementation of

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/api/models/interfaces/DefaultWidgetConfig.md).[`helpType`](https://cartavis.org/carta-frontend/api/models/interfaces/DefaultWidgetConfig.md#helptype)

***

### id

```ts
id: string;
```

Defined in: stores/Widgets/WidgetsStore.ts:56

#### Implementation of

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/api/models/interfaces/DefaultWidgetConfig.md).[`id`](https://cartavis.org/carta-frontend/api/models/interfaces/DefaultWidgetConfig.md#id)

***

### isCloseable

```ts
readonly isCloseable: boolean;
```

Defined in: stores/Widgets/WidgetsStore.ts:64

#### Implementation of

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/api/models/interfaces/DefaultWidgetConfig.md).[`isCloseable`](https://cartavis.org/carta-frontend/api/models/interfaces/DefaultWidgetConfig.md#iscloseable)

***

### minHeight

```ts
readonly minHeight: number;
```

Defined in: stores/Widgets/WidgetsStore.ts:59

#### Implementation of

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/api/models/interfaces/DefaultWidgetConfig.md).[`minHeight`](https://cartavis.org/carta-frontend/api/models/interfaces/DefaultWidgetConfig.md#minheight)

***

### minWidth

```ts
readonly minWidth: number;
```

Defined in: stores/Widgets/WidgetsStore.ts:58

#### Implementation of

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/api/models/interfaces/DefaultWidgetConfig.md).[`minWidth`](https://cartavis.org/carta-frontend/api/models/interfaces/DefaultWidgetConfig.md#minwidth)

***

### parentId?

```ts
parentId?: string;
```

Defined in: stores/Widgets/WidgetsStore.ts:66

#### Implementation of

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/api/models/interfaces/DefaultWidgetConfig.md).[`parentId`](https://cartavis.org/carta-frontend/api/models/interfaces/DefaultWidgetConfig.md#parentid)

***

### parentType?

```ts
parentType?: string;
```

Defined in: stores/Widgets/WidgetsStore.ts:67

#### Implementation of

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/api/models/interfaces/DefaultWidgetConfig.md).[`parentType`](https://cartavis.org/carta-frontend/api/models/interfaces/DefaultWidgetConfig.md#parenttype)

***

### title?

```ts
title?: string;
```

Defined in: stores/Widgets/WidgetsStore.ts:65

#### Implementation of

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/api/models/interfaces/DefaultWidgetConfig.md).[`title`](https://cartavis.org/carta-frontend/api/models/interfaces/DefaultWidgetConfig.md#title)

***

### type

```ts
readonly type: string;
```

Defined in: stores/Widgets/WidgetsStore.ts:57

#### Implementation of

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/api/models/interfaces/DefaultWidgetConfig.md).[`type`](https://cartavis.org/carta-frontend/api/models/interfaces/DefaultWidgetConfig.md#type)

## Methods

### setDefaultPosition()

```ts
setDefaultPosition(x, y): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:71

#### Parameters

##### x

`number`

##### y

`number`

#### Returns

`void`

***

### setDefaultSize()

```ts
setDefaultSize(w, h): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:76

#### Parameters

##### w

`number`

##### h

`number`

#### Returns

`void`
