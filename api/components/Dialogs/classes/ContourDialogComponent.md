> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: ContourDialogComponent

Defined in: components/Dialogs/ContourDialog/ContourDialogComponent.tsx:31

## Extends

- `unknown`

## Constructors

### Constructor

```ts
new ContourDialogComponent(props): ContourDialogComponent;
```

Defined in: components/Dialogs/ContourDialog/ContourDialogComponent.tsx:48

#### Parameters

##### props

###### appStore

[`AppStore`](https://cartavis.org/carta-frontend/api/stores/classes/AppStore.md)

#### Returns

`ContourDialogComponent`

#### Overrides

`React.Component.constructor`

## Properties

### currentTab

```ts
currentTab: ContourDialogTabs = ContourDialogTabs.Levels;
```

Defined in: components/Dialogs/ContourDialog/ContourDialogComponent.tsx:33

***

### levels

```ts
levels: number[] = [];
```

Defined in: components/Dialogs/ContourDialog/ContourDialogComponent.tsx:34

***

### shouldShowCubeHistogramAlert

```ts
shouldShowCubeHistogramAlert: boolean = false;
```

Defined in: components/Dialogs/ContourDialog/ContourDialogComponent.tsx:32

***

### smoothingFactor

```ts
smoothingFactor: number = 0;
```

Defined in: components/Dialogs/ContourDialog/ContourDialogComponent.tsx:36

***

### smoothingMode

```ts
smoothingMode: SmoothingMode = CARTA.SmoothingMode.NoSmoothing;
```

Defined in: components/Dialogs/ContourDialog/ContourDialogComponent.tsx:35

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
  color: RGBColor;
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

Defined in: components/Dialogs/ContourDialog/ContourDialogComponent.tsx:105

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
`color`: `RGBColor`;
`colormap`: `string`;
`colormapEnabled`: `boolean`;
`dashMode`: [`ContourDashMode`](https://cartavis.org/carta-frontend/api/enums/enumerations/ContourDashMode.md);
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

Defined in: components/Dialogs/ContourDialog/ContourDialogComponent.tsx:133

##### Returns

`boolean`

***

### plotData

#### Get Signature

```ts
get plotData(): 
  | {
  values: Point2D[];
  xMax: number;
  xMin: number;
  yMax: number;
  yMin: number;
}
  | null;
```

Defined in: components/Dialogs/ContourDialog/ContourDialogComponent.tsx:153

##### Returns

\| \{
`values`: [`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)\[];
`xMax`: `number`;
`xMin`: `number`;
`yMax`: `number`;
`yMin`: `number`;
}
\| `null`

## Methods

### componentDidUpdate()

```ts
componentDidUpdate(): void;
```

Defined in: components/Dialogs/ContourDialog/ContourDialogComponent.tsx:96

#### Returns

`void`

***

### componentWillUnmount()

```ts
componentWillUnmount(): void;
```

Defined in: components/Dialogs/ContourDialog/ContourDialogComponent.tsx:77

#### Returns

`void`

***

### render()

```ts
render(): any;
```

Defined in: components/Dialogs/ContourDialog/ContourDialogComponent.tsx:314

#### Returns

`any`

***

### setDefaultContourParameters()

```ts
setDefaultContourParameters(): void;
```

Defined in: components/Dialogs/ContourDialog/ContourDialogComponent.tsx:82

#### Returns

`void`
