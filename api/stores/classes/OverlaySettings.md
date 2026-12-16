> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: OverlaySettings

Defined in: stores/OverlayStore/OverlayStore.ts:846

## Properties

### axes

```ts
axes: OverlayAxisSettings;
```

Defined in: stores/OverlayStore/OverlayStore.ts:864

***

### beam

```ts
beam: OverlayBeamSettings;
```

Defined in: stores/OverlayStore/OverlayStore.ts:869

***

### border

```ts
border: OverlayBorderSettings;
```

Defined in: stores/OverlayStore/OverlayStore.ts:863

***

### colorbar

```ts
colorbar: OverlayColorbarSettings;
```

Defined in: stores/OverlayStore/OverlayStore.ts:868

***

### defaultGap

```ts
defaultGap: number = 5;
```

Defined in: stores/OverlayStore/OverlayStore.ts:872

***

### global

```ts
global: OverlayGlobalSettings;
```

Defined in: stores/OverlayStore/OverlayStore.ts:860

***

### grid

```ts
grid: OverlayGridSettings;
```

Defined in: stores/OverlayStore/OverlayStore.ts:862

***

### isVisible

```ts
isVisible: boolean = true;
```

Defined in: stores/OverlayStore/OverlayStore.ts:857

Visibility of the overlay.

***

### labels

```ts
labels: OverlayLabelSettings;
```

Defined in: stores/OverlayStore/OverlayStore.ts:866

***

### numbers

```ts
numbers: OverlayNumberSettings;
```

Defined in: stores/OverlayStore/OverlayStore.ts:865

***

### ticks

```ts
ticks: OverlayTickSettings;
```

Defined in: stores/OverlayStore/OverlayStore.ts:867

***

### title

```ts
title: OverlayTitleSettings;
```

Defined in: stores/OverlayStore/OverlayStore.ts:861

## Accessors

### colorbarHoverInfoHeight

#### Get Signature

```ts
get colorbarHoverInfoHeight(): number;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1010

##### Returns

`number`

***

### cumulativeLabelGap

#### Get Signature

```ts
get cumulativeLabelGap(): number;
```

Defined in: stores/OverlayStore/OverlayStore.ts:996

##### Returns

`number`

***

### isImgCoordinates

#### Get Signature

```ts
get isImgCoordinates(): boolean;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1038

##### Returns

`boolean`

***

### isLabelsHidden

#### Get Signature

```ts
get isLabelsHidden(): boolean;
```

Defined in: stores/OverlayStore/OverlayStore.ts:984

##### Returns

`boolean`

***

### isWcsCoordinates

#### Get Signature

```ts
get isWcsCoordinates(): boolean;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1034

##### Returns

`boolean`

***

### labelWidth

#### Get Signature

```ts
get labelWidth(): number;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1006

##### Returns

`number`

***

### numberWidth

#### Get Signature

```ts
get numberWidth(): number;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1002

##### Returns

`number`

***

### paddingBottom

#### Get Signature

```ts
get paddingBottom(): number;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1030

The usual bottom padding in single/multi-panel mode.

##### Returns

`number`

***

### paddingLeft

#### Get Signature

```ts
get paddingLeft(): number;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1015

The usual left padding in single/multi-panel mode.

##### Returns

`number`

***

### paddingRight

#### Get Signature

```ts
get paddingRight(): number;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1020

The usual right padding in single/multi-panel mode.

##### Returns

`number`

***

### paddingTop

#### Get Signature

```ts
get paddingTop(): number;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1025

The usual top padding in single/multi-panel mode.

##### Returns

`number`

***

### shouldShowNumbers

#### Get Signature

```ts
get shouldShowNumbers(): boolean;
```

Defined in: stores/OverlayStore/OverlayStore.ts:988

##### Returns

`boolean`

***

### titleGap

#### Get Signature

```ts
get titleGap(): number;
```

Defined in: stores/OverlayStore/OverlayStore.ts:992

##### Returns

`number`

***

### Instance

#### Get Signature

```ts
get static Instance(): OverlaySettings;
```

Defined in: stores/OverlayStore/OverlayStore.ts:849

##### Returns

`OverlaySettings`

## Methods

### setDefaultsFromFrame()

```ts
setDefaultsFromFrame(frame): void;
```

Defined in: stores/OverlayStore/OverlayStore.ts:954

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/api/stores/classes/FrameStore.md)

#### Returns

`void`

***

### setFormatsFromSystem()

```ts
setFormatsFromSystem(): void;
```

Defined in: stores/OverlayStore/OverlayStore.ts:914

#### Returns

`void`

***

### setVisible()

```ts
setVisible(isVisible): void;
```

Defined in: stores/OverlayStore/OverlayStore.ts:910

Hide or show the overlay.

#### Parameters

##### isVisible

`boolean`

#### Returns

`void`

***

### toggleLabels()

```ts
toggleLabels(): void;
```

Defined in: stores/OverlayStore/OverlayStore.ts:976

#### Returns

`void`
