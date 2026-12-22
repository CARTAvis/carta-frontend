> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WorkspaceSpectralLineQueryResult

Defined in: [src/models/Workspace.ts:890](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L890)

The result table of a spectral line query. The lines themselves are not saved.

## Properties

### columns

```ts
columns: Record<string, {
  display: boolean;
  filter: string;
  width: number;
}>;
```

Defined in: [src/models/Workspace.ts:898](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L898)

Whether each column is shown, its filter text and its width, by the column name.

***

### filtered

```ts
filtered: boolean;
```

Defined in: [src/models/Workspace.ts:900](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L900)

Whether the filters were applied. A filter text can be typed without being applied.

***

### frequencyRange

```ts
frequencyRange: [number, number];
```

Defined in: [src/models/Workspace.ts:892](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L892)

The frequency range of the query, in MHz.

***

### intensityLimit?

```ts
intensityLimit?: number;
```

Defined in: [src/models/Workspace.ts:894](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L894)

The lowest intensity of the query. Left out when the query had no intensity limit.

***

### rowCount

```ts
rowCount: number;
```

Defined in: [src/models/Workspace.ts:896](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L896)

The number of lines that the query returned.

***

### selectedRowRanges

```ts
selectedRowRanges: [number, number][];
```

Defined in: [src/models/Workspace.ts:903](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L903)

The selected lines, by their row in the result of the query.

***

### sort?

```ts
sort?: object;
```

Defined in: [src/models/Workspace.ts:901](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L901)

#### columnName

```ts
columnName: string;
```

#### sortingType

```ts
sortingType: SortingType;
```
