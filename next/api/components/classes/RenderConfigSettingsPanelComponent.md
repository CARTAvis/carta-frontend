> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: RenderConfigSettingsPanelComponent

Defined in: [src/components/RenderConfig/RenderConfigSettingsPanelComponent/RenderConfigSettingsPanelComponent.tsx:14](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/components/RenderConfig/RenderConfigSettingsPanelComponent/RenderConfigSettingsPanelComponent.tsx#L14)

## Extends

- `unknown`\<[`WidgetProps`](https://cartavis.org/carta-frontend/next/api/stores/classes/WidgetProps.md)>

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

Defined in: [src/components/RenderConfig/RenderConfigSettingsPanelComponent/RenderConfigSettingsPanelComponent.tsx:33](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/components/RenderConfig/RenderConfigSettingsPanelComponent/RenderConfigSettingsPanelComponent.tsx#L33)

##### Returns

[`RenderConfigWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RenderConfigWidgetStore.md)

***

### WidgetConfig

#### Get Signature

```ts
get static WidgetConfig(): DefaultWidgetConfig;
```

Defined in: [src/components/RenderConfig/RenderConfigSettingsPanelComponent/RenderConfigSettingsPanelComponent.tsx:17](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/components/RenderConfig/RenderConfigSettingsPanelComponent/RenderConfigSettingsPanelComponent.tsx#L17)

##### Returns

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/DefaultWidgetConfig.md)

## Methods

### handleLogScaleChanged()

```ts
handleLogScaleChanged(changeEvent): void;
```

Defined in: [src/components/RenderConfig/RenderConfigSettingsPanelComponent/RenderConfigSettingsPanelComponent.tsx:40](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/components/RenderConfig/RenderConfigSettingsPanelComponent/RenderConfigSettingsPanelComponent.tsx#L40)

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

Defined in: [src/components/RenderConfig/RenderConfigSettingsPanelComponent/RenderConfigSettingsPanelComponent.tsx:44](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/components/RenderConfig/RenderConfigSettingsPanelComponent/RenderConfigSettingsPanelComponent.tsx#L44)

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

Defined in: [src/components/RenderConfig/RenderConfigSettingsPanelComponent/RenderConfigSettingsPanelComponent.tsx:48](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/components/RenderConfig/RenderConfigSettingsPanelComponent/RenderConfigSettingsPanelComponent.tsx#L48)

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

Defined in: [src/components/RenderConfig/RenderConfigSettingsPanelComponent/RenderConfigSettingsPanelComponent.tsx:71](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/components/RenderConfig/RenderConfigSettingsPanelComponent/RenderConfigSettingsPanelComponent.tsx#L71)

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

Defined in: [src/components/RenderConfig/RenderConfigSettingsPanelComponent/RenderConfigSettingsPanelComponent.tsx:52](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/components/RenderConfig/RenderConfigSettingsPanelComponent/RenderConfigSettingsPanelComponent.tsx#L52)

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

Defined in: [src/components/RenderConfig/RenderConfigSettingsPanelComponent/RenderConfigSettingsPanelComponent.tsx:109](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/components/RenderConfig/RenderConfigSettingsPanelComponent/RenderConfigSettingsPanelComponent.tsx#L109)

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

Defined in: [src/components/RenderConfig/RenderConfigSettingsPanelComponent/RenderConfigSettingsPanelComponent.tsx:90](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/components/RenderConfig/RenderConfigSettingsPanelComponent/RenderConfigSettingsPanelComponent.tsx#L90)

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

Defined in: [src/components/RenderConfig/RenderConfigSettingsPanelComponent/RenderConfigSettingsPanelComponent.tsx:128](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/components/RenderConfig/RenderConfigSettingsPanelComponent/RenderConfigSettingsPanelComponent.tsx#L128)

#### Returns

`any`
