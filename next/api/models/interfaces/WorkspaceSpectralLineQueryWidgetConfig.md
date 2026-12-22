> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WorkspaceSpectralLineQueryWidgetConfig

Defined in: [src/models/Workspace.ts:868](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/models/Workspace.ts#L868)

The query settings of a spectral line query widget. A restore does not query again, so the
table of lines is empty. The user queries again to see the lines.

## Properties

### headerTableColumnWidths?

```ts
headerTableColumnWidths?: number[];
```

Defined in: [src/models/Workspace.ts:882](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/models/Workspace.ts#L882)

The widths of the columns of the table that lists the columns of the result: name, display and description.

***

### intensityLimit

```ts
intensityLimit: number;
```

Defined in: [src/models/Workspace.ts:876](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/models/Workspace.ts#L876)

***

### intensityLimitEnabled

```ts
intensityLimitEnabled: boolean;
```

Defined in: [src/models/Workspace.ts:875](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/models/Workspace.ts#L875)

***

### range

```ts
range: [number, number];
```

Defined in: [src/models/Workspace.ts:871](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/models/Workspace.ts#L871)

The range, from and to, in `unit`.

***

### rangeByCenter

```ts
rangeByCenter: [number, number];
```

Defined in: [src/models/Workspace.ts:873](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/models/Workspace.ts#L873)

The center and the width on each side of it, in `unit`.

***

### rangeType

```ts
rangeType: SpectralLineQueryRangeType;
```

Defined in: [src/models/Workspace.ts:869](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/models/Workspace.ts#L869)

***

### redshift

```ts
redshift: number;
```

Defined in: [src/models/Workspace.ts:878](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/models/Workspace.ts#L878)

***

### redshiftType

```ts
redshiftType: RedshiftType;
```

Defined in: [src/models/Workspace.ts:877](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/models/Workspace.ts#L877)

***

### result?

```ts
result?: WorkspaceSpectralLineQueryResult;
```

Defined in: [src/models/Workspace.ts:886](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/models/Workspace.ts#L886)

The result table. Left out when the widget showed no result. A restore runs the query again.

***

### resultTableHeight?

```ts
resultTableHeight?: number;
```

Defined in: [src/models/Workspace.ts:884](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/models/Workspace.ts#L884)

The height of the result table, in percent of the area below the query settings. Left out while the separator is where it starts.

***

### spectralProfilerId?

```ts
spectralProfilerId?: string;
```

Defined in: [src/models/Workspace.ts:880](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/models/Workspace.ts#L880)

The spectral profiler that the lines are plotted on, by its widget ID.

***

### unit

```ts
unit: SpectralLineQueryUnit;
```

Defined in: [src/models/Workspace.ts:874](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/models/Workspace.ts#L874)
