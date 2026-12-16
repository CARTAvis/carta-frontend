> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: ColorbarStore

Defined in: stores/Frame/ColorbarStore/ColorbarStore.ts:9

## Constructors

### Constructor

```ts
new ColorbarStore(frame): ColorbarStore;
```

Defined in: stores/Frame/ColorbarStore/ColorbarStore.ts:14

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/api/stores/classes/FrameStore.md)

#### Returns

`ColorbarStore`

## Properties

### PRECISION_MAX

```ts
readonly static PRECISION_MAX: 15 = 15;
```

Defined in: stores/Frame/ColorbarStore/ColorbarStore.ts:10

## Accessors

### height

#### Get Signature

```ts
get height(): number;
```

Defined in: stores/Frame/ColorbarStore/ColorbarStore.ts:24

##### Returns

`number`

***

### positions

#### Get Signature

```ts
get positions(): number[];
```

Defined in: stores/Frame/ColorbarStore/ColorbarStore.ts:73

##### Returns

`number`\[]

***

### roundedNumbers

#### Get Signature

```ts
get roundedNumbers(): 
  | {
  numbers: number[];
  precision: number;
}
  | null;
```

Defined in: stores/Frame/ColorbarStore/ColorbarStore.ts:33

##### Returns

\| \{
`numbers`: `number`\[];
`precision`: `number`;
}
\| `null`

***

### texts

#### Get Signature

```ts
get texts(): string[];
```

Defined in: stores/Frame/ColorbarStore/ColorbarStore.ts:57

##### Returns

`string`\[]

***

### tickNum

#### Get Signature

```ts
get tickNum(): number;
```

Defined in: stores/Frame/ColorbarStore/ColorbarStore.ts:28

##### Returns

`number`

***

### yOffset

#### Get Signature

```ts
get yOffset(): number;
```

Defined in: stores/Frame/ColorbarStore/ColorbarStore.ts:20

##### Returns

`number`
