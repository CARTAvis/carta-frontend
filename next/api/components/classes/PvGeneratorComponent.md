> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: PvGeneratorComponent

Defined in: [src/components/PvGenerator/PvGeneratorComponent.tsx:18](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/components/PvGenerator/PvGeneratorComponent.tsx#L18)

## Extends

- `unknown`\<[`WidgetProps`](https://cartavis.org/carta-frontend/next/api/stores/classes/WidgetProps.md)>

## Constructors

### Constructor

```ts
new PvGeneratorComponent(props): PvGeneratorComponent;
```

Defined in: [src/components/PvGenerator/PvGeneratorComponent.tsx:69](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/components/PvGenerator/PvGeneratorComponent.tsx#L69)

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

Defined in: [src/components/PvGenerator/PvGeneratorComponent.tsx:19](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/components/PvGenerator/PvGeneratorComponent.tsx#L19)

***

### isValidSpectralRange

```ts
isValidSpectralRange: boolean = true;
```

Defined in: [src/components/PvGenerator/PvGeneratorComponent.tsx:20](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/components/PvGenerator/PvGeneratorComponent.tsx#L20)

## Accessors

### estimatedCubeSize

#### Get Signature

```ts
get estimatedCubeSize(): number | undefined;
```

Defined in: [src/components/PvGenerator/PvGeneratorComponent.tsx:61](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/components/PvGenerator/PvGeneratorComponent.tsx#L61)

##### Returns

`number` | `undefined`

***

### isCubeSizeBelowLimit

#### Get Signature

```ts
get isCubeSizeBelowLimit(): boolean;
```

Defined in: [src/components/PvGenerator/PvGeneratorComponent.tsx:65](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/components/PvGenerator/PvGeneratorComponent.tsx#L65)

##### Returns

`boolean`

***

### isLineInOnePixel

#### Get Signature

```ts
get isLineInOnePixel(): boolean;
```

Defined in: [src/components/PvGenerator/PvGeneratorComponent.tsx:57](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/components/PvGenerator/PvGeneratorComponent.tsx#L57)

##### Returns

`boolean`

***

### isLineIntersectedWithImage

#### Get Signature

```ts
get isLineIntersectedWithImage(): boolean;
```

Defined in: [src/components/PvGenerator/PvGeneratorComponent.tsx:52](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/components/PvGenerator/PvGeneratorComponent.tsx#L52)

##### Returns

`boolean`

***

### widgetStore

#### Get Signature

```ts
get widgetStore(): PvGeneratorWidgetStore;
```

Defined in: [src/components/PvGenerator/PvGeneratorComponent.tsx:38](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/components/PvGenerator/PvGeneratorComponent.tsx#L38)

##### Returns

[`PvGeneratorWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/PvGeneratorWidgetStore.md)

***

### WidgetConfig

#### Get Signature

```ts
get static WidgetConfig(): DefaultWidgetConfig;
```

Defined in: [src/components/PvGenerator/PvGeneratorComponent.tsx:24](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/components/PvGenerator/PvGeneratorComponent.tsx#L24)

##### Returns

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/DefaultWidgetConfig.md)

## Methods

### render()

```ts
render(): any;
```

Defined in: [src/components/PvGenerator/PvGeneratorComponent.tsx:203](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/components/PvGenerator/PvGeneratorComponent.tsx#L203)

#### Returns

`any`

***

### setisValidSpectralRange()

```ts
setisValidSpectralRange(isValid): void;
```

Defined in: [src/components/PvGenerator/PvGeneratorComponent.tsx:92](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/components/PvGenerator/PvGeneratorComponent.tsx#L92)

#### Parameters

##### isValid

`boolean`

#### Returns

`void`
