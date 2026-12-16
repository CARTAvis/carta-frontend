> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: HelpStore

Defined in: stores/HelpStore/HelpStore.ts:62

## Constructors

### Constructor

```ts
new HelpStore(): HelpStore;
```

Defined in: stores/HelpStore/HelpStore.ts:65

#### Returns

`HelpStore`

## Properties

### helpVisible

```ts
helpVisible: boolean = false;
```

Defined in: stores/HelpStore/HelpStore.ts:77

***

### position

```ts
position: Position = Position.RIGHT;
```

Defined in: stores/HelpStore/HelpStore.ts:78

***

### type

```ts
type: HelpType;
```

Defined in: stores/HelpStore/HelpStore.ts:76

## Accessors

### Instance

#### Get Signature

```ts
get static Instance(): HelpStore;
```

Defined in: stores/HelpStore/HelpStore.ts:69

##### Returns

`HelpStore`

## Methods

### hideHelpDrawer()

```ts
hideHelpDrawer(): void;
```

Defined in: stores/HelpStore/HelpStore.ts:86

#### Returns

`void`

***

### showHelpDrawer()

```ts
showHelpDrawer(helpType, centerX): void;
```

Defined in: stores/HelpStore/HelpStore.ts:80

#### Parameters

##### helpType

[`HelpType`](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/HelpType.md)

##### centerX

`number`

#### Returns

`void`
