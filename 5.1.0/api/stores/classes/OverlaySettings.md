> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: OverlaySettings

Defined in: stores/OverlayStore/OverlayStore.ts:1009

## Properties

### axes

```ts
axes: OverlayAxisSettings;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1027

***

### beam

```ts
beam: OverlayBeamSettings;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1032

***

### border

```ts
border: OverlayBorderSettings;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1026

***

### colorbar

```ts
colorbar: OverlayColorbarSettings;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1031

***

### defaultGap

```ts
defaultGap: number = 5;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1035

***

### global

```ts
global: OverlayGlobalSettings;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1023

***

### grid

```ts
grid: OverlayGridSettings;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1025

***

### labels

```ts
labels: OverlayLabelSettings;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1029

***

### numbers

```ts
numbers: OverlayNumberSettings;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1028

***

### ticks

```ts
ticks: OverlayTickSettings;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1030

***

### title

```ts
title: OverlayTitleSettings;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1024

***

### visible

```ts
visible: boolean = true;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1020

Visibility of the overlay.

## Accessors

### colorbarHoverInfoHeight

#### Get Signature

```ts
get colorbarHoverInfoHeight(): number;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1176

##### Returns

`number`

***

### cumulativeLabelGap

#### Get Signature

```ts
get cumulativeLabelGap(): number;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1162

##### Returns

`number`

***

### isImgCoordinates

#### Get Signature

```ts
get isImgCoordinates(): boolean;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1204

##### Returns

`boolean`

***

### isWcsCoordinates

#### Get Signature

```ts
get isWcsCoordinates(): boolean;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1200

##### Returns

`boolean`

***

### labelsHidden

#### Get Signature

```ts
get labelsHidden(): boolean;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1150

##### Returns

`boolean`

***

### labelWidth

#### Get Signature

```ts
get labelWidth(): number;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1172

##### Returns

`number`

***

### numberWidth

#### Get Signature

```ts
get numberWidth(): number;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1168

##### Returns

`number`

***

### paddingBottom

#### Get Signature

```ts
get paddingBottom(): number;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1196

The usual bottom padding in single/multi-panel mode.

##### Returns

`number`

***

### paddingLeft

#### Get Signature

```ts
get paddingLeft(): number;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1181

The usual left padding in single/multi-panel mode.

##### Returns

`number`

***

### paddingRight

#### Get Signature

```ts
get paddingRight(): number;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1186

The usual right padding in single/multi-panel mode.

##### Returns

`number`

***

### paddingTop

#### Get Signature

```ts
get paddingTop(): number;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1191

The usual top padding in single/multi-panel mode.

##### Returns

`number`

***

### showNumbers

#### Get Signature

```ts
get showNumbers(): boolean;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1154

##### Returns

`boolean`

***

### titleGap

#### Get Signature

```ts
get titleGap(): number;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1158

##### Returns

`number`

***

### Instance

#### Get Signature

```ts
get static Instance(): OverlaySettings;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1012

##### Returns

`OverlaySettings`

## Methods

### setDefaultsFromFrame()

```ts
setDefaultsFromFrame(frame): void;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1123

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md)

#### Returns

`void`

***

### setFormatsFromSystem()

```ts
setFormatsFromSystem(): void;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1087

#### Returns

`void`

***

### setVisible()

```ts
setVisible(visible): void;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1083

Hide or show the overlay.

#### Parameters

##### visible

`boolean`

Visibility of the overlay.

#### Returns

`void`

***

### toggleLabels()

```ts
toggleLabels(): void;
```

Defined in: stores/OverlayStore/OverlayStore.ts:1142

#### Returns

`void`
