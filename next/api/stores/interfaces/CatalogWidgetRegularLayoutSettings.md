> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: CatalogWidgetRegularLayoutSettings

Defined in: [src/stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:11](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/CatalogWidget/CatalogWidgetStore.ts#L11)

What a regular layout keeps for a catalog widget: the session file ID of
the catalog that the widget shows, how its sources are drawn, and where the table is split.

## Extends

- `Partial`\<[`CatalogLayoutStyle`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogLayoutStyle.md)>

## Properties

### catalogColor?

```ts
catalogColor?: string;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:124](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Catalog/CatalogDisplayStore.ts#L124)

#### Inherited from

[`CatalogLayoutStyle`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogLayoutStyle.md).[`catalogColor`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogLayoutStyle.md#catalogcolor)

***

### catalogFileId?

```ts
catalogFileId?: number;
```

Defined in: [src/stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:12](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/CatalogWidget/CatalogWidgetStore.ts#L12)

***

### catalogShape?

```ts
catalogShape?: CatalogOverlayShape;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:128](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Catalog/CatalogDisplayStore.ts#L128)

#### Inherited from

[`CatalogLayoutStyle`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogLayoutStyle.md).[`catalogShape`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogLayoutStyle.md#catalogshape)

***

### catalogSize?

```ts
catalogSize?: number;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:127](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Catalog/CatalogDisplayStore.ts#L127)

The size of the sources as they are drawn, in pixels. It is the size that the settings show, multiplied by the pixel size factor.

#### Inherited from

[`CatalogLayoutStyle`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogLayoutStyle.md).[`catalogSize`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogLayoutStyle.md#catalogsize)

***

### highlightColor?

```ts
highlightColor?: string;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:125](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Catalog/CatalogDisplayStore.ts#L125)

#### Inherited from

[`CatalogLayoutStyle`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogLayoutStyle.md).[`highlightColor`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogLayoutStyle.md#highlightcolor)

***

### tableSeparatorPosition?

```ts
tableSeparatorPosition?: string;
```

Defined in: [src/stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:13](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Widgets/CatalogWidget/CatalogWidgetStore.ts#L13)

***

### thickness?

```ts
thickness?: number;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:129](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Catalog/CatalogDisplayStore.ts#L129)

#### Inherited from

[`CatalogLayoutStyle`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogLayoutStyle.md).[`thickness`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogLayoutStyle.md#thickness)
