> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: TimeSeriesElement

Defined in: [src/stores/TimeSeriesStore/TimeSeriesStore.ts:9](https://github.com/CARTAvis/carta-frontend/blob/408a203122bb993c784fd11a53d3134120b00434/src/stores/TimeSeriesStore/TimeSeriesStore.ts#L9)

An element of the virtual time-series axis.

## Properties

### frame

```ts
frame: FrameStore;
```

Defined in: [src/stores/TimeSeriesStore/TimeSeriesStore.ts:11](https://github.com/CARTAvis/carta-frontend/blob/408a203122bb993c784fd11a53d3134120b00434/src/stores/TimeSeriesStore/TimeSeriesStore.ts#L11)

The image the element belongs to.

***

### isoUtc

```ts
isoUtc: string;
```

Defined in: [src/stores/TimeSeriesStore/TimeSeriesStore.ts:15](https://github.com/CARTAvis/carta-frontend/blob/408a203122bb993c784fd11a53d3134120b00434/src/stores/TimeSeriesStore/TimeSeriesStore.ts#L15)

The observation time as an ISO-8601 string in UTC.

***

### mjdUtc

```ts
mjdUtc: number;
```

Defined in: [src/stores/TimeSeriesStore/TimeSeriesStore.ts:13](https://github.com/CARTAvis/carta-frontend/blob/408a203122bb993c784fd11a53d3134120b00434/src/stores/TimeSeriesStore/TimeSeriesStore.ts#L13)

The observation time as MJD in UTC.
