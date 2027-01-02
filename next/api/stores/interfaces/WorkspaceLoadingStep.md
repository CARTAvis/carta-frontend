> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WorkspaceLoadingStep

Defined in: [src/stores/AppStore/AppStore.ts:218](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L218)

What a workspace load is waiting for.

## Properties

### deadline?

```ts
deadline?: number;
```

Defined in: [src/stores/AppStore/AppStore.ts:224](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L224)

When the step stops waiting, in milliseconds since 1970, as `Date.now()` gives. The dialog counts down to it.

***

### description

```ts
description: string;
```

Defined in: [src/stores/AppStore/AppStore.ts:219](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L219)

***

### onSkip?

```ts
onSkip?: () => void;
```

Defined in: [src/stores/AppStore/AppStore.ts:222](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L222)

Skips this step and continues with the rest of the load, when that is possible.

#### Returns

`void`

***

### progress

```ts
progress: number;
```

Defined in: [src/stores/AppStore/AppStore.ts:220](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L220)
