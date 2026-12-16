> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: UserDataWriteError

Defined in: [src/models/Workspace.ts:67](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L67)

A save or a delete of a workspace, layout or snippet that the storage refused. The message says why, for the user.

## Extends

- `Error`

## Extended by

- [`WorkspaceWriteError`](https://cartavis.org/carta-frontend/next/api/models/classes/WorkspaceWriteError.md)

## Constructors

### Constructor

```ts
new UserDataWriteError(message): UserDataWriteError;
```

Defined in: [src/models/Workspace.ts:68](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L68)

#### Parameters

##### message

`string`

#### Returns

`UserDataWriteError`

#### Overrides

`Error.constructor`
