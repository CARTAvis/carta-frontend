> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WorkspaceIdReader

Defined in: [src/models/Widget/WidgetWorkspaceConfig.ts:59](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/models/Widget/WidgetWorkspaceConfig.ts#L59)

Gives the IDs in this session of the data that a widget showed, while a workspace is restored.

## Methods

### fileIdOf()

```ts
fileIdOf(workspaceImageId): number | undefined;
```

Defined in: [src/models/Widget/WidgetWorkspaceConfig.ts:61](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/models/Widget/WidgetWorkspaceConfig.ts#L61)

Returns the file ID that a workspace image has in this session, or nothing when the image was not restored.

#### Parameters

##### workspaceImageId

`number`

#### Returns

`number` | `undefined`

***

### isActivePvPreviewPending()?

```ts
isActivePvPreviewPending?(): boolean;
```

Defined in: [src/models/Widget/WidgetWorkspaceConfig.ts:76](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/models/Widget/WidgetWorkspaceConfig.ts#L76)

Returns whether the image in front was a PV preview that the restore makes again later. A
widget that follows the image in front then applies its saved view once the preview is in front.

#### Returns

`boolean`

***

### regionIdOf()

```ts
regionIdOf(workspaceImageId, savedRegionId): number | undefined;
```

Defined in: [src/models/Widget/WidgetWorkspaceConfig.ts:69](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/models/Widget/WidgetWorkspaceConfig.ts#L69)

Returns the ID that a saved region has in this session, or nothing when the region was not
restored.

#### Parameters

##### workspaceImageId

`number` | `undefined`

the workspace ID of the image that the region was saved on. Leave
it out for the image that was in front.

##### savedRegionId

`number`

#### Returns

`number` | `undefined`

***

### wasActiveImageRestored()

```ts
wasActiveImageRestored(): boolean;
```

Defined in: [src/models/Widget/WidgetWorkspaceConfig.ts:71](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/models/Widget/WidgetWorkspaceConfig.ts#L71)

Returns whether the image that was in front when the workspace was saved was restored. A widget that follows the active image showed this image.

#### Returns

`boolean`

***

### wasCursorRestoredOn()?

```ts
wasCursorRestoredOn?(fileId): boolean;
```

Defined in: [src/models/Widget/WidgetWorkspaceConfig.ts:78](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/models/Widget/WidgetWorkspaceConfig.ts#L78)

Returns whether the restore put the cursor back where it was saved on the image with this file ID.

#### Parameters

##### fileId

`number`

#### Returns

`boolean`
