> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: OverlaySettings

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1317](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/OverlayStore/OverlayStore.ts#L1317)

## Properties

### axes

```ts
axes: OverlayAxisSettings;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1335](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/OverlayStore/OverlayStore.ts#L1335)

***

### beam

```ts
beam: OverlayBeamSettings;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1340](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/OverlayStore/OverlayStore.ts#L1340)

***

### border

```ts
border: OverlayBorderSettings;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1334](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/OverlayStore/OverlayStore.ts#L1334)

***

### colorbar

```ts
colorbar: OverlayColorbarSettings;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1339](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/OverlayStore/OverlayStore.ts#L1339)

***

### defaultGap

```ts
defaultGap: number = 5;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1343](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/OverlayStore/OverlayStore.ts#L1343)

***

### defaultsFrame

```ts
defaultsFrame: FrameStore | undefined;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1675](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/OverlayStore/OverlayStore.ts#L1675)

The image that the default system comes from, which is the last loaded image that has one.

***

### global

```ts
global: OverlayGlobalSettings;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1331](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/OverlayStore/OverlayStore.ts#L1331)

***

### grid

```ts
grid: OverlayGridSettings;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1333](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/OverlayStore/OverlayStore.ts#L1333)

***

### isVisible

```ts
isVisible: boolean = true;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1328](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/OverlayStore/OverlayStore.ts#L1328)

Visibility of the overlay.

***

### labels

```ts
labels: OverlayLabelSettings;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1337](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/OverlayStore/OverlayStore.ts#L1337)

***

### numbers

```ts
numbers: OverlayNumberSettings;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1336](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/OverlayStore/OverlayStore.ts#L1336)

***

### ticks

```ts
ticks: OverlayTickSettings;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1338](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/OverlayStore/OverlayStore.ts#L1338)

***

### title

```ts
title: OverlayTitleSettings;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1332](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/OverlayStore/OverlayStore.ts#L1332)

## Accessors

### colorbarHoverInfoHeight

#### Get Signature

```ts
get colorbarHoverInfoHeight(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1788](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/OverlayStore/OverlayStore.ts#L1788)

##### Returns

`number`

***

### cumulativeLabelGap

#### Get Signature

```ts
get cumulativeLabelGap(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1774](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/OverlayStore/OverlayStore.ts#L1774)

##### Returns

`number`

***

### isImgCoordinates

#### Get Signature

```ts
get isImgCoordinates(): boolean;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1816](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/OverlayStore/OverlayStore.ts#L1816)

##### Returns

`boolean`

***

### isLabelsHidden

#### Get Signature

```ts
get isLabelsHidden(): boolean;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1762](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/OverlayStore/OverlayStore.ts#L1762)

##### Returns

`boolean`

***

### isWcsCoordinates

#### Get Signature

```ts
get isWcsCoordinates(): boolean;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1812](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/OverlayStore/OverlayStore.ts#L1812)

##### Returns

`boolean`

***

### labelWidth

#### Get Signature

```ts
get labelWidth(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1784](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/OverlayStore/OverlayStore.ts#L1784)

##### Returns

`number`

***

### numberWidth

#### Get Signature

```ts
get numberWidth(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1780](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/OverlayStore/OverlayStore.ts#L1780)

##### Returns

`number`

***

### paddingBottom

#### Get Signature

```ts
get paddingBottom(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1808](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/OverlayStore/OverlayStore.ts#L1808)

The usual bottom padding in single/multi-panel mode.

##### Returns

`number`

***

### paddingLeft

#### Get Signature

```ts
get paddingLeft(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1793](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/OverlayStore/OverlayStore.ts#L1793)

The usual left padding in single/multi-panel mode.

##### Returns

`number`

***

### paddingRight

#### Get Signature

```ts
get paddingRight(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1798](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/OverlayStore/OverlayStore.ts#L1798)

The usual right padding in single/multi-panel mode.

##### Returns

`number`

***

### paddingTop

#### Get Signature

```ts
get paddingTop(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1803](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/OverlayStore/OverlayStore.ts#L1803)

The usual top padding in single/multi-panel mode.

##### Returns

`number`

***

### shouldShowNumbers

#### Get Signature

```ts
get shouldShowNumbers(): boolean;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1766](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/OverlayStore/OverlayStore.ts#L1766)

##### Returns

`boolean`

***

### titleGap

#### Get Signature

```ts
get titleGap(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1770](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/OverlayStore/OverlayStore.ts#L1770)

##### Returns

`number`

***

### Instance

#### Get Signature

```ts
get static Instance(): OverlaySettings;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1320](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/OverlayStore/OverlayStore.ts#L1320)

##### Returns

`OverlaySettings`

## Methods

### applyConfig()

```ts
applyConfig(config): string[];
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1515](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/OverlayStore/OverlayStore.ts#L1515)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1401](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/OverlayStore/OverlayStore.ts#L1401)

Apply the label visibility preference, as when a frame is created.
If the toggle labels button hid the labels, the preference is kept for when they are shown again.

#### Returns

`void`

***

### applySavedDefaults()

```ts
applySavedDefaults(global): boolean;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1600](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/OverlayStore/OverlayStore.ts#L1600)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1581](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/OverlayStore/OverlayStore.ts#L1581)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1704](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/OverlayStore/OverlayStore.ts#L1704)

Leaves the overlay without a default system, as before the first image with world coordinates is opened.

#### Returns

`void`

***

### followPreferencesForNewImage()

```ts
followPreferencesForNewImage(): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1442](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/OverlayStore/OverlayStore.ts#L1442)

Sets the settings whose preference changed to the preference, when an image opens. The settings
belong to all images, so opening an image does not change the others.

#### Returns

`void`

***

### forgetRestoredSettings()

```ts
forgetRestoredSettings(): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1456](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/OverlayStore/OverlayStore.ts#L1456)

Lets the settings take the preferences again when an image opens, if a workspace restored them.

#### Returns

`void`

***

### setDefaultsFromFrame()

```ts
setDefaultsFromFrame(frame): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1711](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/OverlayStore/OverlayStore.ts#L1711)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1648](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/OverlayStore/OverlayStore.ts#L1648)

#### Returns

`void`

***

### setVisible()

```ts
setVisible(isVisible): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1467](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/OverlayStore/OverlayStore.ts#L1467)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1476](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/OverlayStore/OverlayStore.ts#L1476)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1744](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/OverlayStore/OverlayStore.ts#L1744)

Hide the title, labels and numbers, or show again the ones that were visible before they were hidden.
The toggle drives the same visibility as the settings dialog, so both always agree.

#### Returns

`void`

***

### toTextConfig()

```ts
toTextConfig(): WorkspaceWcsOverlayText;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1572](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/OverlayStore/OverlayStore.ts#L1572)

Returns the custom texts that are the same for every image, and the switches that show the custom texts, as a workspace saves them.

#### Returns

[`WorkspaceWcsOverlayText`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceWcsOverlayText.md)

***

### updateDefaultsAfterClose()

```ts
updateDefaultsAfterClose(closedFrame): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1681](https://github.com/CARTAvis/carta-frontend/blob/2b1dff437a2d9171368d65db495ff80cb6604c24/src/stores/OverlayStore/OverlayStore.ts#L1681)

Takes the default system from another image when the image that it came from is closed: the last
remaining image with world coordinates. Without such an image, there is no default system.

#### Parameters

##### closedFrame

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)

#### Returns

`void`
