> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: LelFileName

Defined in: [src/models/Workspace.ts:569](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L569)

An image that an image arithmetic (LEL) expression reads.

## Properties

### canBeRegion

```ts
canBeRegion: boolean;
```

Defined in: [src/models/Workspace.ts:577](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L577)

Whether the name may be the name of a region instead. casacore reads a single name inside
brackets, as in `cube.fits[centre]`, as an image when the file exists, and otherwise as a
region that the image keeps.

***

### name

```ts
name: string;
```

Defined in: [src/models/Workspace.ts:571](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L571)

The file name, relative to the folder of the expression.
