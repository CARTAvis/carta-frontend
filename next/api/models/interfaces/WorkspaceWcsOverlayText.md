> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WorkspaceWcsOverlayText

Defined in: [src/models/Workspace.ts:306](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/models/Workspace.ts#L306)

The custom texts of the WCS overlay that are the same for every image, and the switches that show
the custom texts. Each image saves its own custom title and colorbar label. The layout copy of
the workspace saves the other overlay settings with the image view, because those settings do not
depend on any image.

## Properties

### colorbar

```ts
colorbar: object;
```

Defined in: [src/models/Workspace.ts:309](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/models/Workspace.ts#L309)

#### hasLabelCustomText

```ts
hasLabelCustomText: boolean;
```

***

### labels

```ts
labels: object;
```

Defined in: [src/models/Workspace.ts:307](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/models/Workspace.ts#L307)

#### customLabelX

```ts
customLabelX: string;
```

#### customLabelY

```ts
customLabelY: string;
```

#### hasCustomText

```ts
hasCustomText: boolean;
```

***

### title

```ts
title: object;
```

Defined in: [src/models/Workspace.ts:308](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/models/Workspace.ts#L308)

#### hasCustomText

```ts
hasCustomText: boolean;
```
