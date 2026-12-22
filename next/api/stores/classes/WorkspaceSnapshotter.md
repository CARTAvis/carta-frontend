> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: WorkspaceSnapshotter

Defined in: [src/stores/Workspace/WorkspaceSnapshotter.ts:63](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Workspace/WorkspaceSnapshotter.ts#L63)

Takes what the running session is showing and turns it into a workspace, one named stage at a
time.

This is the counterpart of [WorkspaceRestorer](https://cartavis.org/carta-frontend/next/api/stores/classes/WorkspaceRestorer.md). Each stage here has a stage there that reads
back what it writes. The stage numbers of the two classes do not match. The snapshotter owns which items
are captured and the IDs they refer to each other by. What each piece of state means stays with
whoever owns it: a frame's own config stores, a catalog's profile store for its table and query,
and its display store for how it is drawn.

The workspace it returns is detached from the session: nothing in it is an observable the session
can go on changing while the workspace is being written out.

## Constructors

### Constructor

```ts
new WorkspaceSnapshotter(): WorkspaceSnapshotter;
```

#### Returns

`WorkspaceSnapshotter`

## Properties

### MAX_SAVED_SELECTION_RUNS

```ts
readonly static MAX_SAVED_SELECTION_RUNS: 100000 = 100_000;
```

Defined in: [src/stores/Workspace/WorkspaceSnapshotter.ts:68](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Workspace/WorkspaceSnapshotter.ts#L68)

The most runs of consecutive selected rows that a workspace keeps, over all of its catalogs.
A run takes about 14 bytes, so the selections take at most about 1.4 MB.

***

### UNSAVED_REQUEST_REASONS

```ts
readonly static UNSAVED_REQUEST_REASONS: object;
```

Defined in: [src/stores/Workspace/WorkspaceSnapshotter.ts:74](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Workspace/WorkspaceSnapshotter.ts#L74)

The reasons that a request for generated images is not saved. Each reason has a hint that says
what the user can do before saving, so that the request is saved.

#### momentsNotTold

```ts
readonly momentsNotTold: object;
```

##### momentsNotTold.hint

```ts
readonly hint: "Save the moment images as files, and open the files instead" = "Save the moment images as files, and open the files instead";
```

##### momentsNotTold.reason

```ts
readonly reason: "it cannot tell which moment each of its images is" = "it cannot tell which moment each of its images is";
```

#### referenceNotSaved

```ts
readonly referenceNotSaved: object;
```

##### referenceNotSaved.hint

```ts
readonly hint: "Match the image it was made from to an image that can be saved, or stop matching it" = "Match the image it was made from to an image that can be saved, or stop matching it";
```

##### referenceNotSaved.reason

```ts
readonly reason: "the image it was made from is matched to an image that was not saved" = "the image it was made from is matched to an image that was not saved";
```

#### regionDeleted

```ts
readonly regionDeleted: object;
```

##### regionDeleted.hint

```ts
readonly hint: "Draw the region again, make the image again, and close the old one" = "Draw the region again, make the image again, and close the old one";
```

##### regionDeleted.reason

```ts
readonly reason: "the region it was made over has been deleted" = "the region it was made over has been deleted";
```

#### sourceClosed

```ts
readonly sourceClosed: object;
```

##### sourceClosed.hint

```ts
readonly hint: "Open the image it was made from, make the image again, and close the old one" = "Open the image it was made from, make the image again, and close the old one";
```

##### sourceClosed.reason

```ts
readonly reason: "the image it was made from is closed" = "the image it was made from is closed";
```

#### sourceNotSaved

```ts
readonly sourceNotSaved: object;
```

##### sourceNotSaved.hint

```ts
readonly hint: "Fix the image it was made from first, or make the image again from an image that can be saved" = "Fix the image it was made from first, or make the image again from an image that can be saved";
```

##### sourceNotSaved.reason

```ts
readonly reason: "the image it was made from was not saved" = "the image it was made from was not saved";
```

## Methods

### capture()

```ts
capture(): WorkspaceSnapshot;
```

Defined in: [src/stores/Workspace/WorkspaceSnapshotter.ts:146](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Workspace/WorkspaceSnapshotter.ts#L146)

Capture the session as a workspace.

#### Returns

[`WorkspaceSnapshot`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/WorkspaceSnapshot.md)

the workspace, detached from the session's own state, and one entry per item that
could not be captured as it stands.

***

### findIssues()

```ts
findIssues(): WorkspaceIssue[];
```

Defined in: [src/stores/Workspace/WorkspaceSnapshotter.ts:129](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Workspace/WorkspaceSnapshotter.ts#L129)

Returns what a capture of the session would leave out, without capturing the session. The
Workspace dialog runs it before the user saves, and again when the session changes. So it does
only the work that finds the issues.

#### Returns

[`WorkspaceIssue`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceIssue.md)\[]
