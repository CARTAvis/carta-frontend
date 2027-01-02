> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WorkspaceRestoreProgress

Defined in: [src/stores/AppStore/AppStore.ts:190](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L190)

The stage that a workspace restore is in, and the item of the stage that it is working on. For
example, "Opening catalogs", item 2 of 5, "from the VizieR query for I/239/hip_main".

## Properties

### count?

```ts
count?: number;
```

Defined in: [src/stores/AppStore/AppStore.ts:195](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L195)

The number of items in this round of the stage.

***

### index?

```ts
index?: number;
```

Defined in: [src/stores/AppStore/AppStore.ts:193](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L193)

The position of the item in this round of the stage, counted from 1. A retry starts a new round.

***

### item?

```ts
item?: string;
```

Defined in: [src/stores/AppStore/AppStore.ts:197](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L197)

The name of the item, as the user knows it.

***

### stage

```ts
stage: string;
```

Defined in: [src/stores/AppStore/AppStore.ts:191](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L191)
