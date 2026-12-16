> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Quick start

## Enabling code snippets

The code snippet feature can be enabled via the preferences dialog:

![Enable code snippets](/carta-frontend/static/image/enable-code-snippets.3f6caca074.png)

Once the code snippet feature is enabled, the "Snippets" option appears in the menu. This allows you to create and run code snippets, providing additional functionality to CARTA.

## Loading images

CARTA functions and objects can be accessed via the top-level [`app`](https://cartavis.org/carta-frontend/next/api/stores/classes/AppStore.md) object (or the [`carta`](https://cartavis.org/carta-frontend/next/api/stores/classes/AppStore.md) alias). In the following example, we display the welcome splash screen for 1000 ms and then close it.

```javascript
carta.showSplashScreen();
await carta.delay(1000);
app.hideSplashScreen();
```

Images loaded in the frontend are referred as and registered in the [`frames`](https://cartavis.org/carta-frontend/next/api/stores/classes/AppStore.md#frames) array which contains each frame (i.e., image) as a [`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md) object. The currently active frame is accessible with [`activeFrame`](https://cartavis.org/carta-frontend/next/api/stores/classes/AppStore.md#activeframe). In the following example, we firstly list the frames array, then list the 0th frame, and finally list the current active frame in the console.

```javascript
console.log(app.frames);
console.log(app.frames[0]);
console.log(app.activeFrame);
```

[`openFile`](https://cartavis.org/carta-frontend/next/api/stores/classes/AppStore.md#openfile) takes up to three arguments: directory, filename and HDU. If no HDU is provided, the first HDU ("0") is adopted. The directory and filename can also be combined into a
single argument. [`openFile`](https://cartavis.org/carta-frontend/next/api/stores/classes/AppStore.md#openfile) must be called with `await`, as it is an asynchronous function that requires communicating with the backend. In the following example, in the end we will
see that only the last image is loaded as each [`openFile`](https://cartavis.org/carta-frontend/next/api/stores/classes/AppStore.md#openfile) will close all loaded image first before loading the target image.

```javascript
await app.openFile("test_directory", "testfile.fits", "0");
await app.openFile("test_directory", "testfile.fits");
await app.openFile("test_directory/testfile.fits");
```

Additional images can be appended using [`appendFile`](https://cartavis.org/carta-frontend/next/api/stores/classes/AppStore.md#appendfile). The arguments are the same as [`openFile`](https://cartavis.org/carta-frontend/next/api/stores/classes/AppStore.md#openfile). In the following example, in the end there will be three images loaded.

```javascript
const file1 = await app.openFile("testfile1.fits");
const file2 = await app.appendFile("testfile2.fits");
const file3 = await app.appendFile("testfile3.fits");
```

The active image can be changed with [`updateActiveImageByFrame`](https://cartavis.org/carta-frontend/next/api/stores/classes/AppStore.md#updateactiveimagebyframe), as well as the wrapper functions [`setActiveImageById`](https://cartavis.org/carta-frontend/next/api/stores/classes/AppStore.md#setactiveimagebyid) and [`setActiveImageByIndex`](https://cartavis.org/carta-frontend/next/api/stores/classes/AppStore.md#setactiveimagebyindex).

```javascript
app.setActiveImageByIndex(0);
// "setActiveImageById" takes an image type (enums.ImageType) and a stable store id.
// For a regular frame, use enums.ImageType.FRAME and the frame's fileId.
app.setActiveImageById(enums.ImageType.FRAME, file2.frameInfo.fileId);
app.updateActiveImageByFrame(file3);
```

## Closing images

[`closeCurrentFile`](https://cartavis.org/carta-frontend/next/api/stores/classes/AppStore.md#closecurrentfile) closes the active image. There will be no user confirmation if the active image serves as the spatial reference image and there are other images matched
to it.

```javascript
app.closeCurrentFile();
```

[`closeFile`](https://cartavis.org/carta-frontend/next/api/stores/classes/AppStore.md#closefile) takes an optional boolean argument to control whether user confirmation is required if other images are matched to the given file. This defaults to true. `await` is
required to delay execution until the user confirms.

```javascript
await app.closeFile(file1);
app.closeFile(file1, false); // No user confirmation
```

[`closeOtherFiles`](https://cartavis.org/carta-frontend/next/api/stores/classes/AppStore.md#closeotherfiles) closes all images other than the given file.

```javascript
app.closeOtherFiles(file2);
```

For all functions and objects available in the [`app`](https://cartavis.org/carta-frontend/next/api/stores/classes/AppStore.md) object, please refer to the [API documentation](https://cartavis.org/carta-frontend/next/api/stores/classes/AppStore.md).
