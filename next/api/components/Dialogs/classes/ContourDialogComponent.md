> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: ContourDialogComponent

Defined in: [src/components/Dialogs/ContourDialog/ContourDialogComponent.tsx:28](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/components/Dialogs/ContourDialog/ContourDialogComponent.tsx#L28)

## Extends

- `unknown`

## Constructors

### Constructor

```ts
new ContourDialogComponent(props): ContourDialogComponent;
```

Defined in: [src/components/Dialogs/ContourDialog/ContourDialogComponent.tsx:48](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/components/Dialogs/ContourDialog/ContourDialogComponent.tsx#L48)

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

Defined in: [src/components/Dialogs/ContourDialog/ContourDialogComponent.tsx:30](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/components/Dialogs/ContourDialog/ContourDialogComponent.tsx#L30)

***

### shouldShowCubeHistogramAlert

```ts
shouldShowCubeHistogramAlert: boolean = false;
```

Defined in: [src/components/Dialogs/ContourDialog/ContourDialogComponent.tsx:29](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/components/Dialogs/ContourDialog/ContourDialogComponent.tsx#L29)

***

### smoothingFactor

```ts
smoothingFactor: number = 0;
```

Defined in: [src/components/Dialogs/ContourDialog/ContourDialogComponent.tsx:32](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/components/Dialogs/ContourDialog/ContourDialogComponent.tsx#L32)

***

### smoothingMode

```ts
smoothingMode: SmoothingMode = CARTA.SmoothingMode.NoSmoothing;
```

Defined in: [src/components/Dialogs/ContourDialog/ContourDialogComponent.tsx:31](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/components/Dialogs/ContourDialog/ContourDialogComponent.tsx#L31)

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

Defined in: [src/components/Dialogs/ContourDialog/ContourDialogComponent.tsx:189](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/components/Dialogs/ContourDialog/ContourDialogComponent.tsx#L189)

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

Defined in: [src/components/Dialogs/ContourDialog/ContourDialogComponent.tsx:217](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/components/Dialogs/ContourDialog/ContourDialogComponent.tsx#L217)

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

Defined in: [src/components/Dialogs/ContourDialog/ContourDialogComponent.tsx:237](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/components/Dialogs/ContourDialog/ContourDialogComponent.tsx#L237)

##### Returns

\| [`HistogramPlotData`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/HistogramPlotData.md)
\| `null`

## Methods

### componentWillUnmount()

```ts
componentWillUnmount(): void;
```

Defined in: [src/components/Dialogs/ContourDialog/ContourDialogComponent.tsx:114](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/components/Dialogs/ContourDialog/ContourDialogComponent.tsx#L114)

#### Returns

`void`

***

### render()

```ts
render(): any;
```

Defined in: [src/components/Dialogs/ContourDialog/ContourDialogComponent.tsx:365](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/components/Dialogs/ContourDialog/ContourDialogComponent.tsx#L365)

#### Returns

`any`

***

### setDefaultContourParameters()

```ts
setDefaultContourParameters(): void;
```

Defined in: [src/components/Dialogs/ContourDialog/ContourDialogComponent.tsx:175](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/components/Dialogs/ContourDialog/ContourDialogComponent.tsx#L175)

#### Returns

`void`
