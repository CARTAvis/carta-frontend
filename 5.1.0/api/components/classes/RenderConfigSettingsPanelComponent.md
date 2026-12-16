> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: RenderConfigSettingsPanelComponent

Defined in: components/RenderConfig/RenderConfigSettingsPanelComponent/RenderConfigSettingsPanelComponent.tsx:16

## Extends

- `unknown`\<[`WidgetProps`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/WidgetProps.md)>

## Constructors

### Constructor

```ts
new RenderConfigSettingsPanelComponent(): RenderConfigSettingsPanelComponent;
```

#### Returns

`RenderConfigSettingsPanelComponent`

#### Inherited from

`React.Component<WidgetProps>.constructor`

## Accessors

### widgetStore

#### Get Signature

```ts
get widgetStore(): RenderConfigWidgetStore;
```

Defined in: components/RenderConfig/RenderConfigSettingsPanelComponent/RenderConfigSettingsPanelComponent.tsx:33

##### Returns

[`RenderConfigWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RenderConfigWidgetStore.md)

***

### WIDGET_CONFIG

#### Get Signature

```ts
get static WIDGET_CONFIG(): DefaultWidgetConfig;
```

Defined in: components/RenderConfig/RenderConfigSettingsPanelComponent/RenderConfigSettingsPanelComponent.tsx:17

##### Returns

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/5.1.0/api/stores/interfaces/DefaultWidgetConfig.md)

## Methods

### handleLogScaleChanged()

```ts
handleLogScaleChanged(changeEvent): void;
```

Defined in: components/RenderConfig/RenderConfigSettingsPanelComponent/RenderConfigSettingsPanelComponent.tsx:45

#### Parameters

##### changeEvent

`ChangeEvent`\<`HTMLInputElement`>

#### Returns

`void`

***

### handleMarkerTextChanged()

```ts
handleMarkerTextChanged(changeEvent): void;
```

Defined in: components/RenderConfig/RenderConfigSettingsPanelComponent/RenderConfigSettingsPanelComponent.tsx:49

#### Parameters

##### changeEvent

`ChangeEvent`\<`HTMLInputElement`>

#### Returns

`void`

***

### handleMeanRmsChanged()

```ts
handleMeanRmsChanged(changeEvent): void;
```

Defined in: components/RenderConfig/RenderConfigSettingsPanelComponent/RenderConfigSettingsPanelComponent.tsx:53

#### Parameters

##### changeEvent

`ChangeEvent`\<`HTMLInputElement`>

#### Returns

`void`

***

### handleXMaxChange()

```ts
handleXMaxChange(ev): void;
```

Defined in: components/RenderConfig/RenderConfigSettingsPanelComponent/RenderConfigSettingsPanelComponent.tsx:73

#### Parameters

##### ev

`KeyboardEvent`\<`HTMLInputElement`>

#### Returns

`void`

***

### handleXMinChange()

```ts
handleXMinChange(ev): void;
```

Defined in: components/RenderConfig/RenderConfigSettingsPanelComponent/RenderConfigSettingsPanelComponent.tsx:57

#### Parameters

##### ev

`KeyboardEvent`\<`HTMLInputElement`>

#### Returns

`void`

***

### handleYMaxChange()

```ts
handleYMaxChange(ev): void;
```

Defined in: components/RenderConfig/RenderConfigSettingsPanelComponent/RenderConfigSettingsPanelComponent.tsx:105

#### Parameters

##### ev

`KeyboardEvent`\<`HTMLInputElement`>

#### Returns

`void`

***

### handleYMinChange()

```ts
handleYMinChange(ev): void;
```

Defined in: components/RenderConfig/RenderConfigSettingsPanelComponent/RenderConfigSettingsPanelComponent.tsx:89

#### Parameters

##### ev

`KeyboardEvent`\<`HTMLInputElement`>

#### Returns

`void`

***

### render()

```ts
render(): any;
```

Defined in: components/RenderConfig/RenderConfigSettingsPanelComponent/RenderConfigSettingsPanelComponent.tsx:121

#### Returns

`any`
