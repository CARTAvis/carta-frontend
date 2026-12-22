> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: CatalogHistogramInteraction

Defined in: [src/utilities/catalog/catalogHistogram.ts:15](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/utilities/catalog/catalogHistogram.ts#L15)

## Constructors

### Constructor

```ts
new CatalogHistogramInteraction(options): CatalogHistogramInteraction;
```

Defined in: [src/utilities/catalog/catalogHistogram.ts:22](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/utilities/catalog/catalogHistogram.ts#L22)

#### Parameters

##### options

`HistogramInteractionOptions`

#### Returns

`CatalogHistogramInteraction`

## Accessors

### selectionCurrentX

#### Get Signature

```ts
get selectionCurrentX(): number | undefined;
```

Defined in: [src/utilities/catalog/catalogHistogram.ts:28](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/utilities/catalog/catalogHistogram.ts#L28)

##### Returns

`number` | `undefined`

***

### selectionStartX

#### Get Signature

```ts
get selectionStartX(): number | undefined;
```

Defined in: [src/utilities/catalog/catalogHistogram.ts:24](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/utilities/catalog/catalogHistogram.ts#L24)

##### Returns

`number` | `undefined`

## Methods

### consumeHandledDrag()

```ts
consumeHandledDrag(): boolean;
```

Defined in: [src/utilities/catalog/catalogHistogram.ts:32](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/utilities/catalog/catalogHistogram.ts#L32)

#### Returns

`boolean`

***

### onMouseDown()

```ts
onMouseDown(event): void;
```

Defined in: [src/utilities/catalog/catalogHistogram.ts:49](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/utilities/catalog/catalogHistogram.ts#L49)

#### Parameters

##### event

`MouseEvent`\<`HTMLDivElement`>

#### Returns

`void`

***

### onMouseMove()

```ts
onMouseMove(event): void;
```

Defined in: [src/utilities/catalog/catalogHistogram.ts:70](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/utilities/catalog/catalogHistogram.ts#L70)

#### Parameters

##### event

`MouseEvent`\<`HTMLDivElement`>

#### Returns

`void`

***

### onMouseUp()

```ts
onMouseUp(event): void;
```

Defined in: [src/utilities/catalog/catalogHistogram.ts:100](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/utilities/catalog/catalogHistogram.ts#L100)

#### Parameters

##### event

`MouseEvent`\<`HTMLDivElement`>

#### Returns

`void`

***

### stopTracking()

```ts
stopTracking(shouldPreserveDragHandled?): void;
```

Defined in: [src/utilities/catalog/catalogHistogram.ts:38](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/utilities/catalog/catalogHistogram.ts#L38)

#### Parameters

##### shouldPreserveDragHandled?

`boolean` = `false`

#### Returns

`void`
