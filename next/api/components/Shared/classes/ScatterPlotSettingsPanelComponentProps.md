> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: ScatterPlotSettingsPanelComponentProps

Defined in: [src/components/Shared/ScatterPlot/PlotSettings/ScatterPlotSettingsPanelComponent.tsx:10](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/components/Shared/ScatterPlot/PlotSettings/ScatterPlotSettingsPanelComponent.tsx#L10)

## Constructors

### Constructor

```ts
new ScatterPlotSettingsPanelComponentProps(): ScatterPlotSettingsPanelComponentProps;
```

#### Returns

`ScatterPlotSettingsPanelComponentProps`

## Properties

### areAxesEqual

```ts
areAxesEqual: boolean;
```

Defined in: [src/components/Shared/ScatterPlot/PlotSettings/ScatterPlotSettingsPanelComponent.tsx:14](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/components/Shared/ScatterPlot/PlotSettings/ScatterPlotSettingsPanelComponent.tsx#L14)

***

### colorMap

```ts
colorMap: string;
```

Defined in: [src/components/Shared/ScatterPlot/PlotSettings/ScatterPlotSettingsPanelComponent.tsx:11](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/components/Shared/ScatterPlot/PlotSettings/ScatterPlotSettingsPanelComponent.tsx#L11)

***

### handleEqualAxesValuesChanged

```ts
handleEqualAxesValuesChanged: (changeEvent) => void;
```

Defined in: [src/components/Shared/ScatterPlot/PlotSettings/ScatterPlotSettingsPanelComponent.tsx:19](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/components/Shared/ScatterPlot/PlotSettings/ScatterPlotSettingsPanelComponent.tsx#L19)

#### Parameters

##### changeEvent

`ChangeEvent`\<`HTMLInputElement`>

#### Returns

`void`

***

### handleInvertedColorMapChanged

```ts
handleInvertedColorMapChanged: (changeEvent) => void;
```

Defined in: [src/components/Shared/ScatterPlot/PlotSettings/ScatterPlotSettingsPanelComponent.tsx:20](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/components/Shared/ScatterPlot/PlotSettings/ScatterPlotSettingsPanelComponent.tsx#L20)

#### Parameters

##### changeEvent

`ChangeEvent`\<`HTMLInputElement`>

#### Returns

`void`

***

### isColorMapInverted

```ts
isColorMapInverted: boolean;
```

Defined in: [src/components/Shared/ScatterPlot/PlotSettings/ScatterPlotSettingsPanelComponent.tsx:15](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/components/Shared/ScatterPlot/PlotSettings/ScatterPlotSettingsPanelComponent.tsx#L15)

***

### pointTransparency

```ts
pointTransparency: number;
```

Defined in: [src/components/Shared/ScatterPlot/PlotSettings/ScatterPlotSettingsPanelComponent.tsx:13](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/components/Shared/ScatterPlot/PlotSettings/ScatterPlotSettingsPanelComponent.tsx#L13)

***

### referenceAxesColor

```ts
referenceAxesColor: string;
```

Defined in: [src/components/Shared/ScatterPlot/PlotSettings/ScatterPlotSettingsPanelComponent.tsx:23](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/components/Shared/ScatterPlot/PlotSettings/ScatterPlotSettingsPanelComponent.tsx#L23)

***

### referenceAxesThickness

```ts
referenceAxesThickness: number;
```

Defined in: [src/components/Shared/ScatterPlot/PlotSettings/ScatterPlotSettingsPanelComponent.tsx:22](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/components/Shared/ScatterPlot/PlotSettings/ScatterPlotSettingsPanelComponent.tsx#L22)

***

### scatterPlotPointSize

```ts
scatterPlotPointSize: number;
```

Defined in: [src/components/Shared/ScatterPlot/PlotSettings/ScatterPlotSettingsPanelComponent.tsx:12](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/components/Shared/ScatterPlot/PlotSettings/ScatterPlotSettingsPanelComponent.tsx#L12)

***

### setColormap

```ts
setColormap: (val) => void;
```

Defined in: [src/components/Shared/ScatterPlot/PlotSettings/ScatterPlotSettingsPanelComponent.tsx:18](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/components/Shared/ScatterPlot/PlotSettings/ScatterPlotSettingsPanelComponent.tsx#L18)

#### Parameters

##### val

`string`

#### Returns

`void`

***

### setPointTransparency

```ts
setPointTransparency: (val) => void;
```

Defined in: [src/components/Shared/ScatterPlot/PlotSettings/ScatterPlotSettingsPanelComponent.tsx:16](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/components/Shared/ScatterPlot/PlotSettings/ScatterPlotSettingsPanelComponent.tsx#L16)

#### Parameters

##### val

`number`

#### Returns

`void`

***

### setScatterPlotPointSize

```ts
setScatterPlotPointSize: (val) => void;
```

Defined in: [src/components/Shared/ScatterPlot/PlotSettings/ScatterPlotSettingsPanelComponent.tsx:17](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/components/Shared/ScatterPlot/PlotSettings/ScatterPlotSettingsPanelComponent.tsx#L17)

#### Parameters

##### val

`number`

#### Returns

`void`

***

### setShowReferenceAxes

```ts
setShowReferenceAxes: (val) => void;
```

Defined in: [src/components/Shared/ScatterPlot/PlotSettings/ScatterPlotSettingsPanelComponent.tsx:24](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/components/Shared/ScatterPlot/PlotSettings/ScatterPlotSettingsPanelComponent.tsx#L24)

#### Parameters

##### val

`boolean`

#### Returns

`void`

***

### shouldShowReferenceAxes

```ts
shouldShowReferenceAxes: boolean;
```

Defined in: [src/components/Shared/ScatterPlot/PlotSettings/ScatterPlotSettingsPanelComponent.tsx:21](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/components/Shared/ScatterPlot/PlotSettings/ScatterPlotSettingsPanelComponent.tsx#L21)
