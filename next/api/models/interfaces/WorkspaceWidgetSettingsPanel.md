> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WorkspaceWidgetSettingsPanel

Defined in: [src/models/Workspace.ts:1175](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L1175)

An open settings panel of a widget, and where it was.

## Properties

### height?

```ts
height?: number;
```

Defined in: [src/models/Workspace.ts:1185](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L1185)

***

### title

```ts
title: string;
```

Defined in: [src/models/Workspace.ts:1181](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L1181)

The title of that widget. The panel is titled after it.

***

### widgetId

```ts
widgetId: string;
```

Defined in: [src/models/Workspace.ts:1177](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L1177)

The stable ID of the widget that the panel sets, such as "spectral-profiler-0".

***

### widgetsBelow?

```ts
widgetsBelow?: number;
```

Defined in: [src/models/Workspace.ts:1190](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L1190)

How many floating widgets were below the panel. The panels and the floating widgets share one
stacking order. A restore puts the panel back between them.

***

### widgetType

```ts
widgetType: string;
```

Defined in: [src/models/Workspace.ts:1179](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L1179)

The type of that widget, such as "spectral-profiler".

***

### width?

```ts
width?: number;
```

Defined in: [src/models/Workspace.ts:1184](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L1184)

***

### x?

```ts
x?: number;
```

Defined in: [src/models/Workspace.ts:1182](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L1182)

***

### y?

```ts
y?: number;
```

Defined in: [src/models/Workspace.ts:1183](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L1183)
