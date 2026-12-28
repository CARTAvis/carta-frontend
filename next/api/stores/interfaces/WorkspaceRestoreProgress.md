> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WorkspaceRestoreProgress

Defined in: [src/stores/AppStore/AppStore.ts:174](https://github.com/CARTAvis/carta-frontend/blob/c54b48dfe688372192487884c2e6fd2e9b96435e/src/stores/AppStore/AppStore.ts#L174)

The stage that a workspace restore is in, and the item of the stage that it is working on. For
example, "Opening catalogs", item 2 of 5, "from the VizieR query for I/239/hip_main".

## Properties

### count?

```ts
count?: number;
```

Defined in: [src/stores/AppStore/AppStore.ts:179](https://github.com/CARTAvis/carta-frontend/blob/c54b48dfe688372192487884c2e6fd2e9b96435e/src/stores/AppStore/AppStore.ts#L179)

The number of items in this round of the stage.

***

### index?

```ts
index?: number;
```

Defined in: [src/stores/AppStore/AppStore.ts:177](https://github.com/CARTAvis/carta-frontend/blob/c54b48dfe688372192487884c2e6fd2e9b96435e/src/stores/AppStore/AppStore.ts#L177)

The position of the item in this round of the stage, counted from 1. A retry starts a new round.

***

### item?

```ts
item?: string;
```

Defined in: [src/stores/AppStore/AppStore.ts:181](https://github.com/CARTAvis/carta-frontend/blob/c54b48dfe688372192487884c2e6fd2e9b96435e/src/stores/AppStore/AppStore.ts#L181)

The name of the item, as the user knows it.

***

### stage

```ts
stage: string;
```

Defined in: [src/stores/AppStore/AppStore.ts:175](https://github.com/CARTAvis/carta-frontend/blob/c54b48dfe688372192487884c2e6fd2e9b96435e/src/stores/AppStore/AppStore.ts#L175)
