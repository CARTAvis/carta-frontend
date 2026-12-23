> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WorkspaceImageViewSize

Defined in: [src/models/Workspace.ts:1396](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/models/Workspace.ts#L1396)

The size of the image view when the workspace was saved. All sizes are in CSS pixels.

A restore uses `width`, `height` and `devicePixelRatio` to show the same field of view. The Open
Workspace dialog shows the saved browser window next to the current one, so that a user can change
the window to match. A script can give the browser or the image view the same size before it opens
the workspace, and can also match the device pixel ratio to get images of the same resolution.

## Properties

### devicePixelRatio

```ts
devicePixelRatio: number;
```

Defined in: [src/models/Workspace.ts:1402](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/models/Workspace.ts#L1402)

The device pixel ratio of the screen. The zoom counts screen pixels, so the restore compares sizes in screen pixels.

***

### fullHeight?

```ts
fullHeight?: number;
```

Defined in: [src/models/Workspace.ts:1405](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/models/Workspace.ts#L1405)

***

### fullWidth?

```ts
fullWidth?: number;
```

Defined in: [src/models/Workspace.ts:1404](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/models/Workspace.ts#L1404)

The size of the whole image view, with the padding and all panels. A script sets it with `set_view_area` in carta-python.

***

### height

```ts
height: number;
```

Defined in: [src/models/Workspace.ts:1400](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/models/Workspace.ts#L1400)

The height of that area.

***

### viewport?

```ts
viewport?: object;
```

Defined in: [src/models/Workspace.ts:1407](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/models/Workspace.ts#L1407)

The size of the browser viewport, from `window.innerWidth` and `window.innerHeight`.

#### height

```ts
height: number;
```

#### width

```ts
width: number;
```

***

### width

```ts
width: number;
```

Defined in: [src/models/Workspace.ts:1398](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/models/Workspace.ts#L1398)

The width of the area of one image panel that images are drawn in, without the padding around the axes. In channel map mode it is the area of one channel.
