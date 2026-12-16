> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: HelpStore

Defined in: stores/HelpStore/HelpStore.ts:6

## Constructors

### Constructor

```ts
new HelpStore(): HelpStore;
```

Defined in: stores/HelpStore/HelpStore.ts:9

#### Returns

`HelpStore`

## Properties

### isHelpVisible

```ts
isHelpVisible: boolean = false;
```

Defined in: stores/HelpStore/HelpStore.ts:21

***

### position

```ts
position: Position = Position.RIGHT;
```

Defined in: stores/HelpStore/HelpStore.ts:22

***

### type

```ts
type: HelpType;
```

Defined in: stores/HelpStore/HelpStore.ts:20

## Accessors

### Instance

#### Get Signature

```ts
get static Instance(): HelpStore;
```

Defined in: stores/HelpStore/HelpStore.ts:13

##### Returns

`HelpStore`

## Methods

### hideHelpDrawer()

```ts
hideHelpDrawer(): void;
```

Defined in: stores/HelpStore/HelpStore.ts:31

#### Returns

`void`

***

### showHelpDrawer()

```ts
showHelpDrawer(
   helpType, 
   centerX, 
   containerWidth?
): void;
```

Defined in: stores/HelpStore/HelpStore.ts:24

#### Parameters

##### helpType

[`HelpType`](https://cartavis.org/carta-frontend/api/enums/enumerations/HelpType.md)

##### centerX

`number`

##### containerWidth?

`number`

#### Returns

`void`
