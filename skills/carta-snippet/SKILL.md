---
name: carta-snippet
description: Write, run and debug CARTA code snippets, the JavaScript that runs inside the CARTA astronomy viewer. Use when asked to automate or extend CARTA with a snippet, to make a custom widget, dialog, form or plot in CARTA (app.ui), to react to CARTA events (app.hooks), to run a snippet from a URL, or to find which functions, events and enums a snippet can use.
---

# CARTA snippets

A snippet is the body of an async JavaScript function that runs in the CARTA page. It can use:

- `app` (also `carta`): the whole application state and its actions
- `enums`: the enums of the frontend
- `utils`: the utility functions and constants of the frontend, from `src/utilities/`
- `CARTA`: the messages and enums of the protocol, such as `CARTA.RegionType`
- `GSL` and `AST`: the WebAssembly modules that CARTA uses for statistics and fits, and for coordinates
- `parameters`: arguments from the URL, `{}` when there are none

There is no stable, documented API behind `app`. It is the frontend's own store, and it changes between versions. So look up each function before you use it, and don't write one from memory.

Start each snippet that you write with this comment, so that anyone who opens it knows where it came from. The examples below leave it out.

```javascript
// Created by AI with the carta-snippet skill
```

## Get the source

Read the version that the user runs. `app.frontendVersion` gives it in the browser console, or ask. A release `X` is the tag `vX`, and a version that ends in `-dev` is the branch `dev`.

1. If the working directory is a checkout of `carta-frontend`, use it.
2. Otherwise keep a small copy. Without the history and the other folders it is about 25 MB:

    ```bash
    REF=dev # or a tag, such as v6.0.0, or another branch
    DIR=~/.cache/carta-snippet/$REF
    if [ ! -d "$DIR" ]; then
        git -c advice.detachedHead=false clone -q --depth 1 --branch "$REF" --filter=blob:none --sparse https://github.com/CARTAvis/carta-frontend.git "$DIR"
        git -C "$DIR" sparse-checkout set src wasm_src
    else
        git -C "$DIR" fetch -q --depth 1 origin "$REF" && git -C "$DIR" reset -q --hard FETCH_HEAD
    fi
    ls "$DIR/src/stores" # Fails if there is no copy
    ```

3. Without git, read single files from `https://raw.githubusercontent.com/CARTAvis/carta-frontend/<ref>/<path>`.

| To find                                                 | Read                                                               |
| ------------------------------------------------------- | ------------------------------------------------------------------ |
| Actions on the application                              | `src/stores/AppStore/AppStore.ts`                                  |
| Actions on an image, such as channel, zoom and contours | `src/stores/Frame/FrameStore.ts`                                   |
| Colour map, scaling and clipping                        | `src/stores/Frame/RenderConfigStore/RenderConfigStore.ts`          |
| Regions and annotations                                 | `src/stores/Frame/Region/RegionSetStore.ts`, `RegionStore.ts`      |
| Widgets, dialogs and plots                              | `src/stores/CustomUI/CustomUIStore.ts`, `src/components/CustomUI/` |
| Events                                                  | `HOOK_EVENTS` in `src/stores/Hook/HookStore.ts`                    |
| Enums                                                   | `src/enums/`                                                       |
| Examples                                                | `src/stores/Snippet/ExampleSnippets.ts`                            |
| Messages in the log                                     | `src/stores/LogStore/LogStore.ts`                                  |
| Constants, such as lists of colour maps                 | `src/utilities/`                                                   |
| Fits, smoothing and noise                               | `wasm_src/gsl_wrapper/post.ts`                                     |

`app.ui`, `app.hooks` and `parameters` are newer than 6.1.0-beta.1. If `src/stores/CustomUI` and `src/stores/Hook` are missing, that version doesn't have them. The same goes for `CARTA`, `GSL`, `AST` and the functions under [Data](#data), if `src/stores/RegionData` is missing.

## Look around in a running CARTA

`Object.keys(app)` leaves out most functions. This lists everything:

```javascript
const members = object => {
    const names = new Set();
    for (let o = object; o && o !== Object.prototype; o = Object.getPrototypeOf(o)) {
        Object.getOwnPropertyNames(o).forEach(name => names.add(name));
    }
    return [...names].sort();
};
console.log(members(app).filter(name => /region/i.test(name)));
console.log(members(app.activeFrame.regionSet).filter(name => name.startsWith("add")));
```

Private members show up as well, since TypeScript only checks them when it compiles. Check in the source that a member isn't `private`.

## Enums

Use a name from `enums`, not its value:

```javascript
console.log(Object.keys(enums)); // All enums
console.log(enums.FrameScaling); // One enum with its values
app.activeFrame.renderConfig.setScaling(enums.FrameScaling.SQRT);
```

An enum with numbers also has the reverse entries, so `enums.FrameScaling[1]` is `"LOG"`.

An enum can have values that an action ignores without an error, such as `CUSTOM` in `FrameScaling`. So for a list of choices, look for the list that CARTA itself uses: `utils.SUPPORTED_SCALING_TYPES` is a map from each scaling to its label, and `utils.COLOR_MAPS_ALL` has the names of the colour maps.

`enums` doesn't have the enums of the protocol. Those are under `CARTA`, as in the source: `CARTA.RegionType.RECTANGLE`. They are in the [protocol documentation](https://carta-protobuf.readthedocs.io/en/latest/enums.html). In a version without `CARTA`, pass their numbers, with a comment that gives the name.

## Images and regions

```javascript
const frame = app.activeFrame; // null when no image is open
if (!frame) {
    app.alertStore.showAlert("Open an image first.");
    return;
}
frame.setChannel(1);
await app.waitForImageData(); // Until the image has been drawn

const region = await frame.regionSet.addRegionAsync(
    CARTA.RegionType.RECTANGLE,
    [
        {x: 20, y: 20},
        {x: 10, y: 6}
    ],
    0,
    "box"
); // Centre, then size
region.setColor("#ff0000");
```

- `app.openFile` closes the open images first, and `app.appendFile` keeps them. Both return the frame, so `await` them.
- `app.frames` has all open images, and `frame.frameInfo.fileInfoExtended` has the `width` and `height`.
- Positions are in image pixels, and the centre of the first pixel is 0. The centre of an image is `(width - 1) / 2`.
- An image that is matched to another one (`frame.spatialReference`) uses the regions of that reference, so their positions are in the pixels of the reference. `src/stores/Frame/FrameStore.ts` has the transform. Images with matched render settings (`frame.rasterScalingReference`) share those too, so a change to one changes them all.
- `addRegionAsync` returns a region even when the backend refuses it. To add several, or to know which ones worked, use `addExistingRegionsAsync`. It takes a list with the name and colour of each, and returns `undefined` for a region that was refused.
- `regionSet.regions` includes the cursor, with `regionId` 0. Remove a region with `app.deleteRegion(region)`.
- `frame.channel` is the channel on screen, and `frame.requiredChannel` is the one that was asked for last.
- Call the actions (`setChannel`), and don't assign to properties (`frame.channel = 1`). An assignment doesn't request the data from the backend.

## Data

These functions give data to a snippet without an open widget:

- `await frame.getPixels({xMin, xMax, yMin, yMax, mip})` gives the pixels on the current channel, averaged over `mip` by `mip` pixels. What you leave out comes from the current view. The first pixel is at `x`, `y` in the image, and each next one is `mip` further.
- `await frame.getRegionStats(regionId)` gives the statistics of a region by name, such as `Mean`, and those of the whole image without an ID.
- `await frame.getSpectralProfile(regionId, CARTA.StatsType.Mean)` gives one value for each channel. `frame.channelValues` has their spectral coordinates.
- `await app.addCatalog(name, columns, {x, y, system})` opens a catalog from arrays, and draws it on the image.

They throw an error when the image or the region is closed before the data arrives, and `getPixels` also when the channel changes. `getSpectralProfile(0)` gives the profile of the pixel that the cursor is on when you call it. It throws an error when the cursor is outside the image, or when CARTA moves on to another pixel before the profile arrives. The pixels come from the compressed tiles that CARTA shows, so they are good for finding and fitting sources. Use `getRegionStats` for exact values.

To analyse pixels, use `GSL.noiseMap` for the background and the noise around each pixel, `GSL.fitGaussians2D` for one or more sources, and `utils.traceContours` with `utils.simplifyPolygon` for outlines. `GSL.fitPolynomial(x, y, order, yErrors)` fits values such as the fluxes of a spectral energy distribution, of which you take the logarithms first for a power law. Its coefficients are for the powers of `x - center`, with the `center` that it returns. The functions for pixels count positions from the centre of the first pixel, as `getPixels` does. This finds the sources in the view, fits each one, and lists them in a catalog:

```javascript
const frame = app.activeFrame;
const {data, width, height, x, y, mip} = await frame.getPixels();
const noise = GSL.noiseMap(data, width, height);
if (!noise) {
    app.alertStore.showAlert("There is nothing to measure in this view.");
    return;
}
const {background, rms} = noise;
const signal = data.map((value, i) => value - background[i]);
const significance = signal.map((value, i) => value / rms[i]);

const sources = [];
for (const outline of utils.traceContours(significance, width, height, 7)) {
    const {minPoint, maxPoint} = utils.minMax2D(outline);
    const [px, py, values] = [[], [], []];
    for (let row = Math.max(0, Math.floor(minPoint.y) - 1); row <= Math.min(height - 1, maxPoint.y + 1); row++) {
        for (let column = Math.max(0, Math.floor(minPoint.x) - 1); column <= Math.min(width - 1, maxPoint.x + 1); column++) {
            const value = signal[row * width + column];
            if (isFinite(value)) {
                px.push(column);
                py.push(row);
                values.push(value);
            }
        }
    }
    const size = utils.subtract2D(maxPoint, minPoint);
    const start = {amp: values.reduce((a, b) => Math.max(a, b), 0), center: utils.midpoint2D(minPoint, maxPoint), fwhm: size, pa: 0};
    const fit = GSL.fitGaussians2D(px, py, values, [start]);
    if (fit?.hasConverged) {
        sources.push(fit.components[0]);
    }
}
if (sources.length) {
    const column = (name, units, getValue) => ({name, units, data: sources.map(getValue)});
    await app.addCatalog(
        "Sources",
        [
            column("x", "pix", ({center}) => x + center.x * mip),
            column("y", "pix", ({center}) => y + center.y * mip),
            column("peak", frame.headerUnit, ({amp}) => amp),
            column("major", "pix", ({fwhm}) => fwhm.x * mip),
            column("minor", "pix", ({fwhm}) => fwhm.y * mip),
            column("pa", "deg", ({pa}) => pa)
        ],
        {frame, x: "x", y: "y"}
    );
}
```

## Widgets, dialogs and forms

Register a definition under an ID, then open it. A widget can be docked in the layout, a dialog can't.

```javascript
app.ui.registerDialog("threshold", {
    title: "Threshold",
    schema: {
        type: "object",
        required: ["scaling"],
        properties: {
            minimum: {type: "number", title: "Minimum"},
            scaling: {type: "integer", title: "Scaling", enum: [...utils.SUPPORTED_SCALING_TYPES.keys()], default: enums.FrameScaling.LINEAR}
        }
    },
    uiSchema: {scaling: {"ui:enumNames": [...utils.SUPPORTED_SCALING_TYPES.values()]}},
    formData: {minimum: 0, scaling: enums.FrameScaling.LINEAR},
    onSubmit: ({minimum, scaling}) => {
        const {renderConfig} = app.activeFrame ?? {};
        renderConfig?.setCustomScale(minimum, renderConfig.scaleMaxVal);
        renderConfig?.setScaling(scaling);
        app.ui.close("threshold");
    }
});
app.ui.open("threshold")?.onClose(() => console.log("closed"));
```

- `schema` and `uiSchema` are those of [react-jsonschema-form](https://rjsf-team.github.io/react-jsonschema-form/docs/version-5.24.10/) version 5.
- `onChange` gets the data after each change, valid or not. `onSubmit` only gets valid data, and doesn't close the dialog.
- `app.ui.update(id, data)` replaces the data without a call of `onChange`, and `app.ui.getData(id)` returns a copy.
- A list of choices starts with an empty one, unless its property has a `default`.
- A dialog opens in the middle of the window, and can cover a widget that the snippet opened. To place it, call `app.dialogStore.setDialogGeometry("custom-ui-" + id, {x, y, width, height})` after `open`. `app.widgetsStore.floatingWidgets` has the position of each floating widget.
- For a form without a Submit button, add `uiSchema: {"ui:submitButtonOptions": {norender: true}}`.

For anything that a form can't do, draw into an element with `render`. It takes the place of `schema`:

```javascript
app.ui.registerWidget("position", {
    title: "Cursor position",
    width: 260,
    height: 80,
    render: container => {
        const label = container.appendChild(document.createElement("div"));
        app.hooks.set("position", "cursorMoved", ({posImage}) => {
            label.textContent = `${posImage.x.toFixed(1)}, ${posImage.y.toFixed(1)}`;
        });
        return () => app.hooks.delete("position"); // Cleanup, when the widget closes
    }
});
app.ui.open("position");
```

When the user docks a widget, its cleanup function and then `render` run again, so keep state that must survive outside of `render`. `onClose` isn't called for that. Set text with `textContent`, not `innerHTML`, since file names, headers and parameters can come from other people.

## Plots

`app.ui.plot` takes a [Chart.js](https://www.chartjs.org/docs/latest/) configuration, and registers a widget. Call it again with the same ID to replace the plot.

```javascript
const values = [1, 4, 9, 16];
app.ui.plot("squares", {
    type: "scatter",
    data: {datasets: [{label: "Squares", data: values.map((y, x) => ({x, y})), showLine: true, borderColor: "#2965cc"}]},
    options: {animation: false, scales: {x: {title: {display: true, text: "Channel"}}}}
});
app.ui.open("squares");
```

Give each dataset a colour, since the default is a pale grey. The background is white in both themes. The widget is called "Plot"; for another title, use `app.ui.registerWidget(id, {title, isPlot: true, formData: {plot: configuration}})`.

To put a plot in a form, add a property of type `object` with `uiSchema: {name: {"ui:field": "plot"}}`, and give the configuration as its data.

## Hooks

A hook runs a function on an event, also after the snippet has finished.

```javascript
app.hooks.set("log-value", "cursorValueChanged", ({posImage, value}) => console.log(posImage, value), {throttle: 200});
console.log(app.hooks.list());
app.hooks.delete("log-value");
```

- To see what an event passes to its handler, search the source for the event name with `trigger(`, or log the payload once.
- An unknown event name only gives a warning in the console, and the hook never runs.
- `cursorMoved` only has the position. The value of the pixel comes later from the backend, with `cursorValueChanged`. Matched images each send their own, so compare its `fileId` with that of `app.hoveredFrame`.
- `fileLoaded` passes the new `frame`. It also runs for images that CARTA makes, such as moment maps, and for those of a workspace, which sets its saved settings afterwards (`app.isLoadingWorkspace`).
- Use `debounce` or `throttle`, in milliseconds, for events that fire often: the cursor, pan, zoom, regions, animation and statistics. Both drop events, so leave them out when you need every value.
- A handler that changes what its own event reports calls itself again. Compare with the current value first.
- Some data is only requested while something shows it. `statsUpdated` and `spectralProfileUpdated` need an open widget that uses them, or a call of `frame.getRegionStats` or `frame.getSpectralProfile` for each new value.

## Run, save and share

A user runs snippets in the Snippets menu, which must be turned on in the preferences. To test from the browser console, or from a tool that drives the browser:

```javascript
const code = `console.log("Parameters:", parameters);`;
const isSuccess = await app.snippetStore.executeSnippet({code, frontendVersion: "", snippetVersion: 1}, {channel: 5});
```

It gives `false` on an error, with the reason in the console, and when another snippet still runs. So a snippet can't start another one.

`app.snippetStore.saveSnippet(name, {code, categories: [], frontendVersion: app.frontendVersion, snippetVersion: 1})` saves it in the menu, and replaces one with the same name. Ask the user before you replace a snippet of theirs.

A link can run a saved snippet: `?snippet=name&snippet_channel=5` gives `parameters.channel` as the number 5. Use `snippetArgs` for a whole JSON object. CARTA asks the user first. It reads the link only when the page loads, so a link can't change anything in a CARTA that is already open. To give a snippet that is running other parameters, or to switch it off, the user runs it in the browser console: `app.snippetStore.executeSnippetByName(name, {off: true})`. The Snippets menu always runs it without parameters. Say so when a user asks for a link like that. Anyone can make such a link, so check the parameters, and never pass them to `eval` or `innerHTML`.

## Good practice

- Make a snippet safe to run twice. Fixed IDs for hooks, widgets and dialogs replace the earlier ones, and new IDs pile up. For work that should happen only once, check `app.hooks.has(id)` first.
- Only remove what the snippet made, with `app.hooks.delete(id)` and `app.ui.unregister(id)`. `app.hooks.clear()` and `app.ui.clear()` also remove those of other snippets.
- Don't wait in a loop. It keeps other snippets from running, so set a hook and let the snippet finish.
- Check for no open image, and for an image without channels or polarizations.
- Don't close images, delete regions or change preferences unless the user asked for that.
- Hooks, widgets and dialogs are gone after a reload, and saved layouts and workspaces leave the widgets out. Run the snippet again to get them back.
- Run the finished snippet in CARTA and look at the result. An error in a snippet doesn't always reach the screen, so read the console as well.
