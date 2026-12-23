> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WorkspaceSnapshot

Defined in: [src/stores/Workspace/WorkspaceSnapshotter.ts:32](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Workspace/WorkspaceSnapshotter.ts#L32)

What a capture produced, and what it could not take with it.

## Properties

### issues

```ts
issues: WorkspaceIssue[];
```

Defined in: [src/stores/Workspace/WorkspaceSnapshotter.ts:35](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Workspace/WorkspaceSnapshotter.ts#L35)

One entry per item that could not be captured as it stands.

***

### workspace

```ts
workspace: Workspace;
```

Defined in: [src/stores/Workspace/WorkspaceSnapshotter.ts:33](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Workspace/WorkspaceSnapshotter.ts#L33)
