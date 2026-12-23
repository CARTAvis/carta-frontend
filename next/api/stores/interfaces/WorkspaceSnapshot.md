> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WorkspaceSnapshot

Defined in: [src/stores/Workspace/WorkspaceSnapshotter.ts:32](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Workspace/WorkspaceSnapshotter.ts#L32)

What a capture produced, and what it could not take with it.

## Properties

### issues

```ts
issues: WorkspaceIssue[];
```

Defined in: [src/stores/Workspace/WorkspaceSnapshotter.ts:35](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Workspace/WorkspaceSnapshotter.ts#L35)

One entry per item that could not be captured as it stands.

***

### workspace

```ts
workspace: Workspace;
```

Defined in: [src/stores/Workspace/WorkspaceSnapshotter.ts:33](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Workspace/WorkspaceSnapshotter.ts#L33)
