> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: ColorbarStore

Defined in: [src/stores/Frame/ColorbarStore/ColorbarStore.ts:9](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/Frame/ColorbarStore/ColorbarStore.ts#L9)

## Constructors

### Constructor

```ts
new ColorbarStore(frame): ColorbarStore;
```

Defined in: [src/stores/Frame/ColorbarStore/ColorbarStore.ts:14](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/Frame/ColorbarStore/ColorbarStore.ts#L14)

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)

#### Returns

`ColorbarStore`

## Properties

### PRECISION_MAX

```ts
readonly static PRECISION_MAX: 15 = 15;
```

Defined in: [src/stores/Frame/ColorbarStore/ColorbarStore.ts:10](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/Frame/ColorbarStore/ColorbarStore.ts#L10)

## Accessors

### height

#### Get Signature

```ts
get height(): number;
```

Defined in: [src/stores/Frame/ColorbarStore/ColorbarStore.ts:24](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/Frame/ColorbarStore/ColorbarStore.ts#L24)

##### Returns

`number`

***

### positions

#### Get Signature

```ts
get positions(): number[];
```

Defined in: [src/stores/Frame/ColorbarStore/ColorbarStore.ts:73](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/Frame/ColorbarStore/ColorbarStore.ts#L73)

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

Defined in: [src/stores/Frame/ColorbarStore/ColorbarStore.ts:33](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/Frame/ColorbarStore/ColorbarStore.ts#L33)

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

Defined in: [src/stores/Frame/ColorbarStore/ColorbarStore.ts:57](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/Frame/ColorbarStore/ColorbarStore.ts#L57)

##### Returns

`string`\[]

***

### tickNum

#### Get Signature

```ts
get tickNum(): number;
```

Defined in: [src/stores/Frame/ColorbarStore/ColorbarStore.ts:28](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/Frame/ColorbarStore/ColorbarStore.ts#L28)

##### Returns

`number`

***

### yOffset

#### Get Signature

```ts
get yOffset(): number;
```

Defined in: [src/stores/Frame/ColorbarStore/ColorbarStore.ts:20](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/Frame/ColorbarStore/ColorbarStore.ts#L20)

##### Returns

`number`
