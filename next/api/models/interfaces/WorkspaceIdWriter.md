> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WorkspaceIdWriter

Defined in: [src/models/Widget/WidgetWorkspaceConfig.ts:53](https://github.com/CARTAvis/carta-frontend/blob/e65bae3dc9d2983afc2fb7d3eb4c057d8c2a5195/src/models/Widget/WidgetWorkspaceConfig.ts#L53)

Gives the workspace IDs of the data that a widget shows, while a workspace is saved.

## Methods

### imageIdOf()

```ts
imageIdOf(fileId): number | undefined;
```

Defined in: [src/models/Widget/WidgetWorkspaceConfig.ts:55](https://github.com/CARTAvis/carta-frontend/blob/e65bae3dc9d2983afc2fb7d3eb4c057d8c2a5195/src/models/Widget/WidgetWorkspaceConfig.ts#L55)

Returns the workspace ID of an image, or nothing when the workspace does not save the image.

#### Parameters

##### fileId

`number`

#### Returns

`number` | `undefined`
