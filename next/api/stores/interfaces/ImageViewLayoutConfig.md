> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: ImageViewLayoutConfig

Defined in: [src/stores/ImageViewConfig/ImageViewConfigStore.ts:14](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/ImageViewConfig/ImageViewConfigStore.ts#L14)

The settings of the image view that the layout copy of a workspace saves. A saved layout does not.
The multi-panel grid and the display settings are preferences, which a workspace saves with the
other preferences of the session.

## Properties

### panAndZoomCoordinate?

```ts
panAndZoomCoordinate?: CoordinateMode;
```

Defined in: [src/stores/ImageViewConfig/ImageViewConfigStore.ts:18](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/ImageViewConfig/ImageViewConfigStore.ts#L18)

Whether the Pan and Zoom tab shows image or world coordinates. Left out for world coordinates.

***

### settingsTab?

```ts
settingsTab?: ImageViewSettingsPanelTabs;
```

Defined in: [src/stores/ImageViewConfig/ImageViewConfigStore.ts:16](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/ImageViewConfig/ImageViewConfigStore.ts#L16)

The tab of the Image View settings panel, such as "Beam". Left out for "Pan and Zoom".
