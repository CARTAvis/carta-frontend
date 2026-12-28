> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: OverlaySettings

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1316](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/stores/OverlayStore/OverlayStore.ts#L1316)

## Properties

### axes

```ts
axes: OverlayAxisSettings;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1334](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/stores/OverlayStore/OverlayStore.ts#L1334)

***

### beam

```ts
beam: OverlayBeamSettings;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1339](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/stores/OverlayStore/OverlayStore.ts#L1339)

***

### border

```ts
border: OverlayBorderSettings;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1333](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/stores/OverlayStore/OverlayStore.ts#L1333)

***

### colorbar

```ts
colorbar: OverlayColorbarSettings;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1338](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/stores/OverlayStore/OverlayStore.ts#L1338)

***

### defaultGap

```ts
defaultGap: number = 5;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1342](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/stores/OverlayStore/OverlayStore.ts#L1342)

***

### defaultsFrame

```ts
defaultsFrame: FrameStore | undefined;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1674](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/stores/OverlayStore/OverlayStore.ts#L1674)

The image that the default system comes from, which is the last loaded image that has one.

***

### global

```ts
global: OverlayGlobalSettings;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1330](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/stores/OverlayStore/OverlayStore.ts#L1330)

***

### grid

```ts
grid: OverlayGridSettings;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1332](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/stores/OverlayStore/OverlayStore.ts#L1332)

***

### isVisible

```ts
isVisible: boolean = true;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1327](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/stores/OverlayStore/OverlayStore.ts#L1327)

Visibility of the overlay.

***

### labels

```ts
labels: OverlayLabelSettings;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1336](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/stores/OverlayStore/OverlayStore.ts#L1336)

***

### numbers

```ts
numbers: OverlayNumberSettings;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1335](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/stores/OverlayStore/OverlayStore.ts#L1335)

***

### ticks

```ts
ticks: OverlayTickSettings;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1337](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/stores/OverlayStore/OverlayStore.ts#L1337)

***

### title

```ts
title: OverlayTitleSettings;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1331](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/stores/OverlayStore/OverlayStore.ts#L1331)

## Accessors

### colorbarHoverInfoHeight

#### Get Signature

```ts
get colorbarHoverInfoHeight(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1787](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/stores/OverlayStore/OverlayStore.ts#L1787)

##### Returns

`number`

***

### cumulativeLabelGap

#### Get Signature

```ts
get cumulativeLabelGap(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1773](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/stores/OverlayStore/OverlayStore.ts#L1773)

##### Returns

`number`

***

### isImgCoordinates

#### Get Signature

```ts
get isImgCoordinates(): boolean;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1815](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/stores/OverlayStore/OverlayStore.ts#L1815)

##### Returns

`boolean`

***

### isLabelsHidden

#### Get Signature

```ts
get isLabelsHidden(): boolean;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1761](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/stores/OverlayStore/OverlayStore.ts#L1761)

##### Returns

`boolean`

***

### isWcsCoordinates

#### Get Signature

```ts
get isWcsCoordinates(): boolean;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1811](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/stores/OverlayStore/OverlayStore.ts#L1811)

##### Returns

`boolean`

***

### labelWidth

#### Get Signature

```ts
get labelWidth(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1783](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/stores/OverlayStore/OverlayStore.ts#L1783)

##### Returns

`number`

***

### numberWidth

#### Get Signature

```ts
get numberWidth(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1779](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/stores/OverlayStore/OverlayStore.ts#L1779)

##### Returns

`number`

***

### paddingBottom

#### Get Signature

```ts
get paddingBottom(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1807](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/stores/OverlayStore/OverlayStore.ts#L1807)

The usual bottom padding in single/multi-panel mode.

##### Returns

`number`

***

### paddingLeft

#### Get Signature

```ts
get paddingLeft(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1792](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/stores/OverlayStore/OverlayStore.ts#L1792)

The usual left padding in single/multi-panel mode.

##### Returns

`number`

***

### paddingRight

#### Get Signature

```ts
get paddingRight(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1797](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/stores/OverlayStore/OverlayStore.ts#L1797)

The usual right padding in single/multi-panel mode.

##### Returns

`number`

***

### paddingTop

#### Get Signature

```ts
get paddingTop(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1802](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/stores/OverlayStore/OverlayStore.ts#L1802)

The usual top padding in single/multi-panel mode.

##### Returns

`number`

***

### shouldShowNumbers

#### Get Signature

```ts
get shouldShowNumbers(): boolean;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1765](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/stores/OverlayStore/OverlayStore.ts#L1765)

##### Returns

`boolean`

***

### titleGap

#### Get Signature

```ts
get titleGap(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1769](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/stores/OverlayStore/OverlayStore.ts#L1769)

##### Returns

`number`

***

### Instance

#### Get Signature

```ts
get static Instance(): OverlaySettings;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1319](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/stores/OverlayStore/OverlayStore.ts#L1319)

##### Returns

`OverlaySettings`

## Methods

### applyConfig()

```ts
applyConfig(config): string[];
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1514](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/stores/OverlayStore/OverlayStore.ts#L1514)

Applies how the overlay looks, as the layout copy of a workspace saved it. When the config
leaves out a setting, or saves a value that is not valid, the setting goes back to its default.
A setting that has a preference goes back to the user's preference. So the overlay does not
keep what an earlier workspace showed. The user's preferences do not change. The custom texts
and their switches do not change either, because the workspace applies them on its own.

Without a config, as for a workspace saved without the overlay, every setting goes back in the
same way.

The settings that have a preference then keep their values when an image opens. See
[OverlaySettings.followPreferencesForNewImage](#followpreferencesfornewimage).

#### Parameters

##### config

\| `Partial`\<`Record`\<keyof [`WcsOverlayConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/WcsOverlayConfig.md), `unknown`>>
\| `null`
\| `undefined`

#### Returns

`string`\[]

what could not be applied as it was saved.

***

### applyLabelsPreference()

```ts
applyLabelsPreference(): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1400](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/stores/OverlayStore/OverlayStore.ts#L1400)

Apply the label visibility preference, as when a frame is created.
If the toggle labels button hid the labels, the preference is kept for when they are shown again.

#### Returns

`void`

***

### applySavedDefaults()

```ts
applySavedDefaults(global): boolean;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1599](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/stores/OverlayStore/OverlayStore.ts#L1599)

Shows the system that AUTO showed when the workspace was saved, with its equinox and epoch.
AUTO takes the system of the image loaded last. A restore can open the images in another
order, or fail to open one, so the image loaded last can have another system.

A workspace restore calls this as soon as the images are open, before it restores what uses
the system, such as the offset coordinates and the cursor. The images then show the system.

#### Parameters

##### global

\| `Partial`\<`Record`\<keyof [`OverlayGlobalConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/OverlayGlobalConfig.md), `unknown`>>
\| `undefined`

the global settings of the overlay, as the layout copy of the workspace saved them

#### Returns

`boolean`

whether the saved system is shown. It is not shown when no open image has world coordinates.

***

### applyTextConfig()

```ts
applyTextConfig(config): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1580](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/stores/OverlayStore/OverlayStore.ts#L1580)

Applies the custom texts and their switches, as a workspace saved them. A text or switch that the config leaves out goes back to its default.

#### Parameters

##### config

\| \{
`colorbar?`: `Partial`\<`Record`\<`"hasLabelCustomText"`, `unknown`>>;
`labels?`: `Partial`\<`Record`\<`"hasCustomText"` | `"customLabelX"` | `"customLabelY"`, `unknown`>>;
`title?`: `Partial`\<`Record`\<`"hasCustomText"`, `unknown`>>;
}
\| `undefined`

#### Returns

`void`

***

### clearDefaults()

```ts
clearDefaults(): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1703](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/stores/OverlayStore/OverlayStore.ts#L1703)

Leaves the overlay without a default system, as before the first image with world coordinates is opened.

#### Returns

`void`

***

### followPreferencesForNewImage()

```ts
followPreferencesForNewImage(): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1441](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/stores/OverlayStore/OverlayStore.ts#L1441)

Sets the settings whose preference changed to the preference, when an image opens. The settings
belong to all images, so opening an image does not change the others.

#### Returns

`void`

***

### forgetRestoredSettings()

```ts
forgetRestoredSettings(): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1455](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/stores/OverlayStore/OverlayStore.ts#L1455)

Lets the settings take the preferences again when an image opens, if a workspace restored them.

#### Returns

`void`

***

### setDefaultsFromFrame()

```ts
setDefaultsFromFrame(frame): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1710](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/stores/OverlayStore/OverlayStore.ts#L1710)

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)

#### Returns

`void`

***

### setFormatsFromSystem()

```ts
setFormatsFromSystem(): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1647](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/stores/OverlayStore/OverlayStore.ts#L1647)

#### Returns

`void`

***

### setVisible()

```ts
setVisible(isVisible): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1466](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/stores/OverlayStore/OverlayStore.ts#L1466)

Hide or show the overlay.

#### Parameters

##### isVisible

`boolean`

Visibility of the overlay.

#### Returns

`void`

***

### toConfig()

```ts
toConfig(): WcsOverlayConfig;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1475](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/stores/OverlayStore/OverlayStore.ts#L1475)

Returns how the overlay looks, as the layout copy of a workspace saves it. It keeps the
settings that have a preference as they are shown, so that the workspace shows the same
overlay on any computer.

#### Returns

[`WcsOverlayConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/WcsOverlayConfig.md)

***

### toggleLabels()

```ts
toggleLabels(): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1743](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/stores/OverlayStore/OverlayStore.ts#L1743)

Hide the title, labels and numbers, or show again the ones that were visible before they were hidden.
The toggle drives the same visibility as the settings dialog, so both always agree.

#### Returns

`void`

***

### toTextConfig()

```ts
toTextConfig(): WorkspaceWcsOverlayText;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1571](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/stores/OverlayStore/OverlayStore.ts#L1571)

Returns the custom texts that are the same for every image, and the switches that show the custom texts, as a workspace saves them.

#### Returns

[`WorkspaceWcsOverlayText`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceWcsOverlayText.md)

***

### updateDefaultsAfterClose()

```ts
updateDefaultsAfterClose(closedFrame): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1680](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/stores/OverlayStore/OverlayStore.ts#L1680)

Takes the default system from another image when the image that it came from is closed: the last
remaining image with world coordinates. Without such an image, there is no default system.

#### Parameters

##### closedFrame

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)

#### Returns

`void`
