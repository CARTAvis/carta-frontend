> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: RenderConfigWorkspaceLayoutConfig

Defined in: [src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:30](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts#L30)

What a render config widget saves in the layout copy of a workspace.

## Extends

- `Omit`\<[`RenderConfigWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/RenderConfigWidgetConfig.md), `LinePlotDataRangeField`>

## Properties

### linePlotPointSize

```ts
linePlotPointSize: number;
```

Defined in: [src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:17](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts#L17)

#### Inherited from

[`RenderConfigWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/RenderConfigWidgetConfig.md).[`linePlotPointSize`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/RenderConfigWidgetConfig.md#lineplotpointsize)

***

### lineWidth

```ts
lineWidth: number;
```

Defined in: [src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:16](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts#L16)

#### Inherited from

[`RenderConfigWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/RenderConfigWidgetConfig.md).[`lineWidth`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/RenderConfigWidgetConfig.md#linewidth)

***

### logScaleY

```ts
logScaleY: boolean;
```

Defined in: [src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:18](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts#L18)

#### Inherited from

[`RenderConfigWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/RenderConfigWidgetConfig.md).[`logScaleY`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/RenderConfigWidgetConfig.md#logscaley)

***

### markerTextVisible

```ts
markerTextVisible: boolean;
```

Defined in: [src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:19](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts#L19)

#### Inherited from

[`RenderConfigWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/RenderConfigWidgetConfig.md).[`markerTextVisible`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/RenderConfigWidgetConfig.md#markertextvisible)

***

### meanRmsVisible

```ts
meanRmsVisible: boolean;
```

Defined in: [src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:20](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts#L20)

#### Inherited from

[`RenderConfigWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/RenderConfigWidgetConfig.md).[`meanRmsVisible`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/RenderConfigWidgetConfig.md#meanrmsvisible)

***

### plotType

```ts
plotType: PlotType;
```

Defined in: [src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:21](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts#L21)

#### Inherited from

[`RenderConfigWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/RenderConfigWidgetConfig.md).[`plotType`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/RenderConfigWidgetConfig.md#plottype)

***

### primaryLineColor

```ts
primaryLineColor: string;
```

Defined in: [src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:15](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts#L15)

#### Inherited from

[`RenderConfigWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/RenderConfigWidgetConfig.md).[`primaryLineColor`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/RenderConfigWidgetConfig.md#primarylinecolor)

***

### widgetId

```ts
widgetId: string;
```

Defined in: [src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts:32](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Widgets/RenderConfigWidgetStore/RenderConfigWidgetStore.ts#L32)

The own ID of the widget. It stays the same in every session that restores the workspace.
