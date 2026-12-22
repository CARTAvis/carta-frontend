> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: WorkspaceWriteError

Defined in: [src/models/Workspace.ts:75](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/models/Workspace.ts#L75)

A save or a delete of a workspace that the storage refused. The message says why, for the user.

## Extends

- [`UserDataWriteError`](https://cartavis.org/carta-frontend/next/api/models/classes/UserDataWriteError.md)

## Constructors

### Constructor

```ts
new WorkspaceWriteError(message): WorkspaceWriteError;
```

Defined in: [src/models/Workspace.ts:76](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/models/Workspace.ts#L76)

#### Parameters

##### message

`string`

#### Returns

`WorkspaceWriteError`

#### Overrides

[`UserDataWriteError`](https://cartavis.org/carta-frontend/next/api/models/classes/UserDataWriteError.md).[`constructor`](https://cartavis.org/carta-frontend/next/api/models/classes/UserDataWriteError.md#constructor)
