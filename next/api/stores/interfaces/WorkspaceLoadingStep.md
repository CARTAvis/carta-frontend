> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WorkspaceLoadingStep

Defined in: [src/stores/AppStore/AppStore.ts:202](https://github.com/CARTAvis/carta-frontend/blob/496216934aa2a3e13670ba4a02c961ff25d94c2a/src/stores/AppStore/AppStore.ts#L202)

What a workspace load is waiting for.

## Properties

### deadline?

```ts
deadline?: number;
```

Defined in: [src/stores/AppStore/AppStore.ts:208](https://github.com/CARTAvis/carta-frontend/blob/496216934aa2a3e13670ba4a02c961ff25d94c2a/src/stores/AppStore/AppStore.ts#L208)

When the step stops waiting, in milliseconds since 1970, as `Date.now()` gives. The dialog counts down to it.

***

### description

```ts
description: string;
```

Defined in: [src/stores/AppStore/AppStore.ts:203](https://github.com/CARTAvis/carta-frontend/blob/496216934aa2a3e13670ba4a02c961ff25d94c2a/src/stores/AppStore/AppStore.ts#L203)

***

### onSkip?

```ts
onSkip?: () => void;
```

Defined in: [src/stores/AppStore/AppStore.ts:206](https://github.com/CARTAvis/carta-frontend/blob/496216934aa2a3e13670ba4a02c961ff25d94c2a/src/stores/AppStore/AppStore.ts#L206)

Skips this step and continues with the rest of the load, when that is possible.

#### Returns

`void`

***

### progress

```ts
progress: number;
```

Defined in: [src/stores/AppStore/AppStore.ts:204](https://github.com/CARTAvis/carta-frontend/blob/496216934aa2a3e13670ba4a02c961ff25d94c2a/src/stores/AppStore/AppStore.ts#L204)
