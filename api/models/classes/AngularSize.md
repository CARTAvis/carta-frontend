> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: AngularSize

Defined in: models/AngularSize/AngularSize.ts:10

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

Defined in: models/AngularSize/AngularSize.ts:12

***

### value

```ts
value: number;
```

Defined in: models/AngularSize/AngularSize.ts:11

## Methods

### convertFromArcsec()

```ts
static convertFromArcsec(arcsec, shouldSupportMilliarcsec?): AngularSize;
```

Defined in: models/AngularSize/AngularSize.ts:32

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

Defined in: models/AngularSize/AngularSize.ts:14

#### Parameters

##### arcsec

`number`

##### dstUnit

[`AngularSizeUnit`](https://cartavis.org/carta-frontend/api/enums/enumerations/AngularSizeUnit.md)

#### Returns

`number`
