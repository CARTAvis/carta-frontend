> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WorkspaceOnlineCatalogQuery

Defined in: [src/models/Workspace.ts:978](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L978)

The fields of the online catalog query dialog. The results of a query are saved with each catalog.

## Properties

### center

```ts
center: object;
```

Defined in: [src/models/Workspace.ts:981](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L981)

The center, in the pixels of the image in front, as the dialog keeps it.

#### x?

```ts
x?: string;
```

#### y?

```ts
y?: string;
```

***

### coordinateFormat

```ts
coordinateFormat: NumberFormatType;
```

Defined in: [src/models/Workspace.ts:983](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L983)

***

### coordinateSystem

```ts
coordinateSystem: CatalogSystemType;
```

Defined in: [src/models/Workspace.ts:982](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L982)

***

### database

```ts
database: CatalogDatabase;
```

Defined in: [src/models/Workspace.ts:979](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L979)

***

### maxObjects

```ts
maxObjects: number;
```

Defined in: [src/models/Workspace.ts:986](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L986)

***

### objectName

```ts
objectName: string;
```

Defined in: [src/models/Workspace.ts:987](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L987)

***

### radius

```ts
radius: number;
```

Defined in: [src/models/Workspace.ts:984](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L984)

***

### radiusUnits

```ts
radiusUnits: RadiusUnits;
```

Defined in: [src/models/Workspace.ts:985](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L985)

***

### vizierKeywords

```ts
vizierKeywords: string;
```

Defined in: [src/models/Workspace.ts:988](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L988)

***

### vizierSelectedTables?

```ts
vizierSelectedTables?: string[];
```

Defined in: [src/models/Workspace.ts:995](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L995)

The names of the VizieR tables that are selected in the list.

***

### vizierTables?

```ts
vizierTables?: object[];
```

Defined in: [src/models/Workspace.ts:993](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L993)

The VizieR tables that the last query listed, with their descriptions. Left out when no list is
shown. A restore shows the list again without a query. Loading a table queries it by its name.

#### description

```ts
description: string;
```

#### name

```ts
name: string;
```
