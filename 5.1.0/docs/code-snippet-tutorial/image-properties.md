> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Image properties

Actions for modifying various properties of the image. In the following examples, we assume that an image is loaded as

```javascript
const file = await app.openFile("my_image.fits");
```

## Changing field of view

The field of view can be adjusted using various functions within [`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md).

[`setCenter`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md#setcenter) and [`setCenterWcs`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md#setcenterwcs) set the center of the image.

```javascript
// image coordinate
file.setCenter([x position], [y position]);

// world coordinate
file.setCenterWcs("[x position, ex: 0:00:00.0615838925]", "[y position, ex: 29:59:59.1999990820]");
```

[`fitZoom`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md#fitzoom) zooms the image to fit the widget size.

```javascript
file.fitZoom();
```

[`zoomToSize...`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md#zoomtosizex) functions zoom the image to a specific scale.

```javascript
// image coordinate
file.zoomToSizeX([size in x direction]);
file.zoomToSizeY([size in y direction]);

// world coordinate
file.zoomToSizeXWcs('[size in x direction, ex: 2.56"]');
file.zoomToSizeYWcs('[size in y direction, ex: 2.56"]');
```

## Changing the channel and Stokes

[`setChannel`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md#setchannel) changes the channel of the image.

```javascript
file.setChannel([channel]);
```

[`setStokes`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md#setstokes) and [`setStokesByIndex`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md#setstokesbyindex) change the stokes of the image using
[`POLARIZATIONS`](https://cartavis.org/carta-frontend/5.1.0/api/models/enumerations/POLARIZATIONS.md) enum or the index.

```javascript
file.setStokes(2); // Stokes Q
file.setStokesByIndex(2); // The third polarization shown in the animator widget
```

## Changing render configuration

Render configuration can be modified using [`renderConfig`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RenderConfigStore.md) within [`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md).

[`setCustomScale`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RenderConfigStore.md#setcustomscale) and [`setPercentileRank`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RenderConfigStore.md#setpercentilerank) change the rendering range.

```javascript
file.renderConfig.setCustomScale([clip min], [clip max]);
file.renderConfig.setPercentileRank(90); // Change to 90%
```

[`setScaling`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RenderConfigStore.md#setscaling) changes the scaling functions using [`FrameScaling`](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/FrameScaling.md) enum.

```javascript
file.renderConfig.setScaling(1); // Log
```

[`setColorMap`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RenderConfigStore.md#setcolormap) changes the color map using options in [`COLOR_MAPS_ALL`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RenderConfigStore.md#color_maps_all) list, and
[`setInverted`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RenderConfigStore.md#setinverted) inverts the color map.

```javascript
file.renderConfig.setColorMap("gray");
file.renderConfig.setInverted(true);
```
