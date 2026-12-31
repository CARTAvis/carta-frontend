> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WorkspaceRestoreProgress

Defined in: [src/stores/AppStore/AppStore.ts:177](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/AppStore/AppStore.ts#L177)

The stage that a workspace restore is in, and the item of the stage that it is working on. For
example, "Opening catalogs", item 2 of 5, "from the VizieR query for I/239/hip_main".

## Properties

### count?

```ts
count?: number;
```

Defined in: [src/stores/AppStore/AppStore.ts:182](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/AppStore/AppStore.ts#L182)

The number of items in this round of the stage.

***

### index?

```ts
index?: number;
```

Defined in: [src/stores/AppStore/AppStore.ts:180](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/AppStore/AppStore.ts#L180)

The position of the item in this round of the stage, counted from 1. A retry starts a new round.

***

### item?

```ts
item?: string;
```

Defined in: [src/stores/AppStore/AppStore.ts:184](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/AppStore/AppStore.ts#L184)

The name of the item, as the user knows it.

***

### stage

```ts
stage: string;
```

Defined in: [src/stores/AppStore/AppStore.ts:178](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/AppStore/AppStore.ts#L178)
