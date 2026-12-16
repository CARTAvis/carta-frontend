> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: PvGeneratorComponent

Defined in: components/PvGenerator/PvGeneratorComponent.tsx:18

## Extends

- `unknown`\<[`WidgetProps`](https://cartavis.org/carta-frontend/api/stores/classes/WidgetProps.md)>

## Constructors

### Constructor

```ts
new PvGeneratorComponent(props): PvGeneratorComponent;
```

Defined in: components/PvGenerator/PvGeneratorComponent.tsx:142

#### Parameters

##### props

[`WidgetProps`](https://cartavis.org/carta-frontend/api/stores/classes/WidgetProps.md)

#### Returns

`PvGeneratorComponent`

#### Overrides

`React.Component<WidgetProps>.constructor`

## Properties

### axesOrder

```ts
axesOrder: object = {};
```

Defined in: components/PvGenerator/PvGeneratorComponent.tsx:19

***

### isValidSpectralRange

```ts
isValidSpectralRange: boolean = true;
```

Defined in: components/PvGenerator/PvGeneratorComponent.tsx:20

## Accessors

### estimatedCubeSize

#### Get Signature

```ts
get estimatedCubeSize(): number | undefined;
```

Defined in: components/PvGenerator/PvGeneratorComponent.tsx:91

##### Returns

`number` | `undefined`

***

### isCubeSizeBelowLimit

#### Get Signature

```ts
get isCubeSizeBelowLimit(): boolean;
```

Defined in: components/PvGenerator/PvGeneratorComponent.tsx:138

##### Returns

`boolean`

***

### isLineInOnePixel

#### Get Signature

```ts
get isLineInOnePixel(): boolean;
```

Defined in: components/PvGenerator/PvGeneratorComponent.tsx:80

##### Returns

`boolean`

***

### isLineIntersectedWithImage

#### Get Signature

```ts
get isLineIntersectedWithImage(): boolean;
```

Defined in: components/PvGenerator/PvGeneratorComponent.tsx:49

##### Returns

`boolean`

***

### widgetStore

#### Get Signature

```ts
get widgetStore(): PvGeneratorWidgetStore;
```

Defined in: components/PvGenerator/PvGeneratorComponent.tsx:37

##### Returns

[`PvGeneratorWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/PvGeneratorWidgetStore.md)

***

### WidgetConfig

#### Get Signature

```ts
get static WidgetConfig(): DefaultWidgetConfig;
```

Defined in: components/PvGenerator/PvGeneratorComponent.tsx:23

##### Returns

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/api/models/interfaces/DefaultWidgetConfig.md)

## Methods

### render()

```ts
render(): any;
```

Defined in: components/PvGenerator/PvGeneratorComponent.tsx:276

#### Returns

`any`

***

### setisValidSpectralRange()

```ts
setisValidSpectralRange(isValid): void;
```

Defined in: components/PvGenerator/PvGeneratorComponent.tsx:165

#### Parameters

##### isValid

`boolean`

#### Returns

`void`
