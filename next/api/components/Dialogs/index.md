> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# components/Dialogs

## Classes

- [AboutDialogComponent](https://cartavis.org/carta-frontend/next/api/components/Dialogs/classes/AboutDialogComponent.md)
- [CodeSnippetDialogComponent](https://cartavis.org/carta-frontend/next/api/components/Dialogs/classes/CodeSnippetDialogComponent.md)
- [ContourDialogComponent](https://cartavis.org/carta-frontend/next/api/components/Dialogs/classes/ContourDialogComponent.md)
- [DraggableDialogComponent](https://cartavis.org/carta-frontend/next/api/components/Dialogs/classes/DraggableDialogComponent.md)
- [ExternalPageDialogComponent](https://cartavis.org/carta-frontend/next/api/components/Dialogs/classes/ExternalPageDialogComponent.md)
- [FileBrowserDialogComponent](https://cartavis.org/carta-frontend/next/api/components/Dialogs/classes/FileBrowserDialogComponent.md)
- [FileInfoDialogComponent](https://cartavis.org/carta-frontend/next/api/components/Dialogs/classes/FileInfoDialogComponent.md)
- [FittingDialogComponent](https://cartavis.org/carta-frontend/next/api/components/Dialogs/classes/FittingDialogComponent.md)
- [ImageSaveComponent](https://cartavis.org/carta-frontend/next/api/components/Dialogs/classes/ImageSaveComponent.md)
- [LayoutDialogComponent](https://cartavis.org/carta-frontend/next/api/components/Dialogs/classes/LayoutDialogComponent.md)
- [PreferenceDialogComponent](https://cartavis.org/carta-frontend/next/api/components/Dialogs/classes/PreferenceDialogComponent.md)
- [RegionDialogComponent](https://cartavis.org/carta-frontend/next/api/components/Dialogs/classes/RegionDialogComponent.md)
- [RegionSelectComponent](https://cartavis.org/carta-frontend/next/api/components/Dialogs/classes/RegionSelectComponent.md)
- [ResizableDialogComponentProps](https://cartavis.org/carta-frontend/next/api/components/Dialogs/classes/ResizableDialogComponentProps.md)
- [StokesDialogComponent](https://cartavis.org/carta-frontend/next/api/components/Dialogs/classes/StokesDialogComponent.md)
- [TaskProgressDialogComponent](https://cartavis.org/carta-frontend/next/api/components/Dialogs/classes/TaskProgressDialogComponent.md)
- [TelemetryDialogComponent](https://cartavis.org/carta-frontend/next/api/components/Dialogs/classes/TelemetryDialogComponent.md)
- [VectorOverlayDialogComponent](https://cartavis.org/carta-frontend/next/api/components/Dialogs/classes/VectorOverlayDialogComponent.md)

## Variables

### LayoutMappingComponent

```ts
const LayoutMappingComponent: any;
```

Defined in: [src/components/Dialogs/LayoutDialog/LayoutDialogComponent.tsx:341](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Dialogs/LayoutDialog/LayoutDialogComponent.tsx#L341)

***

### OnlineDataQueryDialogComponent

```ts
const OnlineDataQueryDialogComponent: any;
```

Defined in: [src/components/Dialogs/OnlineDataQueryDialog/OnlineDataQueryDialogComponent.tsx:19](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Dialogs/OnlineDataQueryDialog/OnlineDataQueryDialogComponent.tsx#L19)

***

### ShareWorkspaceDialogComponent

```ts
const ShareWorkspaceDialogComponent: any;
```

Defined in: [src/components/Dialogs/ShareWorkspaceDialog/ShareWorkspaceDialogComponent.tsx:13](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Dialogs/ShareWorkspaceDialog/ShareWorkspaceDialogComponent.tsx#L13)

***

### WorkspaceDialogComponent

```ts
const WorkspaceDialogComponent: any;
```

Defined in: [src/components/Dialogs/WorkspaceDialog/WorkspaceDialogComponent.tsx:38](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Dialogs/WorkspaceDialog/WorkspaceDialogComponent.tsx#L38)

***

### WorkspaceRestoreDialogComponent

```ts
const WorkspaceRestoreDialogComponent: any;
```

Defined in: [src/components/Dialogs/WorkspaceRestoreDialog/WorkspaceRestoreDialogComponent.tsx:49](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Dialogs/WorkspaceRestoreDialog/WorkspaceRestoreDialogComponent.tsx#L49)

Shows the progress of a workspace restore: the stage, the item of the stage, and what the restore
waits for. When a stage has items that failed, it shows them instead, with a choice for each, until
the user continues. Cancel stops the restore at any time. It clears the session if the restore
has changed it.

The dialog hides while the user chooses a file for an item in the file browser. Otherwise it would
cover the file browser.

***

### WorkspaceRestoreReportDialogComponent

```ts
const WorkspaceRestoreReportDialogComponent: any;
```

Defined in: [src/components/Dialogs/WorkspaceRestoreReportDialog/WorkspaceRestoreReportDialogComponent.tsx:90](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Dialogs/WorkspaceRestoreReportDialog/WorkspaceRestoreReportDialogComponent.tsx#L90)

Lists what the last workspace restore could not bring back as saved, in three groups:

- items that are not in the session, each marked as failed or skipped. Under each item, the
  report lists what the restore left out or changed because of it, such as the widgets that
  showed a skipped image.
- items that are in the session, but not as saved.
- images and catalogs that opened from a file that the user chose. The user can write these new
  locations to the stored workspace, and change nothing else in it.
