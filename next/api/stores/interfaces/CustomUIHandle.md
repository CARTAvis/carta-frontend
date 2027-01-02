> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: CustomUIHandle

Defined in: [src/stores/CustomUI/CustomUIStore.ts:49](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/CustomUI/CustomUIStore.ts#L49)

Returned by [CustomUIStore.open](https://cartavis.org/carta-frontend/next/api/stores/classes/CustomUIStore.md#open); lets a snippet drive and observe one open surface. Does nothing once that is closed.

## Properties

### close

```ts
close: () => void;
```

Defined in: [src/stores/CustomUI/CustomUIStore.ts:53](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/CustomUI/CustomUIStore.ts#L53)

Programmatically close this widget/dialog.

#### Returns

`void`

***

### id

```ts
id: string;
```

Defined in: [src/stores/CustomUI/CustomUIStore.ts:50](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/CustomUI/CustomUIStore.ts#L50)

***

### onClose

```ts
onClose: (callback) => void;
```

Defined in: [src/stores/CustomUI/CustomUIStore.ts:60](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/CustomUI/CustomUIStore.ts#L60)

Register a callback invoked when this widget/dialog is closed — by the user (the dialog's
close button / closing the floating widget), via `close()`, or by `unregister` while open.
Fires at most once per `open()` call; reopen to observe the next close. Replaces any
previously registered callback for this id.

#### Parameters

##### callback

() => `void`

#### Returns

`void`

***

### surface

```ts
surface: "dialog" | "widget";
```

Defined in: [src/stores/CustomUI/CustomUIStore.ts:51](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/CustomUI/CustomUIStore.ts#L51)
