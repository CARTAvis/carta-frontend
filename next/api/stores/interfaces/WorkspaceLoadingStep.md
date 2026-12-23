> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WorkspaceLoadingStep

Defined in: [src/stores/AppStore/AppStore.ts:186](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/AppStore/AppStore.ts#L186)

What a workspace load is waiting for.

## Properties

### deadline?

```ts
deadline?: number;
```

Defined in: [src/stores/AppStore/AppStore.ts:192](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/AppStore/AppStore.ts#L192)

When the step stops waiting, in milliseconds since 1970, as `Date.now()` gives. The dialog counts down to it.

***

### description

```ts
description: string;
```

Defined in: [src/stores/AppStore/AppStore.ts:187](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/AppStore/AppStore.ts#L187)

***

### onSkip?

```ts
onSkip?: () => void;
```

Defined in: [src/stores/AppStore/AppStore.ts:190](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/AppStore/AppStore.ts#L190)

Skips this step and continues with the rest of the load, when that is possible.

#### Returns

`void`

***

### progress

```ts
progress: number;
```

Defined in: [src/stores/AppStore/AppStore.ts:188](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/AppStore/AppStore.ts#L188)
