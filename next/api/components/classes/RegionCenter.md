> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: RegionCenter

Defined in: [src/components/RegionList/RegionListComponent.tsx:757](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/components/RegionList/RegionListComponent.tsx#L757)

The center of a region in the Region List. It re-renders by itself when the center or the cursor moves.
It shows world coordinates when the image has them, and pixel coordinates otherwise.

## Extends

- `unknown`\<\{
  `frame`: [`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md);
  `region`: [`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md);
  }>

## Constructors

### Constructor

```ts
new RegionCenter(): RegionCenter;
```

#### Returns

`RegionCenter`

#### Inherited from

`React.Component<{region: RegionStore; frame: FrameStore}>.constructor`

## Methods

### render()

```ts
render(): any;
```

Defined in: [src/components/RegionList/RegionListComponent.tsx:758](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/components/RegionList/RegionListComponent.tsx#L758)

#### Returns

`any`
