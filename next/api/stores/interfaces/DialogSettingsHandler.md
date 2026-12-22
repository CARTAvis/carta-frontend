> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: DialogSettingsHandler

Defined in: [src/stores/DialogStore/DialogStore.ts:40](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/DialogStore/DialogStore.ts#L40)

## Properties

### apply

```ts
apply: (settings) => void;
```

Defined in: [src/stores/DialogStore/DialogStore.ts:42](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/DialogStore/DialogStore.ts#L42)

#### Parameters

##### settings

[`DialogSettings`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/DialogSettings.md) | `undefined`

#### Returns

`void`

***

### capture

```ts
capture: () => DialogSettings | undefined;
```

Defined in: [src/stores/DialogStore/DialogStore.ts:41](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/DialogStore/DialogStore.ts#L41)

#### Returns

[`DialogSettings`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/DialogSettings.md) | `undefined`
