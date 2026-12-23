> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: Event

Defined in: [src/models/Event/Event.ts:4](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/models/Event/Event.ts#L4)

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

Defined in: [src/models/Event/Event.ts:6](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/models/Event/Event.ts#L6)

***

### EVENT_TYPES

```ts
readonly static EVENT_TYPES: EventType[];
```

Defined in: [src/models/Event/Event.ts:5](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/models/Event/Event.ts#L5)

## Methods

### getNameFromType()

```ts
static getNameFromType(eventType): string;
```

Defined in: [src/models/Event/Event.ts:12](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/models/Event/Event.ts#L12)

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

Defined in: [src/models/Event/Event.ts:8](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/models/Event/Event.ts#L8)

#### Parameters

##### eventType

`EventType`

#### Returns

`boolean`
