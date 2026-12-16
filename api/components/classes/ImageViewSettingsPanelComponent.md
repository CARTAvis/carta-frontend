> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: ImageViewSettingsPanelComponent

Defined in: components/ImageView/ImageViewSettingsPanel/ImageViewSettingsPanelComponent.tsx:16

## Extends

- `unknown`\<[`WidgetProps`](https://cartavis.org/carta-frontend/api/stores/classes/WidgetProps.md)>

## Constructors

### Constructor

```ts
new ImageViewSettingsPanelComponent(props): ImageViewSettingsPanelComponent;
```

Defined in: components/ImageView/ImageViewSettingsPanel/ImageViewSettingsPanelComponent.tsx:29

#### Parameters

##### props

`any`

#### Returns

`ImageViewSettingsPanelComponent`

#### Overrides

`React.Component<WidgetProps>.constructor`

## Properties

### panAndZoomCoord

```ts
panAndZoomCoord: CoordinateMode = CoordinateMode.World;
```

Defined in: components/ImageView/ImageViewSettingsPanel/ImageViewSettingsPanelComponent.tsx:18

***

### selectedTab

```ts
selectedTab: TabId = ImageViewSettingsPanelTabs.PAN_AND_ZOOM;
```

Defined in: components/ImageView/ImageViewSettingsPanel/ImageViewSettingsPanelComponent.tsx:17

## Accessors

### WidgetConfig

#### Get Signature

```ts
get static WidgetConfig(): DefaultWidgetConfig;
```

Defined in: components/ImageView/ImageViewSettingsPanel/ImageViewSettingsPanelComponent.tsx:47

##### Returns

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/api/models/interfaces/DefaultWidgetConfig.md)

## Methods

### componentWillUnmount()

```ts
componentWillUnmount(): void;
```

Defined in: components/ImageView/ImageViewSettingsPanel/ImageViewSettingsPanelComponent.tsx:42

#### Returns

`void`

***

### render()

```ts
render(): any;
```

Defined in: components/ImageView/ImageViewSettingsPanel/ImageViewSettingsPanelComponent.tsx:63

#### Returns

`any`
