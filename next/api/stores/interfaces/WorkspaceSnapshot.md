> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WorkspaceSnapshot

Defined in: [src/stores/Workspace/WorkspaceSnapshotter.ts:32](https://github.com/CARTAvis/carta-frontend/blob/c54b48dfe688372192487884c2e6fd2e9b96435e/src/stores/Workspace/WorkspaceSnapshotter.ts#L32)

What a capture produced, and what it could not take with it.

## Properties

### issues

```ts
issues: WorkspaceIssue[];
```

Defined in: [src/stores/Workspace/WorkspaceSnapshotter.ts:35](https://github.com/CARTAvis/carta-frontend/blob/c54b48dfe688372192487884c2e6fd2e9b96435e/src/stores/Workspace/WorkspaceSnapshotter.ts#L35)

One entry per item that could not be captured as it stands.

***

### workspace

```ts
workspace: Workspace;
```

Defined in: [src/stores/Workspace/WorkspaceSnapshotter.ts:33](https://github.com/CARTAvis/carta-frontend/blob/c54b48dfe688372192487884c2e6fd2e9b96435e/src/stores/Workspace/WorkspaceSnapshotter.ts#L33)
