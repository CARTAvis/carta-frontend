> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: NewerWorkspaceError

Defined in: [src/models/Workspace.ts:83](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/models/Workspace.ts#L83)

Thrown when a newer version of CARTA saved a workspace that this version cannot read.

## Extends

- `Error`

## Constructors

### Constructor

```ts
new NewerWorkspaceError(version): NewerWorkspaceError;
```

Defined in: [src/models/Workspace.ts:84](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/models/Workspace.ts#L84)

#### Parameters

##### version

`number`

#### Returns

`NewerWorkspaceError`

#### Overrides

`Error.constructor`

## Properties

### version

```ts
readonly version: number;
```

Defined in: [src/models/Workspace.ts:84](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/models/Workspace.ts#L84)
