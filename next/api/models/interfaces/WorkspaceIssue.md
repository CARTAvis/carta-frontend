> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WorkspaceIssue

Defined in: [src/models/Workspace.ts:1417](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/models/Workspace.ts#L1417)

One item a workspace could not be saved with, or could not be brought back as it was saved.

The message is what a person reads; the kind and subject are what code groups and filters by, so
that a session with many items does not report one flat list of sentences. They repeat what the
message says on purpose: the message has to stand on its own in a log.

## Properties

### catalogIds?

```ts
catalogIds?: number[];
```

Defined in: [src/models/Workspace.ts:1443](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/models/Workspace.ts#L1443)

The Workspace IDs of the saved catalogs that are not in the session because of this item.

***

### causeCatalogId?

```ts
causeCatalogId?: number;
```

Defined in: [src/models/Workspace.ts:1445](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/models/Workspace.ts#L1445)

The Workspace ID of the saved catalog that caused this issue. For example, the catalog is not in the session, or it is the first query to a mirror that timed out.

***

### causeImageId?

```ts
causeImageId?: number;
```

Defined in: [src/models/Workspace.ts:1441](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/models/Workspace.ts#L1441)

The Workspace ID of the saved image that caused this issue. The issue happened because this image is not in the session.

***

### effect?

```ts
effect?: WorkspaceIssueEffect;
```

Defined in: [src/models/Workspace.ts:1447](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/models/Workspace.ts#L1447)

How a widget differs from the workspace. The report groups the widgets with the same effect.

***

### effectDetail?

```ts
effectDetail?: string;
```

Defined in: [src/models/Workspace.ts:1452](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/models/Workspace.ts#L1452)

What the widget shows now, when it differs between widgets with the same effect, such as "the
catalog sources.vot" for a catalog widget. The report groups the widgets with the same detail.

***

### hint?

```ts
hint?: string;
```

Defined in: [src/models/Workspace.ts:1424](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/models/Workspace.ts#L1424)

What the user can do before saving, so that the item is saved. Only a save sets it.

***

### imageIds?

```ts
imageIds?: number[];
```

Defined in: [src/models/Workspace.ts:1439](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/models/Workspace.ts#L1439)

The Workspace IDs of the saved images that are not in the session because of this item.

***

### kind

```ts
kind: WorkspaceItemKind;
```

Defined in: [src/models/Workspace.ts:1418](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/models/Workspace.ts#L1418)

***

### label?

```ts
label?: string;
```

Defined in: [src/models/Workspace.ts:1435](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/models/Workspace.ts#L1435)

How the restore report names the item, such as "The image cube.fits". The report shows the
label next to the outcome tag. So the label does not need to say "Skipped" or "Could not".
The report names a widget by its title instead.

***

### message

```ts
message: string;
```

Defined in: [src/models/Workspace.ts:1422](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/models/Workspace.ts#L1422)

What happened, as a whole sentence naming the subject.

***

### outcome?

```ts
outcome?: WorkspaceIssueOutcome;
```

Defined in: [src/models/Workspace.ts:1429](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/models/Workspace.ts#L1429)

Set by a restore when the item is not in the session, so a save of the session leaves the
item out. Undefined when the item is in the session, but not as it was saved.

***

### reason?

```ts
reason?: string;
```

Defined in: [src/models/Workspace.ts:1437](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/models/Workspace.ts#L1437)

Why the item is not restored as saved, without the name of the item. The report shows it after the label.

***

### subject

```ts
subject: string;
```

Defined in: [src/models/Workspace.ts:1420](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/models/Workspace.ts#L1420)

How the item is named to the user: a filename, a query, or a widget ID.
