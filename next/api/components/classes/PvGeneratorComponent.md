> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: PvGeneratorComponent

Defined in: [src/components/PvGenerator/PvGeneratorComponent.tsx:18](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/components/PvGenerator/PvGeneratorComponent.tsx#L18)

## Extends

- `unknown`\<[`WidgetProps`](https://cartavis.org/carta-frontend/next/api/stores/classes/WidgetProps.md)>

## Constructors

### Constructor

```ts
new PvGeneratorComponent(props): PvGeneratorComponent;
```

Defined in: [src/components/PvGenerator/PvGeneratorComponent.tsx:79](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/components/PvGenerator/PvGeneratorComponent.tsx#L79)

#### Parameters

##### props

[`WidgetProps`](https://cartavis.org/carta-frontend/next/api/stores/classes/WidgetProps.md)

#### Returns

`PvGeneratorComponent`

#### Overrides

`React.Component<WidgetProps>.constructor`

## Properties

### axesOrder

```ts
axesOrder: object = {};
```

Defined in: [src/components/PvGenerator/PvGeneratorComponent.tsx:19](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/components/PvGenerator/PvGeneratorComponent.tsx#L19)

## Accessors

### estimatedCubeSize

#### Get Signature

```ts
get estimatedCubeSize(): number | undefined;
```

Defined in: [src/components/PvGenerator/PvGeneratorComponent.tsx:71](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/components/PvGenerator/PvGeneratorComponent.tsx#L71)

##### Returns

`number` | `undefined`

***

### isCubeSizeBelowLimit

#### Get Signature

```ts
get isCubeSizeBelowLimit(): boolean;
```

Defined in: [src/components/PvGenerator/PvGeneratorComponent.tsx:75](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/components/PvGenerator/PvGeneratorComponent.tsx#L75)

##### Returns

`boolean`

***

### isLineInOnePixel

#### Get Signature

```ts
get isLineInOnePixel(): boolean;
```

Defined in: [src/components/PvGenerator/PvGeneratorComponent.tsx:56](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/components/PvGenerator/PvGeneratorComponent.tsx#L56)

##### Returns

`boolean`

***

### isLineIntersectedWithImage

#### Get Signature

```ts
get isLineIntersectedWithImage(): boolean;
```

Defined in: [src/components/PvGenerator/PvGeneratorComponent.tsx:51](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/components/PvGenerator/PvGeneratorComponent.tsx#L51)

##### Returns

`boolean`

***

### isValidSpectralRange

#### Get Signature

```ts
get isValidSpectralRange(): boolean;
```

Defined in: [src/components/PvGenerator/PvGeneratorComponent.tsx:61](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/components/PvGenerator/PvGeneratorComponent.tsx#L61)

Whether the range of the widget covers at least two channels of the image.

##### Returns

`boolean`

***

### widgetStore

#### Get Signature

```ts
get widgetStore(): PvGeneratorWidgetStore;
```

Defined in: [src/components/PvGenerator/PvGeneratorComponent.tsx:37](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/components/PvGenerator/PvGeneratorComponent.tsx#L37)

##### Returns

[`PvGeneratorWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/PvGeneratorWidgetStore.md)

***

### WidgetConfig

#### Get Signature

```ts
get static WidgetConfig(): DefaultWidgetConfig;
```

Defined in: [src/components/PvGenerator/PvGeneratorComponent.tsx:23](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/components/PvGenerator/PvGeneratorComponent.tsx#L23)

##### Returns

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/DefaultWidgetConfig.md)

## Methods

### render()

```ts
render(): any;
```

Defined in: [src/components/PvGenerator/PvGeneratorComponent.tsx:177](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/components/PvGenerator/PvGeneratorComponent.tsx#L177)

#### Returns

`any`
