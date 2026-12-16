> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: WidgetConfig

Defined in: stores/Widgets/WidgetsStore.ts:93

## Implements

- [`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/5.1.0/api/stores/interfaces/DefaultWidgetConfig.md)

## Constructors

### Constructor

```ts
new WidgetConfig(id, defaultConfig): WidgetConfig;
```

Defined in: stores/Widgets/WidgetsStore.ts:119

#### Parameters

##### id

`string`

##### defaultConfig

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/5.1.0/api/stores/interfaces/DefaultWidgetConfig.md)

#### Returns

`WidgetConfig`

## Properties

### componentId?

```ts
componentId?: string;
```

Defined in: stores/Widgets/WidgetsStore.ts:107

#### Implementation of

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/5.1.0/api/stores/interfaces/DefaultWidgetConfig.md).[`componentId`](https://cartavis.org/carta-frontend/5.1.0/api/stores/interfaces/DefaultWidgetConfig.md#componentid)

***

### defaultHeight

```ts
defaultHeight: number;
```

Defined in: stores/Widgets/WidgetsStore.ts:99

#### Implementation of

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/5.1.0/api/stores/interfaces/DefaultWidgetConfig.md).[`defaultHeight`](https://cartavis.org/carta-frontend/5.1.0/api/stores/interfaces/DefaultWidgetConfig.md#defaultheight)

***

### defaultWidth

```ts
defaultWidth: number;
```

Defined in: stores/Widgets/WidgetsStore.ts:98

#### Implementation of

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/5.1.0/api/stores/interfaces/DefaultWidgetConfig.md).[`defaultWidth`](https://cartavis.org/carta-frontend/5.1.0/api/stores/interfaces/DefaultWidgetConfig.md#defaultwidth)

***

### defaultX?

```ts
defaultX?: number;
```

Defined in: stores/Widgets/WidgetsStore.ts:100

#### Implementation of

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/5.1.0/api/stores/interfaces/DefaultWidgetConfig.md).[`defaultX`](https://cartavis.org/carta-frontend/5.1.0/api/stores/interfaces/DefaultWidgetConfig.md#defaultx)

***

### defaultY?

```ts
defaultY?: number;
```

Defined in: stores/Widgets/WidgetsStore.ts:101

#### Implementation of

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/5.1.0/api/stores/interfaces/DefaultWidgetConfig.md).[`defaultY`](https://cartavis.org/carta-frontend/5.1.0/api/stores/interfaces/DefaultWidgetConfig.md#defaulty)

***

### helpType?

```ts
helpType?: 
  | HelpType
  | HelpType[];
```

Defined in: stores/Widgets/WidgetsStore.ts:106

#### Implementation of

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/5.1.0/api/stores/interfaces/DefaultWidgetConfig.md).[`helpType`](https://cartavis.org/carta-frontend/5.1.0/api/stores/interfaces/DefaultWidgetConfig.md#helptype)

***

### id

```ts
id: string;
```

Defined in: stores/Widgets/WidgetsStore.ts:94

#### Implementation of

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/5.1.0/api/stores/interfaces/DefaultWidgetConfig.md).[`id`](https://cartavis.org/carta-frontend/5.1.0/api/stores/interfaces/DefaultWidgetConfig.md#id)

***

### isCloseable

```ts
readonly isCloseable: boolean;
```

Defined in: stores/Widgets/WidgetsStore.ts:102

#### Implementation of

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/5.1.0/api/stores/interfaces/DefaultWidgetConfig.md).[`isCloseable`](https://cartavis.org/carta-frontend/5.1.0/api/stores/interfaces/DefaultWidgetConfig.md#iscloseable)

***

### minHeight

```ts
readonly minHeight: number;
```

Defined in: stores/Widgets/WidgetsStore.ts:97

#### Implementation of

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/5.1.0/api/stores/interfaces/DefaultWidgetConfig.md).[`minHeight`](https://cartavis.org/carta-frontend/5.1.0/api/stores/interfaces/DefaultWidgetConfig.md#minheight)

***

### minWidth

```ts
readonly minWidth: number;
```

Defined in: stores/Widgets/WidgetsStore.ts:96

#### Implementation of

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/5.1.0/api/stores/interfaces/DefaultWidgetConfig.md).[`minWidth`](https://cartavis.org/carta-frontend/5.1.0/api/stores/interfaces/DefaultWidgetConfig.md#minwidth)

***

### parentId?

```ts
parentId?: string;
```

Defined in: stores/Widgets/WidgetsStore.ts:104

#### Implementation of

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/5.1.0/api/stores/interfaces/DefaultWidgetConfig.md).[`parentId`](https://cartavis.org/carta-frontend/5.1.0/api/stores/interfaces/DefaultWidgetConfig.md#parentid)

***

### parentType?

```ts
parentType?: string;
```

Defined in: stores/Widgets/WidgetsStore.ts:105

#### Implementation of

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/5.1.0/api/stores/interfaces/DefaultWidgetConfig.md).[`parentType`](https://cartavis.org/carta-frontend/5.1.0/api/stores/interfaces/DefaultWidgetConfig.md#parenttype)

***

### title?

```ts
title?: string;
```

Defined in: stores/Widgets/WidgetsStore.ts:103

#### Implementation of

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/5.1.0/api/stores/interfaces/DefaultWidgetConfig.md).[`title`](https://cartavis.org/carta-frontend/5.1.0/api/stores/interfaces/DefaultWidgetConfig.md#title)

***

### type

```ts
readonly type: string;
```

Defined in: stores/Widgets/WidgetsStore.ts:95

#### Implementation of

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/5.1.0/api/stores/interfaces/DefaultWidgetConfig.md).[`type`](https://cartavis.org/carta-frontend/5.1.0/api/stores/interfaces/DefaultWidgetConfig.md#type)

## Methods

### setDefaultPosition()

```ts
setDefaultPosition(x, y): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:109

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

Defined in: stores/Widgets/WidgetsStore.ts:114

#### Parameters

##### w

`number`

##### h

`number`

#### Returns

`void`
