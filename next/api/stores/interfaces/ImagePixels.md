> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: ImagePixels

Defined in: [src/stores/Frame/FrameStore.ts:111](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/FrameStore.ts#L111)

A part of an image.

## Properties

### channel

```ts
channel: number;
```

Defined in: [src/stores/Frame/FrameStore.ts:120](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/FrameStore.ts#L120)

***

### data

```ts
data: Float32Array;
```

Defined in: [src/stores/Frame/FrameStore.ts:113](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/FrameStore.ts#L113)

The values by row, from the bottom up. Blank pixels are NaN.

***

### height

```ts
height: number;
```

Defined in: [src/stores/Frame/FrameStore.ts:115](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/FrameStore.ts#L115)

***

### mip

```ts
mip: number;
```

Defined in: [src/stores/Frame/FrameStore.ts:119](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/FrameStore.ts#L119)

***

### stokes

```ts
stokes: number;
```

Defined in: [src/stores/Frame/FrameStore.ts:121](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/FrameStore.ts#L121)

***

### width

```ts
width: number;
```

Defined in: [src/stores/Frame/FrameStore.ts:114](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/FrameStore.ts#L114)

***

### x

```ts
x: number;
```

Defined in: [src/stores/Frame/FrameStore.ts:117](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/FrameStore.ts#L117)

The position in the image of the centre of the first pixel. Each next one is `mip` further.

***

### y

```ts
y: number;
```

Defined in: [src/stores/Frame/FrameStore.ts:118](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/FrameStore.ts#L118)
