> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: SpatialProfileWorkspaceLayoutConfig

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:45](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L45)

What a spatial profiler widget saves in the layout copy of a workspace.

## Extends

- `Omit`\<[`SpatialProfileWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/SpatialProfileWidgetConfig.md), `LinePlotDataRangeField`>

## Properties

### coordinate

```ts
coordinate: string;
```

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:30](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L30)

#### Inherited from

[`SpatialProfileWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/SpatialProfileWidgetConfig.md).[`coordinate`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/SpatialProfileWidgetConfig.md#coordinate)

***

### linePlotPointSize

```ts
linePlotPointSize: number;
```

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:33](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L33)

#### Inherited from

[`SpatialProfileWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/SpatialProfileWidgetConfig.md).[`linePlotPointSize`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/SpatialProfileWidgetConfig.md#lineplotpointsize)

***

### lineWidth

```ts
lineWidth: number;
```

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:32](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L32)

#### Inherited from

[`SpatialProfileWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/SpatialProfileWidgetConfig.md).[`lineWidth`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/SpatialProfileWidgetConfig.md#linewidth)

***

### markerTextVisible

```ts
markerTextVisible: boolean;
```

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:48](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L48)

***

### meanRmsVisible

```ts
meanRmsVisible: boolean;
```

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:35](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L35)

#### Inherited from

[`SpatialProfileWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/SpatialProfileWidgetConfig.md).[`meanRmsVisible`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/SpatialProfileWidgetConfig.md#meanrmsvisible)

***

### plotType

```ts
plotType: PlotType;
```

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:36](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L36)

#### Inherited from

[`SpatialProfileWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/SpatialProfileWidgetConfig.md).[`plotType`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/SpatialProfileWidgetConfig.md#plottype)

***

### primaryLineColor

```ts
primaryLineColor: string;
```

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:31](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L31)

#### Inherited from

[`SpatialProfileWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/SpatialProfileWidgetConfig.md).[`primaryLineColor`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/SpatialProfileWidgetConfig.md#primarylinecolor)

***

### settingsTabId

```ts
settingsTabId: SpatialProfilerSettingsTabs;
```

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:49](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L49)

***

### smoothing

```ts
smoothing: ProfileSmoothingConfig;
```

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:50](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L50)

***

### wcsAxisVisible

```ts
wcsAxisVisible: boolean;
```

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:34](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L34)

#### Inherited from

[`SpatialProfileWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/SpatialProfileWidgetConfig.md).[`wcsAxisVisible`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/SpatialProfileWidgetConfig.md#wcsaxisvisible)

***

### widgetId

```ts
widgetId: string;
```

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:47](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L47)

The own ID of the widget. It stays the same in every session that restores the workspace.
