> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: OverlayGlobalConfig

Defined in: [src/stores/OverlayStore/OverlayStore.ts:105](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/OverlayStore/OverlayStore.ts#L105)

## Properties

### color

```ts
color: string;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:108](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/OverlayStore/OverlayStore.ts#L108)

The color has a preference. A new session starts with the color of the preferences.

***

### defaultEpoch?

```ts
defaultEpoch?: string;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:118](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/OverlayStore/OverlayStore.ts#L118)

***

### defaultEquinox?

```ts
defaultEquinox?: string;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:117](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/OverlayStore/OverlayStore.ts#L117)

***

### defaultSystem?

```ts
defaultSystem?: SystemType;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:116](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/OverlayStore/OverlayStore.ts#L116)

The system that AUTO shows, with its equinox and epoch. They come from the header of the image
that was loaded last. They are left out when no open image has world coordinates.

***

### labelType

```ts
labelType: LabelType;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:106](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/OverlayStore/OverlayStore.ts#L106)

***

### system

```ts
system: SystemType;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:111](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/OverlayStore/OverlayStore.ts#L111)

***

### tolerance

```ts
tolerance: number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:110](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/OverlayStore/OverlayStore.ts#L110)

The tolerance of the curves, in percent.
