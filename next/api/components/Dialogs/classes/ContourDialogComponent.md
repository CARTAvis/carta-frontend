> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: ContourDialogComponent

Defined in: [src/components/Dialogs/ContourDialog/ContourDialogComponent.tsx:31](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Dialogs/ContourDialog/ContourDialogComponent.tsx#L31)

## Extends

- `unknown`

## Constructors

### Constructor

```ts
new ContourDialogComponent(props): ContourDialogComponent;
```

Defined in: [src/components/Dialogs/ContourDialog/ContourDialogComponent.tsx:51](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Dialogs/ContourDialog/ContourDialogComponent.tsx#L51)

#### Parameters

##### props

###### appStore

[`AppStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/AppStore.md)

#### Returns

`ContourDialogComponent`

#### Overrides

`React.Component.constructor`

## Properties

### levels

```ts
levels: number[] = [];
```

Defined in: [src/components/Dialogs/ContourDialog/ContourDialogComponent.tsx:33](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Dialogs/ContourDialog/ContourDialogComponent.tsx#L33)

***

### shouldShowCubeHistogramAlert

```ts
shouldShowCubeHistogramAlert: boolean = false;
```

Defined in: [src/components/Dialogs/ContourDialog/ContourDialogComponent.tsx:32](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Dialogs/ContourDialog/ContourDialogComponent.tsx#L32)

***

### smoothingFactor

```ts
smoothingFactor: number = 0;
```

Defined in: [src/components/Dialogs/ContourDialog/ContourDialogComponent.tsx:35](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Dialogs/ContourDialog/ContourDialogComponent.tsx#L35)

***

### smoothingMode

```ts
smoothingMode: SmoothingMode = CARTA.SmoothingMode.NoSmoothing;
```

Defined in: [src/components/Dialogs/ContourDialog/ContourDialogComponent.tsx:34](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Dialogs/ContourDialog/ContourDialogComponent.tsx#L34)

## Accessors

### currentContourConfig

#### Get Signature

```ts
get currentContourConfig(): 
  | {
  color: string;
  colormap: string;
  colormapEnabled: boolean;
  dashMode: string;
  levels: number[];
  smoothingFactor: number;
  smoothingMode: SmoothingMode;
  thickness: number;
  visible: boolean;
}
  | {
  color: RgbaColor;
  colormap: string;
  colormapEnabled: boolean;
  dashMode: ContourDashMode;
  levels: number[];
  smoothingFactor: number;
  smoothingMode: SmoothingMode;
  thickness: number;
  visible: boolean;
};
```

Defined in: [src/components/Dialogs/ContourDialog/ContourDialogComponent.tsx:192](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Dialogs/ContourDialog/ContourDialogComponent.tsx#L192)

##### Returns

\| \{
`color`: `string`;
`colormap`: `string`;
`colormapEnabled`: `boolean`;
`dashMode`: `string`;
`levels`: `number`\[];
`smoothingFactor`: `number`;
`smoothingMode`: `SmoothingMode`;
`thickness`: `number`;
`visible`: `boolean`;
}
\| \{
`color`: `RgbaColor`;
`colormap`: `string`;
`colormapEnabled`: `boolean`;
`dashMode`: [`ContourDashMode`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/ContourDashMode.md);
`levels`: `number`\[];
`smoothingFactor`: `number`;
`smoothingMode`: `SmoothingMode`;
`thickness`: `number`;
`visible`: `boolean`;
}

***

### hasContourConfigChanged

#### Get Signature

```ts
get hasContourConfigChanged(): boolean;
```

Defined in: [src/components/Dialogs/ContourDialog/ContourDialogComponent.tsx:220](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Dialogs/ContourDialog/ContourDialogComponent.tsx#L220)

##### Returns

`boolean`

***

### plotData

#### Get Signature

```ts
get plotData(): 
  | HistogramPlotData
  | null;
```

Defined in: [src/components/Dialogs/ContourDialog/ContourDialogComponent.tsx:240](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Dialogs/ContourDialog/ContourDialogComponent.tsx#L240)

##### Returns

\| [`HistogramPlotData`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/HistogramPlotData.md)
\| `null`

## Methods

### componentWillUnmount()

```ts
componentWillUnmount(): void;
```

Defined in: [src/components/Dialogs/ContourDialog/ContourDialogComponent.tsx:117](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Dialogs/ContourDialog/ContourDialogComponent.tsx#L117)

#### Returns

`void`

***

### render()

```ts
render(): any;
```

Defined in: [src/components/Dialogs/ContourDialog/ContourDialogComponent.tsx:369](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Dialogs/ContourDialog/ContourDialogComponent.tsx#L369)

#### Returns

`any`

***

### setDefaultContourParameters()

```ts
setDefaultContourParameters(): void;
```

Defined in: [src/components/Dialogs/ContourDialog/ContourDialogComponent.tsx:178](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/Dialogs/ContourDialog/ContourDialogComponent.tsx#L178)

#### Returns

`void`
