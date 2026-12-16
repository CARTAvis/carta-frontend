> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: PvGeneratorComponent

Defined in: components/PvGenerator/PvGeneratorComponent.tsx:17

## Extends

- `unknown`\<[`WidgetProps`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/WidgetProps.md)>

## Constructors

### Constructor

```ts
new PvGeneratorComponent(props): PvGeneratorComponent;
```

Defined in: components/PvGenerator/PvGeneratorComponent.tsx:131

#### Parameters

##### props

[`WidgetProps`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/WidgetProps.md)

#### Returns

`PvGeneratorComponent`

#### Overrides

`React.Component<WidgetProps>.constructor`

## Properties

### axesOrder

```ts
axesOrder: object = {};
```

Defined in: components/PvGenerator/PvGeneratorComponent.tsx:18

***

### isValidSpectralRange

```ts
isValidSpectralRange: boolean = true;
```

Defined in: components/PvGenerator/PvGeneratorComponent.tsx:19

## Accessors

### estimatedCubeSize

#### Get Signature

```ts
get estimatedCubeSize(): number;
```

Defined in: components/PvGenerator/PvGeneratorComponent.tsx:89

##### Returns

`number`

***

### isCubeSizeBelowLimit

#### Get Signature

```ts
get isCubeSizeBelowLimit(): boolean;
```

Defined in: components/PvGenerator/PvGeneratorComponent.tsx:127

##### Returns

`boolean`

***

### isLineInOnePixel

#### Get Signature

```ts
get isLineInOnePixel(): boolean;
```

Defined in: components/PvGenerator/PvGeneratorComponent.tsx:78

##### Returns

`boolean`

***

### isLineIntersectedWithImage

#### Get Signature

```ts
get isLineIntersectedWithImage(): boolean;
```

Defined in: components/PvGenerator/PvGeneratorComponent.tsx:47

##### Returns

`boolean`

***

### widgetStore

#### Get Signature

```ts
get widgetStore(): PvGeneratorWidgetStore;
```

Defined in: components/PvGenerator/PvGeneratorComponent.tsx:35

##### Returns

[`PvGeneratorWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/PvGeneratorWidgetStore.md)

***

### WIDGET_CONFIG

#### Get Signature

```ts
get static WIDGET_CONFIG(): DefaultWidgetConfig;
```

Defined in: components/PvGenerator/PvGeneratorComponent.tsx:21

##### Returns

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/5.1.0/api/stores/interfaces/DefaultWidgetConfig.md)

## Methods

### render()

```ts
render(): any;
```

Defined in: components/PvGenerator/PvGeneratorComponent.tsx:234

#### Returns

`any`

***

### setisValidSpectralRange()

```ts
setisValidSpectralRange(bool): void;
```

Defined in: components/PvGenerator/PvGeneratorComponent.tsx:149

#### Parameters

##### bool

`boolean`

#### Returns

`void`
