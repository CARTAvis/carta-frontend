> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: ImageViewSettingsPanelComponent

Defined in: [src/components/ImageView/ImageViewSettingsPanel/ImageViewSettingsPanelComponent.tsx:16](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/ImageView/ImageViewSettingsPanel/ImageViewSettingsPanelComponent.tsx#L16)

## Extends

- `unknown`\<[`WidgetProps`](https://cartavis.org/carta-frontend/next/api/stores/classes/WidgetProps.md)>

## Constructors

### Constructor

```ts
new ImageViewSettingsPanelComponent(props): ImageViewSettingsPanelComponent;
```

Defined in: [src/components/ImageView/ImageViewSettingsPanel/ImageViewSettingsPanelComponent.tsx:45](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/ImageView/ImageViewSettingsPanel/ImageViewSettingsPanelComponent.tsx#L45)

#### Parameters

##### props

`any`

#### Returns

`ImageViewSettingsPanelComponent`

#### Overrides

`React.Component<WidgetProps>.constructor`

## Accessors

### panAndZoomCoord

#### Get Signature

```ts
get panAndZoomCoord(): CoordinateMode;
```

Defined in: [src/components/ImageView/ImageViewSettingsPanel/ImageViewSettingsPanelComponent.tsx:22](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/ImageView/ImageViewSettingsPanel/ImageViewSettingsPanelComponent.tsx#L22)

##### Returns

[`CoordinateMode`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/CoordinateMode.md)

***

### selectedTab

#### Get Signature

```ts
get selectedTab(): TabId;
```

Defined in: [src/components/ImageView/ImageViewSettingsPanel/ImageViewSettingsPanelComponent.tsx:18](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/ImageView/ImageViewSettingsPanel/ImageViewSettingsPanelComponent.tsx#L18)

The tab and the coordinates of the Pan and Zoom tab are kept in the image view config store, so that a workspace keeps them.

##### Returns

`TabId`

***

### WidgetConfig

#### Get Signature

```ts
get static WidgetConfig(): DefaultWidgetConfig;
```

Defined in: [src/components/ImageView/ImageViewSettingsPanel/ImageViewSettingsPanelComponent.tsx:78](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/ImageView/ImageViewSettingsPanel/ImageViewSettingsPanelComponent.tsx#L78)

##### Returns

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/DefaultWidgetConfig.md)

## Methods

### componentWillUnmount()

```ts
componentWillUnmount(): void;
```

Defined in: [src/components/ImageView/ImageViewSettingsPanel/ImageViewSettingsPanelComponent.tsx:65](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/ImageView/ImageViewSettingsPanel/ImageViewSettingsPanelComponent.tsx#L65)

#### Returns

`void`

***

### render()

```ts
render(): any;
```

Defined in: [src/components/ImageView/ImageViewSettingsPanel/ImageViewSettingsPanelComponent.tsx:94](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/components/ImageView/ImageViewSettingsPanel/ImageViewSettingsPanelComponent.tsx#L94)

#### Returns

`any`
