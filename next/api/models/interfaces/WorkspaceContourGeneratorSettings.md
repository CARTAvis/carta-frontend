> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WorkspaceContourGeneratorSettings

Defined in: [src/models/Workspace.ts:1232](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L1232)

The values of the level generator of the Contour dialog. A value that is left out is not changed.

## Properties

### generator?

```ts
generator?: string;
```

Defined in: [src/models/Workspace.ts:1233](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L1233)

***

### lowerPercentage?

```ts
lowerPercentage?: number;
```

Defined in: [src/models/Workspace.ts:1248](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L1248)

***

### maxValue?

```ts
maxValue?: number;
```

Defined in: [src/models/Workspace.ts:1237](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L1237)

***

### meanValue?

```ts
meanValue?: number;
```

Defined in: [src/models/Workspace.ts:1241](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L1241)

***

### minValue?

```ts
minValue?: number;
```

Defined in: [src/models/Workspace.ts:1236](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L1236)

The values that the user typed. Left out when the generator takes the value from the histogram.

***

### multiplier?

```ts
multiplier?: number;
```

Defined in: [src/models/Workspace.ts:1247](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L1247)

***

### numLevels?

```ts
numLevels?: number;
```

Defined in: [src/models/Workspace.ts:1234](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L1234)

***

### refValue?

```ts
refValue?: number;
```

Defined in: [src/models/Workspace.ts:1240](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L1240)

***

### scaling?

```ts
scaling?: number;
```

Defined in: [src/models/Workspace.ts:1243](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L1243)

***

### scalingAlphas?

```ts
scalingAlphas?: object;
```

Defined in: [src/models/Workspace.ts:1245](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L1245)

The alpha of each scaling, by the number of the scaling.

#### Index Signature

```ts
[scaling: string]: number
```

***

### scalingGamma?

```ts
scalingGamma?: number;
```

Defined in: [src/models/Workspace.ts:1246](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L1246)

***

### sigmaLevels?

```ts
sigmaLevels?: number[];
```

Defined in: [src/models/Workspace.ts:1250](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L1250)

***

### sigmaValue?

```ts
sigmaValue?: number;
```

Defined in: [src/models/Workspace.ts:1242](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L1242)

***

### startValue?

```ts
startValue?: number;
```

Defined in: [src/models/Workspace.ts:1238](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L1238)

***

### stepValue?

```ts
stepValue?: number;
```

Defined in: [src/models/Workspace.ts:1239](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L1239)

***

### upperPercentage?

```ts
upperPercentage?: number;
```

Defined in: [src/models/Workspace.ts:1249](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L1249)
