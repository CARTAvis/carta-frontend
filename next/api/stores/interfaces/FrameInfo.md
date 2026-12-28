> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: FrameInfo

Defined in: [src/stores/Frame/FrameStore.ts:101](https://github.com/CARTAvis/carta-frontend/blob/496216934aa2a3e13670ba4a02c961ff25d94c2a/src/stores/Frame/FrameStore.ts#L101)

## Properties

### beamTable

```ts
beamTable: $Properties[];
```

Defined in: [src/stores/Frame/FrameStore.ts:116](https://github.com/CARTAvis/carta-frontend/blob/496216934aa2a3e13670ba4a02c961ff25d94c2a/src/stores/Frame/FrameStore.ts#L116)

***

### directory

```ts
directory: string;
```

Defined in: [src/stores/Frame/FrameStore.ts:109](https://github.com/CARTAvis/carta-frontend/blob/496216934aa2a3e13670ba4a02c961ff25d94c2a/src/stores/Frame/FrameStore.ts#L109)

The folder of the image file. It is empty for a generated image, which only the backend holds.

***

### fileFeatureFlags

```ts
fileFeatureFlags: number;
```

Defined in: [src/stores/Frame/FrameStore.ts:114](https://github.com/CARTAvis/carta-frontend/blob/496216934aa2a3e13670ba4a02c961ff25d94c2a/src/stores/Frame/FrameStore.ts#L114)

***

### fileId

```ts
fileId: number;
```

Defined in: [src/stores/Frame/FrameStore.ts:102](https://github.com/CARTAvis/carta-frontend/blob/496216934aa2a3e13670ba4a02c961ff25d94c2a/src/stores/Frame/FrameStore.ts#L102)

***

### fileInfo

```ts
fileInfo: FileInfo;
```

Defined in: [src/stores/Frame/FrameStore.ts:112](https://github.com/CARTAvis/carta-frontend/blob/496216934aa2a3e13670ba4a02c961ff25d94c2a/src/stores/Frame/FrameStore.ts#L112)

***

### fileInfoExtended

```ts
fileInfoExtended: FileInfoExtended;
```

Defined in: [src/stores/Frame/FrameStore.ts:113](https://github.com/CARTAvis/carta-frontend/blob/496216934aa2a3e13670ba4a02c961ff25d94c2a/src/stores/Frame/FrameStore.ts#L113)

***

### generated

```ts
generated: boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:117](https://github.com/CARTAvis/carta-frontend/blob/496216934aa2a3e13670ba4a02c961ff25d94c2a/src/stores/Frame/FrameStore.ts#L117)

***

### hdu

```ts
hdu: string;
```

Defined in: [src/stores/Frame/FrameStore.ts:111](https://github.com/CARTAvis/carta-frontend/blob/496216934aa2a3e13670ba4a02c961ff25d94c2a/src/stores/Frame/FrameStore.ts#L111)

***

### lelExpr

```ts
lelExpr: boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:110](https://github.com/CARTAvis/carta-frontend/blob/496216934aa2a3e13670ba4a02c961ff25d94c2a/src/stores/Frame/FrameStore.ts#L110)

***

### openedFilename?

```ts
openedFilename?: string;
```

Defined in: [src/stores/Frame/FrameStore.ts:107](https://github.com/CARTAvis/carta-frontend/blob/496216934aa2a3e13670ba4a02c961ff25d94c2a/src/stores/Frame/FrameStore.ts#L107)

The file name that opened the image. The backend opens a complex image as an expression of its
amplitude, and `fileInfo` then has the expression. Undefined for an image that no file opened.

***

### preview?

```ts
preview?: boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:118](https://github.com/CARTAvis/carta-frontend/blob/496216934aa2a3e13670ba4a02c961ff25d94c2a/src/stores/Frame/FrameStore.ts#L118)

***

### previewSourceFileId?

```ts
previewSourceFileId?: number;
```

Defined in: [src/stores/Frame/FrameStore.ts:119](https://github.com/CARTAvis/carta-frontend/blob/496216934aa2a3e13670ba4a02c961ff25d94c2a/src/stores/Frame/FrameStore.ts#L119)

***

### renderMode

```ts
renderMode: RenderMode;
```

Defined in: [src/stores/Frame/FrameStore.ts:115](https://github.com/CARTAvis/carta-frontend/blob/496216934aa2a3e13670ba4a02c961ff25d94c2a/src/stores/Frame/FrameStore.ts#L115)
