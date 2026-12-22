> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: SpectralSettingsComponent

Defined in: [src/components/Shared/SpectralSettings/SpectralSettingsComponent.tsx:10](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/components/Shared/SpectralSettings/SpectralSettingsComponent.tsx#L10)

## Extends

- `unknown`\<\{
  `customLabel?`: `string`;
  `disable`: `boolean`;
  `disableChannelOption?`: `boolean`;
  `frame`: [`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md);
  `onSpectralCoordinateChange`: (`coordinate`) => `void`;
  `onSpectralCoordinateChangeSecondary?`: (`coordinate`) => `void`;
  `onSpectralSystemChange`: (`system`) => `void`;
  `secondaryAxisCursorInfoVisible?`: `boolean`;
  }>

## Constructors

### Constructor

```ts
new SpectralSettingsComponent(): SpectralSettingsComponent;
```

#### Returns

`SpectralSettingsComponent`

#### Inherited from

`React.Component<{ frame: FrameStore; onSpectralCoordinateChange: (coordinate: string) => void; onSpectralCoordinateChangeSecondary?: (coordinate: string) => void; onSpectralSystemChange: (system: string) => void; disable: boolean; disableChannelOption?: boolean; secondaryAxisCursorInfoVisible?: boolean; customLabel?: string; }>.constructor`

## Methods

### render()

```ts
render(): any;
```

Defined in: [src/components/Shared/SpectralSettings/SpectralSettingsComponent.tsx:20](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/components/Shared/SpectralSettings/SpectralSettingsComponent.tsx#L20)

#### Returns

`any`
