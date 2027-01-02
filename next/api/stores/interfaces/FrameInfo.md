> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: FrameInfo

Defined in: [src/stores/Frame/FrameStore.ts:124](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/FrameStore.ts#L124)

## Properties

### beamTable

```ts
beamTable: $Properties[];
```

Defined in: [src/stores/Frame/FrameStore.ts:139](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/FrameStore.ts#L139)

***

### directory

```ts
directory: string;
```

Defined in: [src/stores/Frame/FrameStore.ts:132](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/FrameStore.ts#L132)

The folder of the image file. It is empty for a generated image, which only the backend holds.

***

### fileFeatureFlags

```ts
fileFeatureFlags: number;
```

Defined in: [src/stores/Frame/FrameStore.ts:137](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/FrameStore.ts#L137)

***

### fileId

```ts
fileId: number;
```

Defined in: [src/stores/Frame/FrameStore.ts:125](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/FrameStore.ts#L125)

***

### fileInfo

```ts
fileInfo: FileInfo;
```

Defined in: [src/stores/Frame/FrameStore.ts:135](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/FrameStore.ts#L135)

***

### fileInfoExtended

```ts
fileInfoExtended: FileInfoExtended;
```

Defined in: [src/stores/Frame/FrameStore.ts:136](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/FrameStore.ts#L136)

***

### generated

```ts
generated: boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:140](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/FrameStore.ts#L140)

***

### hdu

```ts
hdu: string;
```

Defined in: [src/stores/Frame/FrameStore.ts:134](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/FrameStore.ts#L134)

***

### lelExpr

```ts
lelExpr: boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:133](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/FrameStore.ts#L133)

***

### openedFilename?

```ts
openedFilename?: string;
```

Defined in: [src/stores/Frame/FrameStore.ts:130](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/FrameStore.ts#L130)

The file name that opened the image. The backend opens a complex image as an expression of its
amplitude, and `fileInfo` then has the expression. Undefined for an image that no file opened.

***

### preview?

```ts
preview?: boolean;
```

Defined in: [src/stores/Frame/FrameStore.ts:141](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/FrameStore.ts#L141)

***

### previewSourceFileId?

```ts
previewSourceFileId?: number;
```

Defined in: [src/stores/Frame/FrameStore.ts:142](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/FrameStore.ts#L142)

***

### renderMode

```ts
renderMode: RenderMode;
```

Defined in: [src/stores/Frame/FrameStore.ts:138](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/FrameStore.ts#L138)
