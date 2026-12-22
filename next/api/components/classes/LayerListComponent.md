> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: LayerListComponent

Defined in: [src/components/LayerList/LayerListComponent.tsx:18](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/components/LayerList/LayerListComponent.tsx#L18)

## Extends

- `unknown`\<[`WidgetProps`](https://cartavis.org/carta-frontend/next/api/stores/classes/WidgetProps.md)>

## Constructors

### Constructor

```ts
new LayerListComponent(props): LayerListComponent;
```

Defined in: [src/components/LayerList/LayerListComponent.tsx:40](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/components/LayerList/LayerListComponent.tsx#L40)

#### Parameters

##### props

`any`

#### Returns

`LayerListComponent`

#### Overrides

`React.Component<WidgetProps>.constructor`

## Properties

### height

```ts
height: number = 180;
```

Defined in: [src/components/LayerList/LayerListComponent.tsx:34](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/components/LayerList/LayerListComponent.tsx#L34)

***

### width

```ts
width: number = 650;
```

Defined in: [src/components/LayerList/LayerListComponent.tsx:33](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/components/LayerList/LayerListComponent.tsx#L33)

## Accessors

### columnWidths

#### Get Signature

```ts
get columnWidths(): number[];
```

Defined in: [src/components/LayerList/LayerListComponent.tsx:36](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/components/LayerList/LayerListComponent.tsx#L36)

The widths are kept in the widget store, so that a workspace keeps them.

##### Returns

`number`\[]

***

### WidgetConfig

#### Get Signature

```ts
get static WidgetConfig(): DefaultWidgetConfig;
```

Defined in: [src/components/LayerList/LayerListComponent.tsx:19](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/components/LayerList/LayerListComponent.tsx#L19)

##### Returns

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/DefaultWidgetConfig.md)

## Methods

### render()

```ts
render(): any;
```

Defined in: [src/components/LayerList/LayerListComponent.tsx:479](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/components/LayerList/LayerListComponent.tsx#L479)

#### Returns

`any`
