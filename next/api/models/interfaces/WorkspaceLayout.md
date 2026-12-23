> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WorkspaceLayout

Defined in: [src/models/Workspace.ts:1168](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/models/Workspace.ts#L1168)

The arrangement a workspace was saved in, in the same form a saved layout takes.

A workspace keeps its own copy rather than naming a layout, so that reopening it restores the
widgets that show its images and catalogs. Saved layouts stay what they are: arrangements that
can be reused across workspaces.

## Properties

### docked

```ts
docked: any;
```

Defined in: [src/models/Workspace.ts:1170](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/models/Workspace.ts#L1170)

***

### floating

```ts
floating: any[];
```

Defined in: [src/models/Workspace.ts:1171](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/models/Workspace.ts#L1171)

***

### layoutVersion

```ts
layoutVersion: number;
```

Defined in: [src/models/Workspace.ts:1169](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/models/Workspace.ts#L1169)
