> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WorkspaceLoadingStep

Defined in: [src/stores/AppStore/AppStore.ts:205](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L205)

What a workspace load is waiting for.

## Properties

### deadline?

```ts
deadline?: number;
```

Defined in: [src/stores/AppStore/AppStore.ts:211](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L211)

When the step stops waiting, in milliseconds since 1970, as `Date.now()` gives. The dialog counts down to it.

***

### description

```ts
description: string;
```

Defined in: [src/stores/AppStore/AppStore.ts:206](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L206)

***

### onSkip?

```ts
onSkip?: () => void;
```

Defined in: [src/stores/AppStore/AppStore.ts:209](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L209)

Skips this step and continues with the rest of the load, when that is possible.

#### Returns

`void`

***

### progress

```ts
progress: number;
```

Defined in: [src/stores/AppStore/AppStore.ts:207](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L207)
