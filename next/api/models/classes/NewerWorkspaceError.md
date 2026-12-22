> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: NewerWorkspaceError

Defined in: [src/models/Workspace.ts:83](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L83)

Thrown when a newer version of CARTA saved a workspace that this version cannot read.

## Extends

- `Error`

## Constructors

### Constructor

```ts
new NewerWorkspaceError(version): NewerWorkspaceError;
```

Defined in: [src/models/Workspace.ts:84](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L84)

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

Defined in: [src/models/Workspace.ts:84](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L84)
