> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: LinePlotSettingsPanelComponentProps

Defined in: components/Shared/LinePlot/PlotSettings/LinePlotSettingsPanelComponent.tsx:11

## Constructors

### Constructor

```ts
new LinePlotSettingsPanelComponentProps(): LinePlotSettingsPanelComponentProps;
```

#### Returns

`LinePlotSettingsPanelComponentProps`

## Properties

### clearXYBounds?

```ts
clearXYBounds?: () => void;
```

Defined in: components/Shared/LinePlot/PlotSettings/LinePlotSettingsPanelComponent.tsx:38

#### Returns

`void`

***

### disableShowWCSAxis?

```ts
disableShowWCSAxis?: boolean;
```

Defined in: components/Shared/LinePlot/PlotSettings/LinePlotSettingsPanelComponent.tsx:20

***

### handleCoordinateChanged?

```ts
handleCoordinateChanged?: (changeEvent) => void;
```

Defined in: components/Shared/LinePlot/PlotSettings/LinePlotSettingsPanelComponent.tsx:39

#### Parameters

##### changeEvent

`ChangeEvent`\<`HTMLSelectElement`>

#### Returns

`void`

***

### handleLogScaleChanged?

```ts
handleLogScaleChanged?: (changeEvent) => void;
```

Defined in: components/Shared/LinePlot/PlotSettings/LinePlotSettingsPanelComponent.tsx:41

#### Parameters

##### changeEvent

`ChangeEvent`\<`HTMLInputElement`>

#### Returns

`void`

***

### handleMarkerTextChanged?

```ts
handleMarkerTextChanged?: (changeEvent) => void;
```

Defined in: components/Shared/LinePlot/PlotSettings/LinePlotSettingsPanelComponent.tsx:42

#### Parameters

##### changeEvent

`ChangeEvent`\<`HTMLInputElement`>

#### Returns

`void`

***

### handleMeanRmsChanged?

```ts
handleMeanRmsChanged?: (changeEvent) => void;
```

Defined in: components/Shared/LinePlot/PlotSettings/LinePlotSettingsPanelComponent.tsx:37

#### Parameters

##### changeEvent

`ChangeEvent`\<`HTMLInputElement`>

#### Returns

`void`

***

### handleWcsAxisChanged?

```ts
handleWcsAxisChanged?: (changeEvent) => void;
```

Defined in: components/Shared/LinePlot/PlotSettings/LinePlotSettingsPanelComponent.tsx:40

#### Parameters

##### changeEvent

`ChangeEvent`\<`HTMLInputElement`>

#### Returns

`void`

***

### handleWcsValuesChanged?

```ts
handleWcsValuesChanged?: (changeEvent) => void;
```

Defined in: components/Shared/LinePlot/PlotSettings/LinePlotSettingsPanelComponent.tsx:36

#### Parameters

##### changeEvent

`ChangeEvent`\<`HTMLInputElement`>

#### Returns

`void`

***

### handleXMaxChange?

```ts
handleXMaxChange?: (ev) => void;
```

Defined in: components/Shared/LinePlot/PlotSettings/LinePlotSettingsPanelComponent.tsx:44

#### Parameters

##### ev

`any`

#### Returns

`void`

***

### handleXMinChange?

```ts
handleXMinChange?: (ev) => void;
```

Defined in: components/Shared/LinePlot/PlotSettings/LinePlotSettingsPanelComponent.tsx:43

#### Parameters

##### ev

`any`

#### Returns

`void`

***

### handleYMaxChange?

```ts
handleYMaxChange?: (ev) => void;
```

Defined in: components/Shared/LinePlot/PlotSettings/LinePlotSettingsPanelComponent.tsx:46

#### Parameters

##### ev

`any`

#### Returns

`void`

***

### handleYMinChange?

```ts
handleYMinChange?: (ev) => void;
```

Defined in: components/Shared/LinePlot/PlotSettings/LinePlotSettingsPanelComponent.tsx:45

#### Parameters

##### ev

`any`

#### Returns

`void`

***

### isAutoScaledX?

```ts
isAutoScaledX?: boolean;
```

Defined in: components/Shared/LinePlot/PlotSettings/LinePlotSettingsPanelComponent.tsx:22

***

### isAutoScaledY?

```ts
isAutoScaledY?: boolean;
```

Defined in: components/Shared/LinePlot/PlotSettings/LinePlotSettingsPanelComponent.tsx:23

***

### lineColorMap

```ts
lineColorMap: Map<LineKey, string>;
```

Defined in: components/Shared/LinePlot/PlotSettings/LinePlotSettingsPanelComponent.tsx:12

***

### lineOptions?

```ts
lineOptions?: LineOption[];
```

Defined in: components/Shared/LinePlot/PlotSettings/LinePlotSettingsPanelComponent.tsx:14

***

### lineOrderedKeys?

```ts
lineOrderedKeys?: LineKey[];
```

Defined in: components/Shared/LinePlot/PlotSettings/LinePlotSettingsPanelComponent.tsx:13

***

### linePlotPointSize

```ts
linePlotPointSize: number;
```

Defined in: components/Shared/LinePlot/PlotSettings/LinePlotSettingsPanelComponent.tsx:17

***

### lineWidth

```ts
lineWidth: number;
```

Defined in: components/Shared/LinePlot/PlotSettings/LinePlotSettingsPanelComponent.tsx:15

***

### logScaleY?

```ts
logScaleY?: boolean;
```

Defined in: components/Shared/LinePlot/PlotSettings/LinePlotSettingsPanelComponent.tsx:26

***

### markerTextVisible?

```ts
markerTextVisible?: boolean;
```

Defined in: components/Shared/LinePlot/PlotSettings/LinePlotSettingsPanelComponent.tsx:27

***

### meanRmsVisible?

```ts
meanRmsVisible?: boolean;
```

Defined in: components/Shared/LinePlot/PlotSettings/LinePlotSettingsPanelComponent.tsx:21

***

### plotType

```ts
plotType: PlotType;
```

Defined in: components/Shared/LinePlot/PlotSettings/LinePlotSettingsPanelComponent.tsx:16

***

### profileCoordinateOptions?

```ts
profileCoordinateOptions?: any;
```

Defined in: components/Shared/LinePlot/PlotSettings/LinePlotSettingsPanelComponent.tsx:25

***

### setLineColor

```ts
setLineColor: (lineKey, color) => void;
```

Defined in: components/Shared/LinePlot/PlotSettings/LinePlotSettingsPanelComponent.tsx:32

#### Parameters

##### lineKey

[`LineKey`](https://cartavis.org/carta-frontend/5.1.0/api/models/index.md#linekey)

##### color

`string`

#### Returns

`void`

***

### setLinePlotPointSize

```ts
setLinePlotPointSize: (val) => void;
```

Defined in: components/Shared/LinePlot/PlotSettings/LinePlotSettingsPanelComponent.tsx:34

#### Parameters

##### val

`number`

#### Returns

`void`

***

### setLineWidth

```ts
setLineWidth: (val) => void;
```

Defined in: components/Shared/LinePlot/PlotSettings/LinePlotSettingsPanelComponent.tsx:33

#### Parameters

##### val

`number`

#### Returns

`void`

***

### setPlotType

```ts
setPlotType: (val) => void;
```

Defined in: components/Shared/LinePlot/PlotSettings/LinePlotSettingsPanelComponent.tsx:35

#### Parameters

##### val

[`PlotType`](https://cartavis.org/carta-frontend/5.1.0/api/components/Shared/enumerations/PlotType.md)

#### Returns

`void`

***

### showWCSAxis?

```ts
showWCSAxis?: boolean;
```

Defined in: components/Shared/LinePlot/PlotSettings/LinePlotSettingsPanelComponent.tsx:19

***

### userSelectedCoordinate?

```ts
userSelectedCoordinate?: string;
```

Defined in: components/Shared/LinePlot/PlotSettings/LinePlotSettingsPanelComponent.tsx:24

***

### useWcsValues?

```ts
useWcsValues?: boolean;
```

Defined in: components/Shared/LinePlot/PlotSettings/LinePlotSettingsPanelComponent.tsx:18

***

### xMaxVal?

```ts
xMaxVal?: number;
```

Defined in: components/Shared/LinePlot/PlotSettings/LinePlotSettingsPanelComponent.tsx:29

***

### xMinVal?

```ts
xMinVal?: number;
```

Defined in: components/Shared/LinePlot/PlotSettings/LinePlotSettingsPanelComponent.tsx:28

***

### yMaxVal?

```ts
yMaxVal?: number;
```

Defined in: components/Shared/LinePlot/PlotSettings/LinePlotSettingsPanelComponent.tsx:31

***

### yMinVal?

```ts
yMinVal?: number;
```

Defined in: components/Shared/LinePlot/PlotSettings/LinePlotSettingsPanelComponent.tsx:30
