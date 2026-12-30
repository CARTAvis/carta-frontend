> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: DataSourceSelectComponentProps

Defined in: [src/components/Shared/DataSourceSelect/DataSourceSelectComponent.tsx:8](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/components/Shared/DataSourceSelect/DataSourceSelectComponent.tsx#L8)

## Properties

### data-testid?

```ts
"data-testid"?: string;
```

Defined in: [src/components/Shared/DataSourceSelect/DataSourceSelectComponent.tsx:13](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/components/Shared/DataSourceSelect/DataSourceSelectComponent.tsx#L13)

***

### disabled?

```ts
disabled?: boolean;
```

Defined in: [src/components/Shared/DataSourceSelect/DataSourceSelectComponent.tsx:11](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/components/Shared/DataSourceSelect/DataSourceSelectComponent.tsx#L11)

***

### fill?

```ts
fill?: boolean;
```

Defined in: [src/components/Shared/DataSourceSelect/DataSourceSelectComponent.tsx:12](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/components/Shared/DataSourceSelect/DataSourceSelectComponent.tsx#L12)

***

### frame

```ts
frame: 
  | Pick<FrameStore, "id" | "filename" | "isPreview">
  | null
  | undefined;
```

Defined in: [src/components/Shared/DataSourceSelect/DataSourceSelectComponent.tsx:9](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/components/Shared/DataSourceSelect/DataSourceSelectComponent.tsx#L9)

***

### onSelect

```ts
onSelect: (frame) => void;
```

Defined in: [src/components/Shared/DataSourceSelect/DataSourceSelectComponent.tsx:10](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/components/Shared/DataSourceSelect/DataSourceSelectComponent.tsx#L10)

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)

#### Returns

`void`
