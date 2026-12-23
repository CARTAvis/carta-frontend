> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: ResolvedCoordinateDescriptor

Defined in: [src/utilities/catalog/coordinateFormat.ts:32](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/utilities/catalog/coordinateFormat.ts#L32)

A descriptor whose scaling is fully decided, so parsing needs no further context.

## Extends

- [`CoordinateDescriptor`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/CoordinateDescriptor.md)

## Properties

### fieldUnit

```ts
fieldUnit: "degree" | "radian" | "hour";
```

Defined in: [src/utilities/catalog/coordinateFormat.ts:33](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/utilities/catalog/coordinateFormat.ts#L33)

#### Overrides

[`CoordinateDescriptor`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/CoordinateDescriptor.md).[`fieldUnit`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/CoordinateDescriptor.md#fieldunit)

***

### kind

```ts
kind: CoordinateFormatKind;
```

Defined in: [src/utilities/catalog/coordinateFormat.ts:26](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/utilities/catalog/coordinateFormat.ts#L26)

#### Inherited from

[`CoordinateDescriptor`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/CoordinateDescriptor.md).[`kind`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/CoordinateDescriptor.md#kind)

***

### source

```ts
source: "units" | "sniffed";
```

Defined in: [src/utilities/catalog/coordinateFormat.ts:28](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/utilities/catalog/coordinateFormat.ts#L28)

#### Inherited from

[`CoordinateDescriptor`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/CoordinateDescriptor.md).[`source`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/CoordinateDescriptor.md#source)
