> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: AngularSize

Defined in: [src/models/AngularSize/AngularSize.ts:10](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/AngularSize/AngularSize.ts#L10)

## Constructors

### Constructor

```ts
new AngularSize(): AngularSize;
```

#### Returns

`AngularSize`

## Properties

### unit

```ts
unit: AngularSizeUnit;
```

Defined in: [src/models/AngularSize/AngularSize.ts:12](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/AngularSize/AngularSize.ts#L12)

***

### value

```ts
value: number;
```

Defined in: [src/models/AngularSize/AngularSize.ts:11](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/AngularSize/AngularSize.ts#L11)

## Methods

### convertFromArcsec()

```ts
static convertFromArcsec(arcsec, shouldSupportMilliarcsec?): AngularSize;
```

Defined in: [src/models/AngularSize/AngularSize.ts:32](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/AngularSize/AngularSize.ts#L32)

#### Parameters

##### arcsec

`number`

##### shouldSupportMilliarcsec?

`boolean` = `false`

#### Returns

`AngularSize`

***

### convertValueFromArcsec()

```ts
static convertValueFromArcsec(arcsec, dstUnit): number;
```

Defined in: [src/models/AngularSize/AngularSize.ts:14](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/AngularSize/AngularSize.ts#L14)

#### Parameters

##### arcsec

`number`

##### dstUnit

[`AngularSizeUnit`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/AngularSizeUnit.md)

#### Returns

`number`
