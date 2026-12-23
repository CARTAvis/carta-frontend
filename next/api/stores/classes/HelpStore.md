> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: HelpStore

Defined in: [src/stores/HelpStore/HelpStore.ts:6](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/HelpStore/HelpStore.ts#L6)

## Constructors

### Constructor

```ts
new HelpStore(): HelpStore;
```

Defined in: [src/stores/HelpStore/HelpStore.ts:9](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/HelpStore/HelpStore.ts#L9)

#### Returns

`HelpStore`

## Properties

### isHelpVisible

```ts
isHelpVisible: boolean = false;
```

Defined in: [src/stores/HelpStore/HelpStore.ts:21](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/HelpStore/HelpStore.ts#L21)

***

### position

```ts
position: Position = Position.RIGHT;
```

Defined in: [src/stores/HelpStore/HelpStore.ts:22](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/HelpStore/HelpStore.ts#L22)

***

### type

```ts
type: HelpType | undefined = undefined;
```

Defined in: [src/stores/HelpStore/HelpStore.ts:20](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/HelpStore/HelpStore.ts#L20)

## Accessors

### Instance

#### Get Signature

```ts
get static Instance(): HelpStore;
```

Defined in: [src/stores/HelpStore/HelpStore.ts:13](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/HelpStore/HelpStore.ts#L13)

##### Returns

`HelpStore`

## Methods

### hideHelpDrawer()

```ts
hideHelpDrawer(): void;
```

Defined in: [src/stores/HelpStore/HelpStore.ts:31](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/HelpStore/HelpStore.ts#L31)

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

Defined in: [src/stores/HelpStore/HelpStore.ts:24](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/HelpStore/HelpStore.ts#L24)

#### Parameters

##### helpType

[`HelpType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/HelpType.md)

##### centerX

`number`

##### containerWidth?

`number`

#### Returns

`void`
