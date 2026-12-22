> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: ProfileSmoothingConfig

Defined in: [src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:10](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts#L10)

The smoothing settings and the style of the smoothed profile, as a layout saves them.

## Properties

### binWidth

```ts
binWidth: number;
```

Defined in: [src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:21](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts#L21)

***

### boxcarSize

```ts
boxcarSize: number;
```

Defined in: [src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:17](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts#L17)

***

### decimationWidth

```ts
decimationWidth: number;
```

Defined in: [src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:20](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts#L20)

***

### gaussianSigma

```ts
gaussianSigma: number;
```

Defined in: [src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:18](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts#L18)

***

### hanningSize

```ts
hanningSize: number;
```

Defined in: [src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:19](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts#L19)

***

### isOverlayOn

```ts
isOverlayOn: boolean;
```

Defined in: [src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:16](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts#L16)

***

### lineColor

```ts
lineColor: string;
```

Defined in: [src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:12](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts#L12)

***

### lineColors

```ts
lineColors: object;
```

Defined in: [src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:26](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts#L26)

#### Index Signature

```ts
[line: string]: string
```

***

### lineType

```ts
lineType: PlotType;
```

Defined in: [src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:13](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts#L13)

***

### lineWidth

```ts
lineWidth: number;
```

Defined in: [src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:14](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts#L14)

***

### pointRadius

```ts
pointRadius: number;
```

Defined in: [src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:15](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts#L15)

***

### savitzkyGolayOrder

```ts
savitzkyGolayOrder: number;
```

Defined in: [src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:23](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts#L23)

***

### savitzkyGolaySize

```ts
savitzkyGolaySize: number;
```

Defined in: [src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:22](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts#L22)

***

### selectedLine

```ts
selectedLine: string;
```

Defined in: [src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:25](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts#L25)

The line whose smoothed color is being edited, and the smoothed color of each line, by the name of the line.

***

### type

```ts
type: SmoothingType;
```

Defined in: [src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:11](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts#L11)
