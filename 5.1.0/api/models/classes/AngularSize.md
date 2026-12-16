> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: AngularSize

Defined in: models/AngularSize/AngularSize.ts:15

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

Defined in: models/AngularSize/AngularSize.ts:17

***

### value

```ts
value: number;
```

Defined in: models/AngularSize/AngularSize.ts:16

## Methods

### convertFromArcsec()

```ts
static convertFromArcsec(arcsec, supportMilliarcsec?): AngularSize;
```

Defined in: models/AngularSize/AngularSize.ts:37

#### Parameters

##### arcsec

`number`

##### supportMilliarcsec?

`boolean` = `false`

#### Returns

`AngularSize`

***

### convertValueFromArcsec()

```ts
static convertValueFromArcsec(arcsec, dstUnit): number;
```

Defined in: models/AngularSize/AngularSize.ts:19

#### Parameters

##### arcsec

`number`

##### dstUnit

[`AngularSizeUnit`](https://cartavis.org/carta-frontend/5.1.0/api/models/enumerations/AngularSizeUnit.md)

#### Returns

`number`
