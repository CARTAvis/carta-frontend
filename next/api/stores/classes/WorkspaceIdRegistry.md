> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: WorkspaceIdRegistry

Defined in: [src/stores/Workspace/WorkspaceIdRegistry.ts:26](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Workspace/WorkspaceIdRegistry.ts#L26)

The IDs a workspace knows this session's images and catalogs by.

A session file ID says nothing across a save: it is handed out when a file is opened and handed
out again to a different file after that one is closed, so a widget that named a catalog by it
would come back pointing at whatever now holds that number. A workspace ID is given to an item
when it is opened and belongs to it for as long as it is loaded, which is what lets a saved
workspace, and the widgets inside it, name the same item twice.

An ID is allocated when an item is opened rather than when a workspace is saved, so that saving
only reads. Restoring is the one case where the ID comes from outside: a workspace already names
its items, so those IDs are adopted rather than allocated.

## Accessors

### Instance

#### Get Signature

```ts
get static Instance(): WorkspaceIdRegistry;
```

Defined in: [src/stores/Workspace/WorkspaceIdRegistry.ts:29](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Workspace/WorkspaceIdRegistry.ts#L29)

##### Returns

`WorkspaceIdRegistry`

## Methods

### adopt()

```ts
adopt(
   kind, 
   sessionId, 
   workspaceId
): void;
```

Defined in: [src/stores/Workspace/WorkspaceIdRegistry.ts:76](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Workspace/WorkspaceIdRegistry.ts#L76)

Take the ID a workspace already knows an item by, for an item that has just been restored
from it. Whatever else held that ID gives it up: the workspace being restored is the
authority on which item it names.

#### Parameters

##### kind

[`WorkspaceIdentifiedItemKind`](https://cartavis.org/carta-frontend/next/api/enums/index.md#workspaceidentifieditemkind)

##### sessionId

`number`

##### workspaceId

`number`

#### Returns

`void`

***

### clear()

```ts
clear(kind): void;
```

Defined in: [src/stores/Workspace/WorkspaceIdRegistry.ts:106](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Workspace/WorkspaceIdRegistry.ts#L106)

Forget the ID of every loaded item of one kind, for a session that is being emptied.

#### Parameters

##### kind

[`WorkspaceIdentifiedItemKind`](https://cartavis.org/carta-frontend/next/api/enums/index.md#workspaceidentifieditemkind)

#### Returns

`void`

***

### register()

```ts
register(kind, sessionId): number;
```

Defined in: [src/stores/Workspace/WorkspaceIdRegistry.ts:56](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Workspace/WorkspaceIdRegistry.ts#L56)

Give a newly opened item the ID a workspace will know it by, or return the one it already has.

#### Parameters

##### kind

[`WorkspaceIdentifiedItemKind`](https://cartavis.org/carta-frontend/next/api/enums/index.md#workspaceidentifieditemkind)

##### sessionId

`number`

#### Returns

`number`

the item's workspace ID.

***

### release()

```ts
release(kind, sessionId): void;
```

Defined in: [src/stores/Workspace/WorkspaceIdRegistry.ts:86](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Workspace/WorkspaceIdRegistry.ts#L86)

Give up the ID an item held, now that it is closed.

#### Parameters

##### kind

[`WorkspaceIdentifiedItemKind`](https://cartavis.org/carta-frontend/next/api/enums/index.md#workspaceidentifieditemkind)

##### sessionId

`number`

#### Returns

`void`

***

### sessionIdOf()

```ts
sessionIdOf(kind, workspaceId): number | undefined;
```

Defined in: [src/stores/Workspace/WorkspaceIdRegistry.ts:101](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Workspace/WorkspaceIdRegistry.ts#L101)

The session file ID a workspace ID now refers to, if that item is loaded.

#### Parameters

##### kind

[`WorkspaceIdentifiedItemKind`](https://cartavis.org/carta-frontend/next/api/enums/index.md#workspaceidentifieditemkind)

##### workspaceId

`number` | `undefined`

#### Returns

`number` | `undefined`

***

### workspaceIdOf()

```ts
workspaceIdOf(kind, sessionId): number | undefined;
```

Defined in: [src/stores/Workspace/WorkspaceIdRegistry.ts:96](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Workspace/WorkspaceIdRegistry.ts#L96)

The ID a workspace knows a loaded item by, if it has one.

#### Parameters

##### kind

[`WorkspaceIdentifiedItemKind`](https://cartavis.org/carta-frontend/next/api/enums/index.md#workspaceidentifieditemkind)

##### sessionId

`number` | `undefined`

#### Returns

`number` | `undefined`
