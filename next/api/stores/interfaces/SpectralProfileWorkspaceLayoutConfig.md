> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: SpectralProfileWorkspaceLayoutConfig

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:120](https://github.com/CARTAvis/carta-frontend/blob/e17f6c77431d105491e290dbb4965b92888cac56/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L120)

What a spectral profiler widget saves in the layout copy of a workspace.

## Extends

- `Omit`\<[`SpectralProfileWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/SpectralProfileWidgetConfig.md),
  \| `LinePlotDataRangeField`
  \| `"xAxisRestFrameEnabled"`
  \| `"restFrameRedshift"`
  \| `"yAxisRestFrameEnabled"`>

## Properties

### linePlotPointSize

```ts
linePlotPointSize: number;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:104](https://github.com/CARTAvis/carta-frontend/blob/e17f6c77431d105491e290dbb4965b92888cac56/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L104)

#### Inherited from

[`SpectralProfileWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/SpectralProfileWidgetConfig.md).[`linePlotPointSize`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/SpectralProfileWidgetConfig.md#lineplotpointsize)

***

### lineWidth

```ts
lineWidth: number;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:103](https://github.com/CARTAvis/carta-frontend/blob/e17f6c77431d105491e290dbb4965b92888cac56/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L103)

#### Inherited from

[`SpectralProfileWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/SpectralProfileWidgetConfig.md).[`lineWidth`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/SpectralProfileWidgetConfig.md#linewidth)

***

### markerTextVisible

```ts
markerTextVisible: boolean;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:123](https://github.com/CARTAvis/carta-frontend/blob/e17f6c77431d105491e290dbb4965b92888cac56/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L123)

***

### meanRmsVisible

```ts
meanRmsVisible: boolean;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:105](https://github.com/CARTAvis/carta-frontend/blob/e17f6c77431d105491e290dbb4965b92888cac56/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L105)

#### Inherited from

[`SpectralProfileWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/SpectralProfileWidgetConfig.md).[`meanRmsVisible`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/SpectralProfileWidgetConfig.md#meanrmsvisible)

***

### plotType

```ts
plotType: PlotType;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:106](https://github.com/CARTAvis/carta-frontend/blob/e17f6c77431d105491e290dbb4965b92888cac56/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L106)

#### Inherited from

[`SpectralProfileWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/SpectralProfileWidgetConfig.md).[`plotType`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/SpectralProfileWidgetConfig.md#plottype)

***

### primaryLineColor

```ts
primaryLineColor: string;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:102](https://github.com/CARTAvis/carta-frontend/blob/e17f6c77431d105491e290dbb4965b92888cac56/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L102)

#### Inherited from

[`SpectralProfileWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/SpectralProfileWidgetConfig.md).[`primaryLineColor`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/SpectralProfileWidgetConfig.md#primarylinecolor)

***

### restFrameShiftMode

```ts
restFrameShiftMode: RestFrameShiftMode;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:114](https://github.com/CARTAvis/carta-frontend/blob/e17f6c77431d105491e290dbb4965b92888cac56/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L114)

#### Inherited from

[`SpectralProfileWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/SpectralProfileWidgetConfig.md).[`restFrameShiftMode`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/SpectralProfileWidgetConfig.md#restframeshiftmode)

***

### restFrameVelocityConvention

```ts
restFrameVelocityConvention: VelocityConvention;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:115](https://github.com/CARTAvis/carta-frontend/blob/e17f6c77431d105491e290dbb4965b92888cac56/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L115)

#### Inherited from

[`SpectralProfileWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/SpectralProfileWidgetConfig.md).[`restFrameVelocityConvention`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/SpectralProfileWidgetConfig.md#restframevelocityconvention)

***

### secondaryAxisCursorInfoVisible

```ts
secondaryAxisCursorInfoVisible: boolean;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:124](https://github.com/CARTAvis/carta-frontend/blob/e17f6c77431d105491e290dbb4965b92888cac56/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L124)

***

### settingsTabId

```ts
settingsTabId: SpectralProfilerSettingsTabs;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:125](https://github.com/CARTAvis/carta-frontend/blob/e17f6c77431d105491e290dbb4965b92888cac56/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L125)

***

### smoothing

```ts
smoothing: ProfileSmoothingConfig;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:126](https://github.com/CARTAvis/carta-frontend/blob/e17f6c77431d105491e290dbb4965b92888cac56/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L126)

***

### widgetId

```ts
widgetId: string;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:122](https://github.com/CARTAvis/carta-frontend/blob/e17f6c77431d105491e290dbb4965b92888cac56/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L122)

The own ID of the widget. It stays the same in every session that restores the workspace.
