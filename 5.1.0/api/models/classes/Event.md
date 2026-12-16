> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: Event

Defined in: models/Event/Event.ts:4

## Constructors

### Constructor

```ts
new Event(): Event;
```

#### Returns

`Event`

## Properties

### EVENT_NUMBER

```ts
readonly static EVENT_NUMBER: number = Event.EVENT_TYPES.length;
```

Defined in: models/Event/Event.ts:6

***

### EVENT_TYPES

```ts
readonly static EVENT_TYPES: EventType[];
```

Defined in: models/Event/Event.ts:5

## Methods

### getNameFromType()

```ts
static getNameFromType(eventType): string;
```

Defined in: models/Event/Event.ts:12

#### Parameters

##### eventType

`EventType`

#### Returns

`string`

***

### isTypeValid()

```ts
static isTypeValid(eventType): boolean;
```

Defined in: models/Event/Event.ts:8

#### Parameters

##### eventType

`EventType`

#### Returns

`boolean`
