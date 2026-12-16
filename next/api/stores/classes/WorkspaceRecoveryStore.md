> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: WorkspaceRecoveryStore

Defined in: [src/stores/Workspace/WorkspaceRecoveryStore.ts:54](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Workspace/WorkspaceRecoveryStore.ts#L54)

The items of one restore stage that failed, and the choice that the user makes for each item.

The restore waits for `decided` before it continues the stage. The promise resolves when the
user continues, or skips all items. It also resolves when the restore is cancelled or a later load
starts. Then every item is skipped, and the restore sees that it no longer owns the session.

## Constructors

### Constructor

```ts
new WorkspaceRecoveryStore(stage, items): WorkspaceRecoveryStore;
```

Defined in: [src/stores/Workspace/WorkspaceRecoveryStore.ts:61](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Workspace/WorkspaceRecoveryStore.ts#L61)

#### Parameters

##### stage

`string`

The stage that the items belong to, such as "Opening images".

##### items

readonly [`WorkspaceRecoveryItem`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/WorkspaceRecoveryItem.md)\[]

#### Returns

`WorkspaceRecoveryStore`

## Properties

### decided

```ts
readonly decided: Promise<WorkspaceRecoveryChoice[]>;
```

Defined in: [src/stores/Workspace/WorkspaceRecoveryStore.ts:57](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Workspace/WorkspaceRecoveryStore.ts#L57)

Resolves with the choice for each item, in the order of `items`.

***

### items

```ts
readonly items: readonly WorkspaceRecoveryItem[];
```

Defined in: [src/stores/Workspace/WorkspaceRecoveryStore.ts:64](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Workspace/WorkspaceRecoveryStore.ts#L64)

***

### stage

```ts
readonly stage: string;
```

Defined in: [src/stores/Workspace/WorkspaceRecoveryStore.ts:63](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Workspace/WorkspaceRecoveryStore.ts#L63)

The stage that the items belong to, such as "Opening images".

## Accessors

### canContinue

#### Get Signature

```ts
get canContinue(): boolean;
```

Defined in: [src/stores/Workspace/WorkspaceRecoveryStore.ts:82](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Workspace/WorkspaceRecoveryStore.ts#L82)

Whether every item has a choice. Then the user can continue.

##### Returns

`boolean`

## Methods

### abandon()

```ts
abandon(): void;
```

Defined in: [src/stores/Workspace/WorkspaceRecoveryStore.ts:99](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Workspace/WorkspaceRecoveryStore.ts#L99)

End the wait without the user. A restore that is cancelled or superseded uses this.

#### Returns

`void`

***

### choiceOf()

```ts
choiceOf(index): 
  | WorkspaceRecoveryChoice
  | undefined;
```

Defined in: [src/stores/Workspace/WorkspaceRecoveryStore.ts:71](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Workspace/WorkspaceRecoveryStore.ts#L71)

Returns the choice made for the item at `index`, or undefined when there is none yet.

#### Parameters

##### index

`number`

#### Returns

\| [`WorkspaceRecoveryChoice`](https://cartavis.org/carta-frontend/next/api/stores/index.md#workspacerecoverychoice)
\| `undefined`

***

### continue()

```ts
continue(): void;
```

Defined in: [src/stores/Workspace/WorkspaceRecoveryStore.ts:87](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Workspace/WorkspaceRecoveryStore.ts#L87)

Continue the stage, with the choice made for each item.

#### Returns

`void`

***

### setChoice()

```ts
setChoice(index, choice): void;
```

Defined in: [src/stores/Workspace/WorkspaceRecoveryStore.ts:75](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Workspace/WorkspaceRecoveryStore.ts#L75)

#### Parameters

##### index

`number`

##### choice

[`WorkspaceRecoveryChoice`](https://cartavis.org/carta-frontend/next/api/stores/index.md#workspacerecoverychoice)

#### Returns

`void`

***

### skipAll()

```ts
skipAll(): void;
```

Defined in: [src/stores/Workspace/WorkspaceRecoveryStore.ts:94](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Workspace/WorkspaceRecoveryStore.ts#L94)

Skip every item, whatever was chosen for it, and continue the stage.

#### Returns

`void`
