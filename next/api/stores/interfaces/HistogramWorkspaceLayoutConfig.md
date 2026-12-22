> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: HistogramWorkspaceLayoutConfig

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:29](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L29)

What a histogram widget saves in the layout copy of a workspace.

## Extends

- `Omit`\<[`HistogramWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/HistogramWidgetConfig.md), `LinePlotDataRangeField`>

## Properties

### autoBins

```ts
autoBins: boolean;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:33](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L33)

***

### linePlotPointSize

```ts
linePlotPointSize: number;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:17](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L17)

#### Inherited from

[`HistogramWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/HistogramWidgetConfig.md).[`linePlotPointSize`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/HistogramWidgetConfig.md#lineplotpointsize)

***

### lineWidth

```ts
lineWidth: number;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:16](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L16)

#### Inherited from

[`HistogramWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/HistogramWidgetConfig.md).[`lineWidth`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/HistogramWidgetConfig.md#linewidth)

***

### logScaleY

```ts
logScaleY: boolean;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:18](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L18)

#### Inherited from

[`HistogramWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/HistogramWidgetConfig.md).[`logScaleY`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/HistogramWidgetConfig.md#logscaley)

***

### meanRmsVisible

```ts
meanRmsVisible: boolean;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:19](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L19)

#### Inherited from

[`HistogramWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/HistogramWidgetConfig.md).[`meanRmsVisible`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/HistogramWidgetConfig.md#meanrmsvisible)

***

### numBins?

```ts
numBins?: number;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:35](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L35)

The number of bins. Left out when the bins are chosen automatically.

***

### plotType

```ts
plotType: PlotType;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:20](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L20)

#### Inherited from

[`HistogramWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/HistogramWidgetConfig.md).[`plotType`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/HistogramWidgetConfig.md#plottype)

***

### primaryLineColor

```ts
primaryLineColor: string;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:15](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L15)

#### Inherited from

[`HistogramWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/HistogramWidgetConfig.md).[`primaryLineColor`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/HistogramWidgetConfig.md#primarylinecolor)

***

### settingsTabId

```ts
settingsTabId: HistogramSettingsTabs;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:32](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L32)

***

### widgetId

```ts
widgetId: string;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:31](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L31)

The own ID of the widget. It stays the same in every session that restores the workspace.
