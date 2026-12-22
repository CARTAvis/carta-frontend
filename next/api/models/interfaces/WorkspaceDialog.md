> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WorkspaceDialog

Defined in: [src/models/Workspace.ts:1194](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L1194)

Where an open analysis dialog was and the tab that it showed.

## Properties

### height?

```ts
height?: number;
```

Defined in: [src/models/Workspace.ts:1199](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L1199)

***

### search?

```ts
search?: string;
```

Defined in: [src/models/Workspace.ts:1203](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L1203)

The File Info dialog: the text of the header search. Left out when the search was closed.

***

### settingsHeight?

```ts
settingsHeight?: number;
```

Defined in: [src/models/Workspace.ts:1205](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L1205)

The Image Fitting dialog: the height of the fitting settings, in percent of the area below the data source. Left out while the separator was where it starts.

***

### tab?

```ts
tab?: string;
```

Defined in: [src/models/Workspace.ts:1201](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L1201)

The name of the tab that the dialog showed, such as "Styling". Left out when the user did not choose a tab.

***

### widgetsBelow?

```ts
widgetsBelow?: number;
```

Defined in: [src/models/Workspace.ts:1210](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L1210)

How many floating widgets and settings panels were below the dialog. The dialogs and the
floating widgets share one stacking order, so a restore puts the dialog back between them.

***

### width?

```ts
width?: number;
```

Defined in: [src/models/Workspace.ts:1198](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L1198)

***

### x?

```ts
x?: number;
```

Defined in: [src/models/Workspace.ts:1196](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L1196)

Where the dialog was, in pixels of the browser window. Left out when it was in the middle of the window, where it opens.

***

### y?

```ts
y?: number;
```

Defined in: [src/models/Workspace.ts:1197](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L1197)
