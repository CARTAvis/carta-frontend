> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: SpectralSettingsComponent

Defined in: [src/components/Shared/SpectralSettings/SpectralSettingsComponent.tsx:10](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/components/Shared/SpectralSettings/SpectralSettingsComponent.tsx#L10)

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

Defined in: [src/components/Shared/SpectralSettings/SpectralSettingsComponent.tsx:20](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/components/Shared/SpectralSettings/SpectralSettingsComponent.tsx#L20)

#### Returns

`any`
