> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# PV images

The process of generating PV images can be done using code snippets.

The configuration for the generator is accessible via [`PvGeneratorWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/PvGeneratorWidgetStore.md). Example code:

```javascript
// Open an image
const file = await app.openFile("[filename]");

// Create a line region
const region = await file.regionSet.addRegionAsync(1, [{x: [start x], y: [start y]}, {x: [end x], y: [end y]}]);

// Create a pv generator widget
app.widgetsStore.createFloatingPvGeneratorWidget();

// Get the PvGeneratorWidgetStore object
const pvGeneratorWidget = app.widgetsStore.pvGeneratorWidgets.get("pv-generator-0");

// Generate a pv image
pvGeneratorWidget.setFileId(file.frameInfo.fileId);
pvGeneratorWidget.setRegionId(file.frameInfo.fileId, region.regionId);
pvGeneratorWidget.requestPV();
```
