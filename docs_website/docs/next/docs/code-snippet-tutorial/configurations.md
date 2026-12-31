# Configurations

A script can change many settings in one call with `applyConfig`, instead of setting them one by one. `toConfig` returns the settings in the same format.

The four stores on this page are a stable interface: a later version of CARTA can add settings to them, but it does not rename or remove one without a new `app.scripting.apiVersion`. The `applyConfig` methods of other stores, such as the widget stores, restore layouts and workspaces. They can change in any version, so do not use them in scripts.

| Store                       | Settings of                                     | A setting that you leave out                                                                                              |
| --------------------------- | ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `frame.renderConfig`        | the color map and the scaling of an image       | keeps its value, except `useCubeHistogram` and `useCubeHistogramContours`, which turn off                                 |
| `frame.contourConfig`       | the contours of an image                        | keeps its value, except `colormapInverted`, which turns off                                                               |
| `frame.vectorOverlayConfig` | the vector overlay of an image                  | keeps its value, except `colormapInverted`, which turns off, and `intensityMin` and `intensityMax`, which follow the data |
| `app.overlaySettings`       | the grid, the axes, the labels and the colorbar | **goes back to its default**                                                                                              |

A setting with a value that is not valid is treated like one that you leave out. The exceptions are the colors and the color maps of an image, and the numbers of `frame.renderConfig`. CARTA does not check them, so give valid values.

To change only some settings, start from the current ones:

```javascript
const overlay = app.overlaySettings;
const config = overlay.toConfig();
overlay.applyConfig({...config, grid: {...config.grid, isVisible: true, width: 2}});
```

For catalogs, use `app.scripting.setCatalogStyle`, which takes the keys of `app.scripting.getCatalog(catalogFileId).style`.

## Rendering

```javascript
app.activeFrame.renderConfig.applyConfig({
    ...app.activeFrame.renderConfig.toConfig(),
    colorMap: "viridis",
    scaling: 1, // log
    alphaLog: 1000,
    inverted: true
});
```

The settings are `scaling`, `colorMap`, `customColormapHexStart`, `customColormapHexEnd`, `bias`, `contrast`, `gamma`, `alphaLog`, `alphaPower`, `alphaSinh`, `alphaAsinh`, `inverted`, `visible`, `scaleMin`, `scaleMax`, `selectedPercentile`, `useCubeHistogram` and `useCubeHistogramContours`.

`scaling` is the number of a [`FrameScaling`](../../api/enums/enumerations/FrameScaling.md). `scaleMin`, `scaleMax` and `selectedPercentile` are lists with a value for each polarization. A percentile of -1 means a custom range. `applyConfig` does not calculate the range of a percentile, and it does not ask the backend for the histogram of the cube. For these, call `setPercentileRank` and `setUseCubeHistogram`.

## Contours

`applyConfig` only changes the settings. Call `applyContours` to draw them.

```javascript
const frame = app.activeFrame;
frame.contourConfig.applyConfig({
    levels: [0.01, 0.02, 0.05],
    smoothingFactor: 4,
    colormapEnabled: false,
    color: {r: 255, g: 255, b: 0, a: 1}
});
frame.applyContours();
```

The settings are `levels`, `smoothingMode`, `smoothingFactor`, `color`, `colormapEnabled`, `colormapInverted`, `colormap`, `colormapContrast`, `colormapBias`, `dashMode`, `thickness` and `visible`.

`toConfig` returns `undefined` for an image without contours. Then `toUnappliedConfig` returns the settings.

## Vector overlay

`applyConfig` only changes the settings. Call `applyVectorOverlay` to draw them.

```javascript
const frame = app.activeFrame;
frame.vectorOverlayConfig.applyConfig({
    pixelAveraging: 8,
    thresholdEnabled: true,
    threshold: 0.001,
    thickness: 2
});
frame.applyVectorOverlay();
```

The settings are `angularSource`, `intensitySource`, `fractionalIntensity`, `pixelAveraging`, `thresholdEnabled`, `threshold`, `thresholdOption`, `debiasing`, `qError`, `uError`, `visible`, `thickness`, `colormapEnabled`, `colormapInverted`, `color`, `colormap`, `colormapContrast`, `colormapBias`, `lengthMin`, `lengthMax`, `intensityMin`, `intensityMax` and `rotationOffset`.

As for contours, `toConfig` returns `undefined` for an image without a vector overlay, and `toUnappliedConfig` returns the settings.

## Grid, axes, labels and colorbar

`app.overlaySettings.applyConfig` returns a list of what it could not apply as given. The list is empty when it applied everything. The settings are `isVisible` and these sections:

| Section    | Settings                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `global`   | `labelType`, `color`, `tolerance`, `system`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `title`    | `isVisible`, `font`, `fontSize`, `hasCustomColor`, `color`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `grid`     | `isVisible`, `hasCustomColor`, `color`, `width`, `hasCustomGap`, `gapX`, `gapY`                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `border`   | `isVisible`, `hasCustomColor`, `color`, `width`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `axes`     | `isVisible`, `hasCustomColor`, `color`, `width`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `ticks`    | `shouldDrawAll`, `hasCustomDensity`, `densityX`, `densityY`, `hasCustomColor`, `color`, `width`, `length`, `majorLength`                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `numbers`  | `isVisible`, `font`, `fontSize`, `hasCustomColor`, `color`, `hasCustomFormat`, `formatX`, `formatY`, `hasCustomPrecision`, `precision`                                                                                                                                                                                                                                                                                                                                                                                                           |
| `labels`   | `isVisible`, `hasCustomColor`, `color`, `font`, `fontSize`, `hasRaDecReference`                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `colorbar` | `isVisible`, `isInteractive`, `width`, `offset`, `position`, `hasCustomColor`, `color`, `isBorderVisible`, `borderWidth`, `hasBorderCustomColor`, `borderColor`, `isTickVisible`, `tickDensity`, `tickLen`, `tickWidth`, `hasTickCustomColor`, `tickColor`, `isNumberVisible`, `numberRotation`, `numberFont`, `numberFontSize`, `hasNumberCustomPrecision`, `numberPrecision`, `hasNumberCustomColor`, `numberColor`, `isLabelVisible`, `labelRotation`, `labelFont`, `labelFontSize`, `hasLabelCustomColor`, `labelColor`, `isGradientVisible` |

`toConfig` also returns `isHidden` in some sections, and `defaultSystem`, `defaultEquinox` and `defaultEpoch` in `global`. They record the state of the toolbar and of the image that was opened last. Leave them as they are.
