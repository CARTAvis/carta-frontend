> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Image fitting

The process of fitting images with multiple Gaussians can be done using code snippets.

The configuration for the fitting is accessible via [`ImageFittingStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/ImageFittingStore.md). Example code:

```javascript
// Open an image
const file = await app.openFile("[filename]");

// Display the fitting widget
app.dialogStore.showDialog("fitting-dialog");

// Set the number of Gaussian components
app.imageFittingStore.setComponents(2);

// Option 1: Fit the image with auto generated initial values
app.imageFittingStore.fitImage();

// Option 2: Fit the image without auto generated initial values
app.imageFittingStore.setIsAutoInitVal(false);

const component1 = app.imageFittingStore.components[0];
component1.setCenterX(128);
component1.setCenterY(129);
component1.setAmplitude(0.01);
component1.setFwhmX(10);
component1.setFwhmY(6);
component1.setPa(36);

const component2 = app.imageFittingStore.components[1];
component2.setCenterX(135);
component2.setCenterY(135);
component2.setAmplitude(0.01);
component2.setFwhmX(4);
component2.setFwhmY(9);
component2.setPa(40);

app.imageFittingStore.fitImage();
```
