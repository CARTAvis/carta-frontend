# Changelog
All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
* Added a What's New button after an update, and an item in the Help menu.
* Added a button and a Help menu item for updates of the desktop app.
* Added a notice when a script changes the stored preferences, with the old and the new values.
* Added photometry: a widget that measures the brightness of up to ten sources in regions, in one image, in a time series or at the times of a cube, with errors. A source can be a point source, whose shape is that of the beam, or an aperture: the sum in the region without the background around it. The position is found from all images together. Nearby sources can be fitted together with a point source, and regions can be left out. The noise of the photons is counted if the gain is given. The error of the calibration can be given for all images or for single ones ([#2652](https://github.com/CARTAvis/carta-frontend/issues/2652)).
* Added light curves: a widget that shows how the brightness of the sources of the photometry widget changes with time. It shows the mean and how much the source changes compared with the errors. The vertical axis can be logarithmic, and values below the detection limit can be drawn as upper limits. Images of different frequencies or filters have their own colors, shapes and labels. Models, such as a line, a Gaussian, a flare, a supernova, a transit or a power law, can be fitted to each band or to all bands together, with errors, and compared. Periods can be searched, and the curve can be folded at one of them ([#2652](https://github.com/CARTAvis/carta-frontend/issues/2652)).
* Added the metadata of ASDF and Zarr images to the header tab, as a tree with groups that open and close.
* Added the type of Zarr and ASDF images, such as those of the Roman telescope, to the file browser.
* Added choosing the images of the time series, and reading its times, for scripts.
* Added photometry of sources in one image or at several times, and showing it in the widgets Photometry and Light Curve, for scripts.
* Added crosshairs to the shapes of point annotations: four or two lines around a source, which leave its middle open ([#3129](https://github.com/CARTAvis/carta-frontend/issues/3129)).
* Added Parquet, ECSV, CSV and IPAC catalogs. The file browser shows the format of each file.
* Added the images of a file that cannot be opened, with the reasons, to the file information of the file browser.
* Added choosing the axes of an image, going to other places on the axes that are not shown, playing them, and saving a part of them, for scripts.
* Added the position angle on the sky, from north to east, to the results of an image fit. The angle in the image is still shown.
* Added masks by value: pixels outside or inside a range count as NaN in the image and in all calculations ([#1034](https://github.com/CARTAvis/carta-frontend/issues/1034)).
* Added annulus regions and annotations. They have the outer and the inner axes of an ellipse ([#1486](https://github.com/CARTAvis/carta-frontend/issues/1486)).
* Added selectable image views export backgrounds: auto, black, white, and transparent. Auto, the default, follows the theme, and is transparent when NaN pixels are transparent. The "Transparent image background" preference is renamed "Transparent plot background", as image views now follow the export background ([#2050](https://github.com/CARTAvis/carta-frontend/issues/2050)).
* Added support for exporting image views as SVG or PDF vector graphics. The export menu has a button for each format ([#1007](https://github.com/CARTAvis/carta-frontend/issues/1007)).
* Added Astropy-style sinh and asinh image scaling options with hover previews in the scaling dropdown ([#1992](https://github.com/CARTAvis/carta-frontend/issues/1992)).
* Added colormap inversion controls for image rendering, contours, and vector overlays, including preferences and workspace support ([#2030](https://github.com/CARTAvis/carta-frontend/issues/2030)).
* Added beam area, number of beams, and pixels in beam to the Statistics widget ([#1509](https://github.com/CARTAvis/carta-frontend/issues/1509)).
* Added mirror site management with speed testing for online catalog queries ([#2588](https://github.com/CARTAvis/carta-frontend/issues/2588)).
* Added the IDIA SIMBAD mirror for online catalog queries ([#3078](https://github.com/CARTAvis/carta-frontend/issues/3078)).
* Added an option to interpret catalog overlay angular-size columns as either diameters or radii ([#2679](https://github.com/CARTAvis/carta-frontend/issues/2679)).
* Added support for loading and managing time-series datasets, sorting observations by time, and animating them with a configurable Time slider and label settings in the Animator ([#2651](https://github.com/CARTAvis/carta-frontend/issues/2651)).
* Added optional rest-frame spectral-coordinate and flux-density corrections to the Spectral Profiler ([#2464](https://github.com/CARTAvis/carta-frontend/issues/2464)).
* Added support for using string-type coordinate columns in catalog overlays, covering sexagesimal, decimal degree, decimal hour, radian, compact HHMMSS, CASA dot-separated, and Unicode angle formats, detected from the column units or from its values ([#2954](https://github.com/CARTAvis/carta-frontend/issues/2954)).
* Added support for displaying beam overlays on every channel when per-channel beam data is available, with configurable placement in image settings ([#2942](https://github.com/CARTAvis/carta-frontend/issues/2942)).
* Added support for restoring catalogs and the widget layout in workspaces ([#2950](https://github.com/CARTAvis/carta-frontend/issues/2950)).
* Added support for restoring percentile ranges from the cube histogram in workspaces ([#3013](https://github.com/CARTAvis/carta-frontend/issues/3013)).
* Added support for restoring the data and zoom of profile, histogram, statistics and Stokes analysis widgets, the spectral line query settings and results, the PV generator settings, the plotted spectral lines, and the animator and Log widget settings in workspaces ([#3015](https://github.com/CARTAvis/carta-frontend/issues/3015)).
* Added support for restoring the multi-panel grid, maximized panels, the order of floating widgets, the open dialogs and widget settings panels with their places, tabs and unapplied settings, the snippet of the Snippet dialog, and the display settings of the image view in workspaces ([#3035](https://github.com/CARTAvis/carta-frontend/issues/3035)).
* Added support for restoring rest frequencies, rest frames, beam overlays, offset coordinates, region opacity and selection, the spectral matching type, the hidden layers of a color-blended image, the cursor, the image toolbar, and the online catalog and HiPS query forms in workspaces ([#3041](https://github.com/CARTAvis/carta-frontend/issues/3041)).
* Added support for restoring moment, PV and HiPS images, and the PV preview, in workspaces ([#3037](https://github.com/CARTAvis/carta-frontend/issues/3037)).
* Added a progress dialog with Cancel and an end-of-restore report to opening a workspace, and a thumbnail of the whole app to saved workspaces ([#3038](https://github.com/CARTAvis/carta-frontend/issues/3038)).
* Added options to choose a new file for, retry or skip items that cannot be opened when opening a workspace ([#3039](https://github.com/CARTAvis/carta-frontend/issues/3039)).
* Added support for restoring the spectral profiler's fitting settings, fit result and moment generator settings with its auto spatial matching switch, and the Image Fitting settings, results, selected component and coordinates, in workspaces ([#3042](https://github.com/CARTAvis/carta-frontend/issues/3042)).
* Added support for saving the WCS overlay settings, with the number formats that the workspace showed, in workspaces ([#3043](https://github.com/CARTAvis/carta-frontend/issues/3043)).
* Added support for saving the preferences that set up new regions, images, contours and overlays in workspaces. Opening a workspace uses them for that session only, and the Preferences dialog offers to use your own preferences instead ([#3073](https://github.com/CARTAvis/carta-frontend/issues/3073)).
* Added a channel step to the channel map, to show every nth channel ([#2861](https://github.com/CARTAvis/carta-frontend/issues/2861)).
* Added support for making moment and PV images from scripts, with their status, progress and cancel ([#3073](https://github.com/CARTAvis/carta-frontend/issues/3073)).
* Added support for getting statistics, spectral profiles, spatial profiles and histograms, and for fitting images, from scripts. A script can choose the channel, the polarization and the region without changing what the widgets show ([#3104](https://github.com/CARTAvis/carta-frontend/issues/3104)).
* Added error codes and notes to the responses to scripts ([#3104](https://github.com/CARTAvis/carta-frontend/issues/3104)).
* Added waiting until everything is drawn, and reading or hiding alerts, for scripts ([#3105](https://github.com/CARTAvis/carta-frontend/issues/3105)).
* Added saving, opening, exporting, importing and deleting workspaces, and taking screenshots, for scripts ([#3104](https://github.com/CARTAvis/carta-frontend/issues/3104)).
* Added saving images, or parts of them, for scripts ([#3104](https://github.com/CARTAvis/carta-frontend/issues/3104)).
* Added searching Splatalogue for spectral lines, for scripts ([#3104](https://github.com/CARTAvis/carta-frontend/issues/3104)).
* Added smoothing and fitting profiles for scripts ([#3104](https://github.com/CARTAvis/carta-frontend/issues/3104)).
* Added PV previews for scripts ([#3104](https://github.com/CARTAvis/carta-frontend/issues/3104)).
* Added opening, drawing, styling and closing catalogs, and querying SIMBAD and VizieR, for scripts ([#3104](https://github.com/CARTAvis/carta-frontend/issues/3104)).
* Added drawing contours and vector overlays as jobs for scripts, which tell when everything is drawn ([#3104](https://github.com/CARTAvis/carta-frontend/issues/3104)).
* Added running JavaScript as a job for scripts, when code snippets are on ([#3104](https://github.com/CARTAvis/carta-frontend/issues/3104)).
* Added playing and stopping animations for scripts ([#3104](https://github.com/CARTAvis/carta-frontend/issues/3104)).
* Added listing, showing and closing widgets for scripts ([#3104](https://github.com/CARTAvis/carta-frontend/issues/3104)).
* Added changing settings of the WCS overlay and styles of a region for scripts in one call each, with the limits of the settings panel and the Region dialog ([#3104](https://github.com/CARTAvis/carta-frontend/issues/3104)).
* Added setting the channel map, the raster scaling, the spectral system and coordinate, and the offset coordinates for scripts in one call each, which refuse values that are not valid ([#3104](https://github.com/CARTAvis/carta-frontend/issues/3104)).
* Added layouts and preferences for scripts. A script cannot change the preferences that are a permission of the user ([#3104](https://github.com/CARTAvis/carta-frontend/issues/3104)).
* Added opening images of sky surveys (HiPS) for scripts ([#3104](https://github.com/CARTAvis/carta-frontend/issues/3104)).
* Added reading and selecting regions, and fitting a text annotation to its text, for scripts. Workspaces and region files are not replaced, and regions of matched images are not deleted, unless the script asks for it ([#3104](https://github.com/CARTAvis/carta-frontend/issues/3104)).
* Added a list of what changed in the session, by the user or by a script, and removing what scripts have added, for scripts ([#3104](https://github.com/CARTAvis/carta-frontend/issues/3104)).
* Added a sign at the top right while a script uses the session, with its last actions and a button that stops it, and a menu item that copies the Python code for the connection. The log shows what scripts change ([#3100](https://github.com/CARTAvis/carta-frontend/issues/3100)).
* Added saving a catalog from an online query or a script as a VOTable, on the computer of the user or on the server, with all, the filtered or the selected rows ([#2970](https://github.com/CARTAvis/carta-frontend/issues/2970)).
* Added catalogs from tables of scripts, which need no file and are saved in workspaces, and reading and selecting the rows of a catalog and opening its table and plots, for scripts ([#3104](https://github.com/CARTAvis/carta-frontend/issues/3104)).
* Added showing a profile with a fit of it in the spectral profiler, and sharing workspaces, for scripts ([#3104](https://github.com/CARTAvis/carta-frontend/issues/3104)).
* Widgets that a script opens no longer cover the image: they are docked in the largest other panel, or float over the other panels when that one is too small. A script can also move, resize and dock widgets ([#3104](https://github.com/CARTAvis/carta-frontend/issues/3104)).
* Added conversions to Jy for more intensity units in the Spectral Profiler: flux density per wavelength, such as `1E-17 erg/s/cm^2/Angstrom/spaxel`, and other spellings, such as `mJy/arcsec2` and `W/m2/Hz/sr` ([#2890](https://github.com/CARTAvis/carta-frontend/issues/2890), [#3206](https://github.com/CARTAvis/carta-frontend/issues/3206)).
* Added optional Median, Q1, Q3, Quartile (Q3-Q1), and MedAbsDevMed statistics to the Statistics widget and Spectral Profiler. Enable them in Preferences → Statistics ([#2501](https://github.com/CARTAvis/carta-frontend/issues/2501)).
* Added all colormaps of Matplotlib to the colormap menu, such as turbo and cividis, and the cyclic colormaps twilight, twilight_shifted and hsv for angles. The menu has groups and a search field, and shows the cyclic colormaps first for polarization angles. The favorite colormaps, chosen in the preferences, are at the top ([carta#247](https://github.com/CARTAvis/carta/issues/247), [#2284](https://github.com/CARTAvis/carta-frontend/issues/2284)).
* Added automatic choices of the scaling and the clip range from the noise and the peak of an image: Auto, and ZScale, which is similar to that of DS9. They are in the Render Configuration widget and, for new images, in the preferences. Clicking the active button again brings back the previous scaling and clip range ([#3218](https://github.com/CARTAvis/carta-frontend/issues/3218), [carta#49](https://github.com/CARTAvis/carta/issues/49)).
* Added a dialog for custom colormaps, which the user makes from two or three colors, names, and uses for any image. The favorites in the colormap menu can also save a colormap with its settings, such as the inversion and the number of steps ([#1590](https://github.com/CARTAvis/carta-frontend/issues/1590)).
* Added steps in the colormap of an image: 2 to 64 steps instead of a smooth colormap. Added the colormap bone to the menu ([#1590](https://github.com/CARTAvis/carta-frontend/issues/1590)).
* Added a logarithmic axis for the pixel values in the histograms of the Render Configuration and Histogram widgets. It also shows negative values ([#2809](https://github.com/CARTAvis/carta-frontend/issues/2809)).
* Added regions to the Histogram menu of the Render Configuration widget. The histogram and the clip range then come from the pixels of the region, and follow the region and the channel ([#929](https://github.com/CARTAvis/carta-frontend/issues/929)).
* Added preferences for the digits and the notation of shown values, and for more digits of coordinates ([#3176](https://github.com/CARTAvis/carta-frontend/issues/3176), [#1645](https://github.com/CARTAvis/carta-frontend/issues/1645), [carta-backend#1584](https://github.com/CARTAvis/carta-backend/issues/1584)).
* Added a switch between degrees and sexagesimal to the coordinate menu of the image toolbar. Another "WCS format" in the preferences applies at once ([carta#246](https://github.com/CARTAvis/carta/issues/246)).
* Added a colorbar to the QU scatter plot of the Stokes Analysis widget ([#1048](https://github.com/CARTAvis/carta-frontend/issues/1048)).
* Added restoring the last session. CARTA keeps a copy of the session in the browser, and offers it when CARTA opens again. A page that is loaded again starts empty and shows a notice that brings the session back. The menu item File > Recently Closed lists the sessions of closed windows, and opens one again ([#3215](https://github.com/CARTAvis/carta-frontend/issues/3215), [carta#130](https://github.com/CARTAvis/carta/issues/130)).
* Added a scale bar to the image view, with an automatic or fixed angular or physical length. It is also drawn in exported images, saved in workspaces, and available to scripts ([#3127](https://github.com/CARTAvis/carta-frontend/issues/3127)).
* Added dragging the beam and the scale bar in the image view, and a corner setting for the beam ([#3127](https://github.com/CARTAvis/carta-frontend/issues/3127)).
* Added color blending to the channel map. Each panel shows all layers, and spectrally matched layers show their nearest channel ([#2944](https://github.com/CARTAvis/carta-frontend/issues/2944)).
* Added contours and vector overlays to the channel map, also those of spatially matched images. Spectrally matched images show their nearest channel, and other images the same channel in all panels ([#2936](https://github.com/CARTAvis/carta-frontend/issues/2936), [#2937](https://github.com/CARTAvis/carta-frontend/issues/2937)).
* Added a notice when contours or vectors are not drawn, such as a contour level with too many points. Before, the reason was only in the Log widget.
* Added support for saving the channel map in workspaces: whether it is shown, its grid, channels and labels ([#3036](https://github.com/CARTAvis/carta-frontend/issues/3036)).
* Added the times of images with a time axis to the Animator: a slider for the times of one image, and the times as elements of a time series.
* Added a dialog that chooses which axes of a file are shown and which one is stepped through. The other axes get a slider in the Animator, and can be played there.

### Fixed
* Fixed exports of scripts with missing tiles and no warning when an image is moved, closed or loses its connection during them.
* Fixed matched images no longer following the channel and the color range of their reference after "Set as all references" on an image that is already their reference.
* Fixed images that are opened while the overlay shows image coordinates having wrong sizes on the sky: the beam, the scale bar, the sizes of regions and the units per beam and per pixel.
* Fixed PV and UV images, and cubes with a sky axis as their channels, showing world coordinates on their axes and under the cursor while the overlay shows image coordinates. It works also without a sky image, and the numbers of images whose pixels are not square are now pixels.
* Fixed the title of the right ascension, for a cube with the declination as its channels, and the Cursor Info widget, for PV images and such cubes, naming the chosen sky system although the image does not use it.
* Fixed a beam that belongs to one channel only being shown and used for all channels.
* Fixed the compass annotation disappearing while the overlay shows image coordinates, and its east arrow being too short at high declinations.
* Fixed the search for an object in the online catalog query giving a wrong center while the overlay shows image coordinates.
* Fixed ruler annotations showing a number without a unit when the first axis has the format D:M:S.
* Fixed the page freezing when the clip range is so small that it has only a few numbers in it.
* Fixed images that stayed in part empty, or with coarse pixels, until the view was moved: after a new mask, after the stop of an animation, in the channel map, and when some tiles of a channel cannot be read.
* Fixed scripts reading or changing the wrong thing when something else happens at the same time: another script, a change of the user, or an image that still loads. Each action is one step now, and the ID of a closed region or catalog is not used again.
* Fixed the view keeping the size of an export, and the alerts staying hidden, when a script stops or is lost.
* Fixed removing what scripts have added also removing regions, contours or vectors that the user has changed meanwhile.
* Fixed large integers in the tables of scripts losing digits, and missing texts becoming empty, when a column has missing values.
* Fixed the contours of a channel map never being finished for an image that has none of its channels.
* Fixed results of old pixels being shown as those of a new mask, polarization or time: the value under the cursor, the median, the histogram and the clip range.
* Fixed the clip range staying unfinished when the clip region has no pixels, when a channel cannot be read, or when the same rule is chosen again.
* Fixed images that are matched by channel standing still while the other image is played.
* Fixed exported profiles, histograms, statistics and fit logs not telling the masks, and the places on other axes, that were used. The log of an image fit also gives the region as it was when the fit began.
* Fixed the clip range of matched images changing when one of them goes to another polarization.
* Fixed the channel map being slow to open on matched images with many channels.
* Fixed the session after a lost connection: a mask that is chosen while the images are restored is kept, moment images are made with the same mask as before, images get the beam of their time, and an animation starts only when its images are there.
* Fixed the question before a file is overwritten. It names the file, and the answer is for this file, also if the name in the field has changed since.
* Fixed a workspace being replaced without a question when another window has saved one with the same name.
* Fixed the last session closing an image that a script has just opened. CARTA also tells when a session is gone, and when the browser has no room to keep a copy of it.
* Fixed large online catalogs being given up after 30 seconds while they were still loading.
* Fixed images staying blank without a message when the browser stops the graphics of the page. CARTA asks to load the page again.
* Fixed the region of the moment generator changing to Active when the image is matched or unmatched.
* Fixed the fit of a zoomed and smoothed spectral profile, which used other samples than the plotted ones. The fit columns of an exported profile with Binning or Decimation were empty.
* Fixed polarization files that could be merged before all of them were read. They keep the order of the selection, and the dialog names the files that cannot be read.
* Fixed regions getting lost when an image is matched or unmatched, if they were made at the same moment, such as by an import. Lines and polylines also keep the width that their spatial profiles use.
* Fixed the mean and RMS of smoothed spatial profiles along lines, which counted values outside the shown range. A profile without values shows N/A instead of 0, and an exported profile no longer has a pixel past the edge of the image.
* Fixed the filter of the shifted frequency in the spectral line query, which was not applied again after the change between velocity and redshift.
* Fixed exported profiles with a fit, which had a column name without values when the residual was hidden. The export of long profiles is also much faster.
* Fixed exported PNG files of smoothed profiles, which had no lines of the mean and RMS.
* Fixed exported images that could miss the new contours or vectors of a matched image on another page.
* Fixed the memory that exported plots kept until the page was closed.
* Fixed the missing line breaks in text copied from the header, and the box around a short list of the file information, which was lower than that around a long one.
* Fixed the First, Last and Play buttons of the Animator, which could go back to an earlier choice when two channels or polarizations were chosen quickly before.
* Fixed the Query button of the spectral line query, which was out of view in a narrow window.
* Fixed thin lines between the tiles of an image at some zoom levels.
* Fixed images, PV previews and overlays with a color map staying blank or black when the color maps load after them.
* Fixed files that are chosen right after the file browser opens losing their selection.
* Fixed the histogram, the clip range and the profiles of the previous channel staying in the channel map, when the tiles of the new channel come before it is asked for.
* Fixed catalog sources that disappear in Firefox and Safari when their minor size has no value.
* Fixed the ends of some contours fading out.
* Fixed the errors of integrated intensities of absorption lines being negative in spectral line fits.
* Fixed the image changing at an uneven rate while the channel slider is dragged, sometimes twice in a short time.
* Fixed the colors of a channel map changing shortly after a new page is shown.
* Fixed the Image View Settings scrolling the tabs and the settings together. The window is also high enough now to show all tabs.
* Fixed the state of the connection and the notices at the top right leaving a narrow window. The toolbar scrolls sideways instead, and fades out where more tools are hidden.
* Fixed regions being removed when matching to a reference image that cannot show them. They are kept, with a message, and come back when the matching stops.
* Fixed the results of an image fit pairing sizes in arcsec with the wrong ones in pixels. For images with non-square pixels, the values in the image are listed apart.
* Fixed the page freezing on wide-field images when the tolerance of the WCS overlay is below 0.5%, and changes of the tolerance not being drawn at once ([#451](https://github.com/CARTAvis/carta-frontend/issues/451)).
* Fixed images more than 90° apart on the sky being matched with a wrong position and scale, and regions being distorted or getting a wrong position on such images ([#3106](https://github.com/CARTAvis/carta-frontend/issues/3106)).
* Fixed the value under the cursor staying that of the previous channel while a region with an area is selected.
* Fixed paths of Windows, such as `C:\data\a.fits`, that are typed into the file browser or given in the address of the page.
* Fixed wrong values: the conversion to K with a velocity axis in km/s and other intensity units ([#3264](https://github.com/CARTAvis/carta-frontend/issues/3264)), a velocity without a rest frequency and other spectral texts ([#3263](https://github.com/CARTAvis/carta-frontend/issues/3263)), Savitzky-Golay smoothing of higher orders ([#3272](https://github.com/CARTAvis/carta-frontend/issues/3272)), and the value under a frozen cursor after matching ([#3262](https://github.com/CARTAvis/carta-frontend/issues/3262)).
* Fixed numeric inputs that kept showing a value that is not used ([#3259](https://github.com/CARTAvis/carta-frontend/issues/3259)).
* Fixed the PV generator ([#3258](https://github.com/CARTAvis/carta-frontend/issues/3258)), the moment generator ([#3260](https://github.com/CARTAvis/carta-frontend/issues/3260)), the histogram bounds ([#3257](https://github.com/CARTAvis/carta-frontend/issues/3257)), image fitting with locked values ([#3268](https://github.com/CARTAvis/carta-frontend/issues/3268)), and the buttons and dates of the animator ([#3271](https://github.com/CARTAvis/carta-frontend/issues/3271)).
* Fixed the view after unmatching images with different pixel sizes ([#3262](https://github.com/CARTAvis/carta-frontend/issues/3262)), drawing regions from annotations and world coordinates in rotated images ([#3266](https://github.com/CARTAvis/carta-frontend/issues/3266)), sorting and filtering of catalogs ([#3267](https://github.com/CARTAvis/carta-frontend/issues/3267)), the names and lines of exported plots ([#3269](https://github.com/CARTAvis/carta-frontend/issues/3269)), and the file browser ([#3270](https://github.com/CARTAvis/carta-frontend/issues/3270)).
* Fixed the center of VizieR queries for FK5 images with another equinox than J2000.0, which was sent in the equinox of the image.
* Fixed queries of SIMBAD and VizieR when a mirror does not work: CARTA tries other mirrors by itself, and tells which one it uses.
* Fixed the endless wait for spectral lines when Splatalogue does not answer. It stops after 60 seconds.
* Fixed the direction of the beam in the image view when the image is rotated or flipped, such as an image that is matched to another one.
* Fixed icons that were drawn with a font for a moment, or for up to 20 seconds, after CARTA was opened.
* Fixed a radio velocity that was shown for position-velocity images without a rest frequency. Such images show their own spectral coordinate, for example the wavelength of a spectrum along a slit.
* Fixed icons of the main toolbar and the image toolbar that stood between two pixels and looked blurred at times.
* Fixed color blending adding the NaN color of a layer to the other layers. The NaN color is shown only where no visible layer has a value.
* Fixed the size on the sky of an image fit and of ellipses for pixels that are not square.
* Fixed the regions of an image fit losing their angle when the pixels are not square. They are polygons then.
* Fixed the frequencies of images with a time axis before the frequency axis.
* Fixed the message when an image without sky coordinates cannot be matched. It names the image now.
* Fixed vectors of matched images with different pixel sizes, which were thicker in one panel than in the other.
* Fixed the channel map when it is turned on during playback. The playback stops now. Before, it could not be stopped, moved the map, and most panels were drawn only when it came to their channels.
* Fixed whole numbers above 2^53 in catalogs, such as the source IDs of Gaia. The table shows them with all digits, and a filter finds the exact number ([#3224](https://github.com/CARTAvis/carta-frontend/issues/3224)).
* Fixed images with a large offset losing their structure at the default compression quality, such as velocity maps in m/s ([carta-backend#1447](https://github.com/CARTAvis/carta-backend/issues/1447)).
* Fixed catalog sources getting the same color, size or orientation when the values of the column are large and differ little, such as dates.
* Fixed values of images with 64-bit pixels losing digits in the cursor information, profiles and statistics. The cursor information and the profilers show more digits when the values differ little.
* Fixed the RMS in the spatial and spectral profilers being wrong for large values that differ little, such as dates.
* Fixed the list of HiPS surveys being empty ([#3136](https://github.com/CARTAvis/carta-frontend/issues/3136)).
* Fixed the mask of moment images being inaccurate when the factor of the intensity unit differs between channels ([#3219](https://github.com/CARTAvis/carta-frontend/issues/3219)).
* Fixed gaps in closed contours ([#3145](https://github.com/CARTAvis/carta-frontend/issues/3145)).
* Fixed bright seams inside the blocks and lines of vector overlays ([#3143](https://github.com/CARTAvis/carta-frontend/issues/3143)).
* Fixed an export of an image view that is too large for the browser giving an empty image without a message ([#3109](https://github.com/CARTAvis/carta-frontend/issues/3109)).
* Fixed the Region List showing world coordinates when the overlay shows image coordinates ([#3087](https://github.com/CARTAvis/carta-frontend/issues/3087)).
* Fixed the channel range of moment and PV images, and the channel after a click in the Spectral Profiler, being wrong for velocity cubes after the rest frequency is changed ([#3147](https://github.com/CARTAvis/carta-frontend/issues/3147)).
* Fixed spectra of matched images being hidden in the Spectral Profiler when the images have the same unit, but one that CARTA cannot convert, or no unit. When spectra cannot be shown together, the Spectral Profiler says why ([#2253](https://github.com/CARTAvis/carta-frontend/issues/2253)).
* Fixed the hotkey for exporting an image, Option + E, doing nothing on macOS ([#2968](https://github.com/CARTAvis/carta-frontend/issues/2968)).
* Fixed the notification of a new release leaving out a new stable release when a newer beta release is out ([#2718](https://github.com/CARTAvis/carta-frontend/issues/2718)).
* Fixed the image of an address not opening after the login when its file name has some special characters, such as ~ ([#1862](https://github.com/CARTAvis/carta-frontend/issues/1862)).
* Fixed exported images showing the control points of a selected region ([carta#194](https://github.com/CARTAvis/carta/issues/194)).
* Fixed regions on images without coordinates not being rotatable, and losing their rotation when they are imported.
* Fixed the message when images cannot be matched spatially, which did not say that the pixels of an image are not square ([carta#160](https://github.com/CARTAvis/carta/issues/160), [carta#170](https://github.com/CARTAvis/carta/issues/170) and [carta#212](https://github.com/CARTAvis/carta/issues/212)).
* Fixed catalog sources without a size being drawn on Windows.
* Fixed the regions, channel, masks, value ranges and other settings of an image being put on another image that has its name now, when a workspace is opened. They are left out if the size, the coordinates or the unit is another one, and the report says so. It also says when a file was written again.
* Fixed an image showing nothing when a workspace is opened with a computed polarization that the image does not have.
* Fixed masks and places on other axes of HiPS and generated images, and those that a PV preview was made with, not coming back when a workspace is opened.
* Fixed a PV preview along a polyline not coming back when a workspace is opened.
* Fixed photometry losing the regions of images that are not active, and its settings if its widgets were closed, when a workspace is opened.
* Fixed a workspace, layout or snippet that could not be saved under a name that differs from another one only in upper and lower case, and show why the server refuses a save.
* Fixed a layout or a snippet being replaced without a question when another window has saved one with the same name, and a workspace when it is saved before sharing.
* Fixed the preferences that the browser keeps never being saved again after they could not be read.
* Fixed an image or a catalog of a workspace staying open without its settings when another one has the same ID.
* Fixed the last session being restored at each start when it ends the program or cannot be opened completely. CARTA asks first now. It does not offer a session again that was refused, or a session of a server with other files, and says what the copy of the session does not have.
* Fixed the last changes not being in the copy of the session when the page closed while an older copy was being saved.
* Fixed a layout not being saved with a PV generator, a PV preview or a channel map control open, or with a floating widget at the left or top edge of the window.
* Fixed the whole layout of a workspace being lost when one of its settings is not valid. Saving now names the setting, and opening leaves out only that setting.
* Fixed a custom color of a workspace that is not a color becoming black. It is left out now.
* Fixed the channel map going back to an earlier channel when the user moved on within half a second.
* Fixed isolated samples disappearing between missing values in step and line plots ([#2623](https://github.com/CARTAvis/carta-frontend/issues/2623)).
* Fixed catalog overlay sources with NaN sizes still being plotted in angular size mode ([#2967](https://github.com/CARTAvis/carta-frontend/issues/2967)).
* Fixed dashed contours having longer or shorter dashes in 200% and 400% image exports than on the screen ([#3152](https://github.com/CARTAvis/carta-frontend/issues/3152)).
* Fixed the top WCS axis of the Spatial Profiler sometimes labelling every tick, so the labels ran together ([#3123](https://github.com/CARTAvis/carta-frontend/issues/3123)).
* Fixed slow animation playback while the Spectral Profiler shows a profile with many channels ([#3093](https://github.com/CARTAvis/carta-frontend/issues/3093)).
* Fixed repeated adjacent velocity slices appearing periodically in PV preview images ([#2562](https://github.com/CARTAvis/carta-frontend/issues/2562)).
* Fixed the Contour dialog staying unlocked from the active image after opening a workspace in which it followed the active image ([#3035](https://github.com/CARTAvis/carta-frontend/issues/3035)).
* Fixed an image opened after all images were closed with a PV preview in front having no world coordinates, such as when a workspace is opened ([#3037](https://github.com/CARTAvis/carta-frontend/issues/3037)).
* Fixed a popped-out image viewer going back to the main window when an image is opened from the file browser with dynamic layout on. The layout now stays as it is while a widget is popped out ([#3185](https://github.com/CARTAvis/carta-frontend/issues/3185)).
* Fixed the backend sometimes crashing when all images are closed while an image is spatially matched, such as when a workspace is opened ([#3037](https://github.com/CARTAvis/carta-frontend/issues/3037)).
* Fixed opening a workspace whose contour, vector overlay or color blending settings leave out a value stopping partway, and a refused layer of a color-blended image giving its alpha to another layer ([#3038](https://github.com/CARTAvis/carta-frontend/issues/3038)).
* Fixed Enter in an empty image arithmetic field closing the open images ([#3187](https://github.com/CARTAvis/carta-frontend/pull/3187)).
* Fixed saving an image ignoring the chosen channel range when one of its limits is zero ([#3187](https://github.com/CARTAvis/carta-frontend/pull/3187)).
* Fixed the polarization choice for saving an image carrying over to another image, where it meant other polarizations ([#3187](https://github.com/CARTAvis/carta-frontend/pull/3187)).
* Fixed the remaining files of a URL not being opened after one of them fails ([#3187](https://github.com/CARTAvis/carta-frontend/pull/3187)).
* Fixed the polarization not being recognized in file names with digits after it, such as `cube_Q_1.fits`, when combining images ([#3187](https://github.com/CARTAvis/carta-frontend/pull/3187)).
* Fixed the dialog that combines polarizations treating the HDUs of one file as the same file, and accepting an empty selection ([#3187](https://github.com/CARTAvis/carta-frontend/pull/3187)).
* Fixed the file browser showing the error of a previously selected file, and keeping the filter of the previous folder ([#3187](https://github.com/CARTAvis/carta-frontend/pull/3187)).
* Fixed the file browser losing a filter that is typed while it opens ([#3187](https://github.com/CARTAvis/carta-frontend/pull/3187)).
* Fixed a workspace being saved without a moment, PV or fitting image that was still being made ([#3073](https://github.com/CARTAvis/carta-frontend/issues/3073)).
* Fixed vector overlay lines keeping one length after the overlay changes from angle only to angle and intensity, and the automatic intensity range no longer following new data, also after clicking into its Min or Max without editing it ([#2930](https://github.com/CARTAvis/carta-frontend/issues/2930)).
* Fixed Enter confirming a prompt when its Cancel button has the focus ([#3188](https://github.com/CARTAvis/carta-frontend/pull/3188)).
* Fixed the Share Workspace dialog not letting the user try again after a link request fails ([#3188](https://github.com/CARTAvis/carta-frontend/pull/3188)).
* Fixed cancelling the overwrite of a snippet changing which snippet is the current one ([#3188](https://github.com/CARTAvis/carta-frontend/pull/3188)).
* Fixed a snippet disappearing from the menu when the server fails to delete it ([#3188](https://github.com/CARTAvis/carta-frontend/pull/3188)).
* Fixed a snippet and a snippet folder with the same name not both showing in the menu ([#3188](https://github.com/CARTAvis/carta-frontend/pull/3188)).
* Fixed a layout being replaced without asking when the new name has extra spaces ([#3188](https://github.com/CARTAvis/carta-frontend/pull/3188)).
* Fixed the startup layout being reset when its deletion is cancelled ([#3188](https://github.com/CARTAvis/carta-frontend/pull/3188)).
* Fixed the startup layout being lost when that layout is renamed ([#3188](https://github.com/CARTAvis/carta-frontend/pull/3188)).
* Fixed the startup layout being reset when the layouts cannot be loaded ([#3188](https://github.com/CARTAvis/carta-frontend/pull/3188)).
* Fixed the workspace dialog loading thumbnails from addresses outside the workspace ([#3188](https://github.com/CARTAvis/carta-frontend/pull/3188)).
* Fixed regions and annotations without a name getting other numbers, such as "Region 3" becoming "Region 2", when a workspace is opened ([#3073](https://github.com/CARTAvis/carta-frontend/issues/3073)).
* Fixed a ruler made by a click having a P.A. of NaN, which kept the workspace from being saved ([#3073](https://github.com/CARTAvis/carta-frontend/issues/3073)).
* Fixed range filters in tables including other limits than the backend does: `1..3` leaves out the limits and `1...3` includes them ([#3189](https://github.com/CARTAvis/carta-frontend/pull/3189)).
* Fixed sorting a table column with missing values leaving its numbers out of order ([#3189](https://github.com/CARTAvis/carta-frontend/pull/3189)).
* Fixed numeric table filters misreading scientific notation, such as `>1e5` ([#3189](https://github.com/CARTAvis/carta-frontend/pull/3189)).
* Fixed numeric catalog filters keeping rows with missing values ([#3189](https://github.com/CARTAvis/carta-frontend/pull/3189)).
* Fixed the zoom becoming unusable after selecting catalog sources at the same position ([#3189](https://github.com/CARTAvis/carta-frontend/pull/3189)).
* Fixed the default radius of an online catalog query being too large for an image across RA 0 ([#3189](https://github.com/CARTAvis/carta-frontend/pull/3189)).
* Fixed saving a layout or snippet that the server refuses: the alert now says why, and a layout that was not saved no longer shows in the list ([#3073](https://github.com/CARTAvis/carta-frontend/issues/3073)).
* Fixed the cursor information in the image view and the Cursor Info widget keeping the old coordinates after the coordinate system or number format changed, until the cursor moved ([#3073](https://github.com/CARTAvis/carta-frontend/issues/3073)).
* Fixed a complex image not opening again when a session resumes ([#3193](https://github.com/CARTAvis/carta-frontend/pull/3193)).
* Fixed the vector overlay of the first image no longer updating after a session resumes ([#3193](https://github.com/CARTAvis/carta-frontend/pull/3193)).
* Fixed an image keeping its old channel after the channel changes while the image is out of view ([#3193](https://github.com/CARTAvis/carta-frontend/pull/3193)).
* Fixed an animation starting again when it is stopped before the backend answers ([#3193](https://github.com/CARTAvis/carta-frontend/pull/3193)).
* Fixed a delayed channel change being applied to another image in the channel map ([#3193](https://github.com/CARTAvis/carta-frontend/pull/3193)).
* Fixed the progress dialog staying open when a session cannot resume. The app now offers to try again ([#3193](https://github.com/CARTAvis/carta-frontend/pull/3193)).
* Fixed workspace saving and deleting, and region exports, being offered in read-only mode ([#3084](https://github.com/CARTAvis/carta-frontend/issues/3084)).
* Fixed preferences, layouts, snippets and workspaces not being loaded or saved when the server does not store them, such as a backend run with `no_database`. They are now kept in the browser ([#3099](https://github.com/CARTAvis/carta-frontend/issues/3099)).
* Fixed Gaussian and Hanning smoothing writing outside the memory of the profile when the window is wider than the profile ([#3194](https://github.com/CARTAvis/carta-frontend/pull/3194)).
* Fixed Savitzky-Golay smoothing writing outside its window memory with an even kernel size ([#3194](https://github.com/CARTAvis/carta-frontend/pull/3194)).
* Fixed memory use growing each time the transformation of a matched image is made ([#3194](https://github.com/CARTAvis/carta-frontend/pull/3194)).
* Fixed tiles failing to decompress after a large tile makes the memory of a worker grow ([#3194](https://github.com/CARTAvis/carta-frontend/pull/3194)).
* Fixed the streaming indicator staying on after a workspace with images on other channels is opened ([#3086](https://github.com/CARTAvis/carta-frontend/issues/3086)).
* Fixed an image opened after closing an image with a ruler annotation being shown without world coordinates ([#3081](https://github.com/CARTAvis/carta-frontend/issues/3081)).
* Fixed the reference image shifting or disappearing when loading multiple images with automatic spatial matching ([#2398](https://github.com/CARTAvis/carta-frontend/issues/2398)).
* Fixed SIMBAD object links ignoring the selected SIMBAD mirror and breaking on names with "+" ([#3078](https://github.com/CARTAvis/carta-frontend/issues/3078)).
* Fixed the catalog overlay colormap preview not reflecting the selected inversion direction ([#2030](https://github.com/CARTAvis/carta-frontend/issues/2030)).
* Fixed regions shifting horizontally when resizing the image viewer for images with non-square pixels ([#2638](https://github.com/CARTAvis/carta-frontend/issues/2638)).
* Fixed image animation ignoring the selected playback mode in the Animator widget ([#2855](https://github.com/CARTAvis/carta-frontend/issues/2855)).
* Fixed sliders selecting incorrect values after their widgets are resized ([#2875](https://github.com/CARTAvis/carta-frontend/issues/2875)).
* Fixed regions shifting or disappearing when resizing the viewer with a position–velocity image open ([#3197](https://github.com/CARTAvis/carta-frontend/issues/3197)).
* Fixed the image viewer cursor info bar displaying image coordinates as negative zero, e.g. "(-0, -0)" ([#2910](https://github.com/CARTAvis/carta-frontend/issues/2910)).
* Fixed zooming the Stokes analysis scatter plot not graying out the out-of-range parts of the profile plots ([#2847](https://github.com/CARTAvis/carta-frontend/issues/2847)).
* Fixed the coordinate system and number formats being cleared for all images when an image without world coordinates opens ([#3108](https://github.com/CARTAvis/carta-frontend/issues/3108)).
* Fixed opening an image setting the color, grid, labels and colorbar of the WCS overlay back to the preferences ([#3126](https://github.com/CARTAvis/carta-frontend/issues/3126)).
* Fixed the file browser Size column sorting files by the leading digit instead of the numerical size ([#2859](https://github.com/CARTAvis/carta-frontend/issues/2859)).
* Fixed persistent scrollbars in the region list and catalog scatter plot, and fixed the catalog plot widget toolbar being clipped without a scrollbar when the widget is too narrow ([#2848](https://github.com/CARTAvis/carta-frontend/issues/2848)).
* Fixed Chromium logging two permissions policy errors each time CARTA starts ([#3160](https://github.com/CARTAvis/carta-frontend/issues/3160)).
* Fixed incorrect color mapping in the Stokes QU scatter plot after applying data smoothing ([#2851](https://github.com/CARTAvis/carta-frontend/issues/2851)).
* Fixed workspaces failing to load images from a non-zeroth HDU with "does not exist" ([#2934](https://github.com/CARTAvis/carta-frontend/issues/2934)).
* Fixed a text annotation moving away when a corner is entered in world coordinates in the region dialog.
* Fixed the region dialog accepting a zero or negative compass length, which was then not saved in exported regions.
* Fixed "Set rest frequency" in the Image List selecting another image when a color-blended image is above it.
* Fixed incorrect color, size, and orientation mapping of catalog overlay sources after replotting with a new column filter ([#2849](https://github.com/CARTAvis/carta-frontend/issues/2849)).
* Fixed catalog overlay sources with a latitude beyond a pole being plotted at an arbitrary position instead of being dropped ([#2954](https://github.com/CARTAvis/carta-frontend/issues/2954)).
* Fixed the colorbar showing "undefined" as the unit when hovering over the colorbar of an image without a unit.
* Fixed the missing ticks of a histogram with a log scale when it is zoomed in below 1.
* Fixed the memory of the graphics card growing while a PV preview redraws.
* Fixed lost telemetry entries when several are added at the same time or during a submission.
* Fixed numeric catalog coordinate columns that declare hour or radian units being plotted as though their values were degrees ([#2954](https://github.com/CARTAvis/carta-frontend/issues/2954)).
* Fixed a catalog's `COOSYS` declaration being misread when plotting its overlay: the standard VOTable ecliptic systems (`ecl_FK5`, `ecl_FK4`) were read as equatorial, and the declared equinox and epoch were ignored ([#2954](https://github.com/CARTAvis/carta-frontend/issues/2954)).
* Fixed catalog row highlights sometimes updating only after scrolling ([#2737](https://github.com/CARTAvis/carta-frontend/issues/2737)).
* Fixed the missing mean/RMS marker in the Histogram widget when the setting is enabled, and the marker being drawn in the wrong orientation in the exported PNG of histogram plots ([#2963](https://github.com/CARTAvis/carta-frontend/issues/2963)).
* Fixed missing spectral coordinate conversions for images with a non-linear spectral axis such as `WAVE-LOG` in SDSS MaNGA cubes ([#2890](https://github.com/CARTAvis/carta-frontend/issues/2890)).
* Fixed the Dynamic Layout dropdowns showing `Initial Layout` after a layout is saved or renamed, or after a change to `Initial Layout` is canceled ([#3151](https://github.com/CARTAvis/carta-frontend/issues/3151)).
* Fixed the streaming indicator staying on, and scripted exports timing out, after closing an image whose tiles had not all arrived ([#3125](https://github.com/CARTAvis/carta-frontend/issues/3125)).
* Fixed the missing world-coordinate region definition in the header of the histogram TSV export, and the `Invalid` region line written by the region-based TSV exports in IMG display mode, which now give the world definition in the image's own coordinate system; region coordinates in the degrees format are now marked with `deg` ([#2981](https://github.com/CARTAvis/carta-frontend/issues/2981)).
* Fixed smoothing a zoomed range of a spectral profile giving wrong values at the edges ([#3190](https://github.com/CARTAvis/carta-frontend/pull/3190)).
* Fixed the 100% clip limit in the Render Configuration going past the maximum of the image by one histogram bin ([#3031](https://github.com/CARTAvis/carta-frontend/issues/3031)).
* Fixed profile fitting failing for spectral profiles with blank channels ([#3190](https://github.com/CARTAvis/carta-frontend/pull/3190)).
* Fixed zero being ignored as the limit of a range ([#3190](https://github.com/CARTAvis/carta-frontend/pull/3190)).
* Fixed empty bins being exported as 0.5 from a histogram on a log scale ([#3056](https://github.com/CARTAvis/carta-frontend/issues/3056)).
* Fixed the sum of squares in the Spectral Profiler not using the squared factor when its unit is converted ([#3190](https://github.com/CARTAvis/carta-frontend/pull/3190)).
* Fixed the moment generator sending the mask range in the displayed unit instead of the unit of the image ([#3190](https://github.com/CARTAvis/carta-frontend/pull/3190)).
* Fixed the 2D image fitting text exports putting the timestamp before the content name, unlike the other exports, and named all TSV, PNG and text exports with one `{file name}-{content}-{timestamp}` rule, which adds the image name to the profile fitting log ([#2984](https://github.com/CARTAvis/carta-frontend/issues/2984)).
* Fixed the misaligned column divider between the header and the rows of the Statistics widget for images with beam information ([#2979](https://github.com/CARTAvis/carta-frontend/issues/2979)).
* Fixed the export of the Statistics widget naming another polarization than the one shown ([#3192](https://github.com/CARTAvis/carta-frontend/pull/3192)).
* Fixed widgets that follow the active image using another region than the one they show ([#3192](https://github.com/CARTAvis/carta-frontend/pull/3192)).
* Fixed the profile fitting data source not showing the active image ([#3192](https://github.com/CARTAvis/carta-frontend/pull/3192)).
* Fixed the fractional polarization option of the Stokes Analysis widget following the active image instead of the image of the widget ([#3192](https://github.com/CARTAvis/carta-frontend/pull/3192)).
* Fixed the Stokes Analysis widget still requesting Stokes I after fractional polarization is turned off ([#3192](https://github.com/CARTAvis/carta-frontend/pull/3192)).
* Fixed removing a contour level after dragging removing another level ([#3192](https://github.com/CARTAvis/carta-frontend/pull/3192)).
* Fixed the Animator skipping polarizations in a narrow widget ([#3192](https://github.com/CARTAvis/carta-frontend/pull/3192)).
* Fixed the arrow keys moving a region while a control has the focus ([#3192](https://github.com/CARTAvis/carta-frontend/pull/3192)).
* Fixed closed contour views still reacting to changes ([#3192](https://github.com/CARTAvis/carta-frontend/pull/3192)).
* Fixed line profiles in the Spatial Profiler losing their polarization ([#3192](https://github.com/CARTAvis/carta-frontend/pull/3192)).
* Fixed the rest frequency panel of a color-blended image pointing at a missing image after an image is closed ([#3192](https://github.com/CARTAvis/carta-frontend/pull/3192)).
* Fixed exports of the Spatial Profiler being named after the active image instead of the image of the profile ([#3192](https://github.com/CARTAvis/carta-frontend/pull/3192)).
* Fixed the file information dialog showing search results of the previous image ([#3192](https://github.com/CARTAvis/carta-frontend/pull/3192)).
* Fixed the zoom of a Y profile stopping at the width of the image ([#3192](https://github.com/CARTAvis/carta-frontend/pull/3192)).
* Fixed the smoothed value of a Y profile being shown for another row than that of the point ([#3192](https://github.com/CARTAvis/carta-frontend/pull/3192)).
* Fixed the cursor value being that of another polarization than the one displayed ([#3192](https://github.com/CARTAvis/carta-frontend/pull/3192)).
* Fixed the cursor information naming the polarization of the active image instead of the image under the cursor ([#3192](https://github.com/CARTAvis/carta-frontend/pull/3192)).
* Fixed the missing WCS for images whose FITS header contains an entry without a keyword ([#3024](https://github.com/CARTAvis/carta-frontend/issues/3024)).
* Fixed annotation text drawn at the wrong size after switching images, and misplaced compass labels after a label or font change, and lost compass label offsets after switching images ([#3065](https://github.com/CARTAvis/carta-frontend/issues/3065)).
* Fixed wrong velocities and frequencies when a topocentric image is shown in another velocity frame, such as LSRK ([#3178](https://github.com/CARTAvis/carta-frontend/issues/3178)).
* Fixed images with an older header style and without RADESYS and EQUINOX being shown as FK4 instead of ICRS ([#3179](https://github.com/CARTAvis/carta-frontend/issues/3179)).
* Fixed spatial profiles of spatially matched images being requested at full resolution while the cursor moves in another matched image ([#3092](https://github.com/CARTAvis/carta-frontend/issues/3092)).
* Fixed scripting responses returning empty objects or index-keyed objects for maps and numeric arrays. Responses now report duplicate map keys when converting them to JSON strings. Malformed scripting paths are rejected for both synchronous and asynchronous requests ([#3103](https://github.com/CARTAvis/carta-frontend/issues/3103)).
* Fixed positions outside the sky, such as the corners of an all-sky image, being used or shown as `<bad>` by rulers, compasses, offset coordinates, online catalog queries, region properties, the Spatial Profiler axis, image fitting and spatially matched images ([#3106](https://github.com/CARTAvis/carta-frontend/issues/3106)).
* Fixed the visible switches of labels, numbers and title in the image view settings not following the toggle labels button in the image viewer ([#3112](https://github.com/CARTAvis/carta-frontend/issues/3112)).
* Fixed a world coordinate outside the image projection or one that cannot be read moving the image view or a region to a wrong position, the catalog query reporting an updated center for an object outside the image projection, and scripts getting `<bad>` or `INF` for a pixel outside the sky or a pixel that overflows ([#3106](https://github.com/CARTAvis/carta-frontend/issues/3106)).
* Fixed an image staying blurred when it is zoomed in while its first tiles are still arriving, such as when a workspace is opened ([#3210](https://github.com/CARTAvis/carta-frontend/issues/3210)).
* Fixed workspaces not restoring custom colormap colors, or the image of the Contour dialog when it does not follow the active image ([#3013](https://github.com/CARTAvis/carta-frontend/issues/3013)).
* Fixed solid regions coming back dashed when a workspace is opened ([#3041](https://github.com/CARTAvis/carta-frontend/issues/3041)).
* Fixed a layout that could not be saved being set as the dynamic layout of the data type ([#3213](https://github.com/CARTAvis/carta-frontend/pull/3213)).
* Fixed opening a workspace changing the last used folder of the file browser ([#3041](https://github.com/CARTAvis/carta-frontend/issues/3041)).
* Fixed a region that the backend refused stopping a workspace from being saved ([#3041](https://github.com/CARTAvis/carta-frontend/issues/3041)).
* Fixed regions having the wrong size and rotation after they move to another reference image ([#3191](https://github.com/CARTAvis/carta-frontend/pull/3191)).
* Fixed a stack overflow when the spatial reference changes to an image matched to the old one ([#3191](https://github.com/CARTAvis/carta-frontend/pull/3191)).
* Fixed the number format and precision settings being offered for offset coordinates, which do not use them.
* Fixed the center of offset coordinates being reset when images are matched ([#3191](https://github.com/CARTAvis/carta-frontend/pull/3191)).
* Fixed a closed image staying in the shared color scale of the matched images ([#3191](https://github.com/CARTAvis/carta-frontend/pull/3191)).
* Fixed the Contour dialog keeping a closed image as its source after all images are closed ([#3191](https://github.com/CARTAvis/carta-frontend/pull/3191)).
* Fixed a spectral matching option, Native, that did not match images. A saved preference of it now falls back to the default ([#3191](https://github.com/CARTAvis/carta-frontend/pull/3191)).
* Fixed an image continuing to be dragged after the active image changes during the drag ([#3191](https://github.com/CARTAvis/carta-frontend/pull/3191)).
* Fixed the zoom jumping when a matched image is pinched ([#3191](https://github.com/CARTAvis/carta-frontend/pull/3191)).
* Fixed the field of view for image fitting being wrong for images with unequal zoom on the two axes ([#3191](https://github.com/CARTAvis/carta-frontend/pull/3191)).
* Fixed the ellipses of an image fit being misplaced on a spatially matched image ([#3191](https://github.com/CARTAvis/carta-frontend/pull/3191)).
* Fixed the right ascension error of an image fit being too small away from the equator ([#3191](https://github.com/CARTAvis/carta-frontend/pull/3191)).
* Fixed images that were saved unmatched coming back matched when a workspace is opened with automatic WCS matching on ([#3041](https://github.com/CARTAvis/carta-frontend/issues/3041)).
* Fixed a workspace saved again after it was opened losing the channel and Stokes of an image that was not shown ([#3041](https://github.com/CARTAvis/carta-frontend/issues/3041)).
* Fixed the Gaussian smoothing of profiles being much narrower than the entered sigma. The same sigma now smooths more, and leaves more channels blank at both ends of a profile ([#3204](https://github.com/CARTAvis/carta-frontend/pull/3204)).
* Fixed workspaces putting moment, PV, HiPS and image fitting images at the end of the image list ([#3039](https://github.com/CARTAvis/carta-frontend/issues/3039)).
* Fixed online SIMBAD and VizieR queries waiting forever for a mirror that does not respond; they now stop after 60 seconds ([#3058](https://github.com/CARTAvis/carta-frontend/issues/3058)).
* Fixed images shown as a tiny dot when a link with `?file=` is opened in a background tab ([#3182](https://github.com/CARTAvis/carta-frontend/issues/3182)).
* Fixed spectral profile fitting guesses being cleared while the profile streams in or when the fitting settings open ([#3042](https://github.com/CARTAvis/carta-frontend/issues/3042)).
* Fixed the center of the cursor region in the Region List not following the cursor in a PV preview, and showed it in world coordinates for PV images and previews ([#2823](https://github.com/CARTAvis/carta-frontend/issues/2823)).
* Fixed switching the unit of the PV preview cube size limit in the Preferences dialog changing the saved limit to the smallest or largest allowed size ([#3133](https://github.com/CARTAvis/carta-frontend/issues/3133)).
* Fixed numeric inputs without step buttons, such as gamma in the render configuration and plot ranges, rounding the value to fewer decimal places when it is changed with the arrow keys ([#2852](https://github.com/CARTAvis/carta-frontend/issues/2852)).
* Fixed coordinate ticks extending outside the border of the image viewer ([#2337](https://github.com/CARTAvis/carta-frontend/issues/2337)).
* Fixed wrong wavelengths for cubes with a wavelength table (`WAVE-TAB`) that cannot be read. Only the channels are shown.
* Fixed cubes with the velocity on the first axis, such as those of the CfA CO survey, that were shown as a thin line.
* Fixed the column dividers of the Statistics widget being invisible in the dark theme, and the uneven spacing around the dividers in the moment map settings ([#2987](https://github.com/CARTAvis/carta-frontend/issues/2987)).
* Fixed the image of a popped-out image viewer not following zooming, panning and resizing while the main window is hidden, such as on another macOS desktop ([#2824](https://github.com/CARTAvis/carta-frontend/issues/2824)).
* Fixed regions and the image not following a drag in a popped-out image viewer ([#2824](https://github.com/CARTAvis/carta-frontend/issues/2824)).
* Fixed catalog plots that used only the rows that the table had loaded, 50 at first: histograms, scatter plots, their statistics and fits now use all rows, up to "Max rows" ([#3331](https://github.com/CARTAvis/carta-frontend/issues/3331)).
* Fixed the automatic color and size ranges of catalog sources, which could include rows beyond "Max rows".
* Fixed showing or hiding a catalog column, which applied filters that were typed but not applied yet, and could leave the wrong rows in the table.

### Changed
* With the coordinate system Auto, each image is shown in the system of its own file, with its equinox and number format. Before, all images changed to the system of the image that was opened last. A matched image is shown in the system of its reference image.
* A chosen system FK5, FK4 or Ecliptic always has its standard equinox: J2000.0, or B1950.0 for FK4. Before, it could be the equinox of the image that was opened last. Auto shows the equinox of the file.
* For images that the sky systems do not change, such as PV and UV images, the lists of coordinate systems offer only the coordinates of the image and pixels. The system chosen for the sky images is kept.
* Widgets, settings windows and dialogs that are too narrow for their content fade out at the side where more can be scrolled to. The lists above a plot keep their width and scroll in the same way.
* The Image List shortens long file names in the middle, and keeps the parts that differ between the images, such as the band. Its column for the name is wider.
* The lists that choose an image, such as in the widgets and the dialogs, shorten long file names in the same way.
* Made texts with a low contrast easier to read, such as the names in the file information in the dark theme and the titles of tabs.
* Changed the build: Emscripten, Docker and Singularity are not needed any more. The WebAssembly module, now written in Rust, is part of the repository.
* Changed the question of the browser before leaving CARTA: it comes only if an image is open, and not at a sign-out.
* Shown values have no exponent any more between 0.001 and 100000: `0.159476` instead of `1.59476e-1`. This is in the cursor information, the profiles and their axes, the statistics and the other widgets. Whole numbers are shown with all digits. The preference "Notation of values" brings the exponent back with "Scientific". Exported files are as before ([#3176](https://github.com/CARTAvis/carta-frontend/issues/3176)).
* Images that are matched in raster scaling have their clip range converted between units, such as from Jy/beam to K. Before, they shared the bare numbers. Images whose units have no conversion can no longer be matched in raster scaling ([carta#261](https://github.com/CARTAvis/carta/issues/261)).
* Changed the image viewer to show catalogs above contours and vector overlays, as exported images do.
* Changed the astronomical coordinate library AST to its Rust version 9.6. Ecliptic coordinates can move by up to 0.02 arcsec ([#3221](https://github.com/CARTAvis/carta-frontend/issues/3221)).
* Changed the compass label offsets to count from the default label positions, so that an offset of 0 puts a label at its default position ([#3065](https://github.com/CARTAvis/carta-frontend/issues/3065)).
* Replaced both axes zooming with independent X and Y axis zooming in PV images, PV preview, and rotated cubes ([#2408](https://github.com/CARTAvis/carta-frontend/issues/2408)).
* Migrated catalog scatter and histogram plots from Plotly to Chart.js, with WebGL scatter rendering, box/lasso selection, Shift-drag panning, and updated export behavior ([#586](https://github.com/CARTAvis/carta-frontend/issues/586)).
* Displayed statistic names instead of internal IDs in the profile fitting export ([#2983](https://github.com/CARTAvis/carta-frontend/issues/2983)).
* Disabled moment maps, PV images and previews, and image export for data with nonlinear spectral axes such as WAVE-LOG. These features will be re-enabled when nonlinear spectral axes are supported ([#2890](https://github.com/CARTAvis/carta-frontend/issues/2890)).
* Changed the naming of the Stokes Analysis TSV exports ([#2986](https://github.com/CARTAvis/carta-frontend/issues/2986)).
* Changed the Workspace dialog to check the files and catalog mirrors of a workspace before it opens, so that missing files can be located and saved to the workspace, or left out. Before a save, the dialog lists what the workspace cannot keep. Several workspaces can be deleted together, and a workspace can be saved while images are matched in image coordinates ([#3069](https://github.com/CARTAvis/carta-frontend/issues/3069)).
* Changed workspaces to restore the same field of view in an image view of another size, and to show in the Open Workspace dialog the browser window that a workspace was saved in, with a button that opens the workspace in a new window of that size ([#3071](https://github.com/CARTAvis/carta-frontend/issues/3071)).
* Rebuilt the documentation website with Rspress, which moves the Online Tutorial and the API reference to new addresses. Old addresses redirect to the new pages ([#3139](https://github.com/CARTAvis/carta-frontend/issues/3139)).
* Unified the Data source dropdowns of the contour, vector overlay and profile fitting to show images as `index: filename` ([#2309](https://github.com/CARTAvis/carta-frontend/issues/2309)).
* Changed the settings button of a widget to bring its open settings panel to the front, or to select its tab when it is docked ([#2966](https://github.com/CARTAvis/carta-frontend/issues/2966)).
* Made the first load of CARTA faster over a slow connection: the page is sent compressed.
* Made CARTA start faster over a slow connection.
* Made opening several images at once faster over a slow connection: all files are asked for together.
* Made scrolling through a catalog faster over a slow connection: the table asks for more rows at once, before its end is in view.
* Made the choice of the dynamic layout for several selected files faster over a slow connection.
* Catalog plots show how many rows they use, and follow changes of the filter, the order and "Max rows" by themselves. Exported values have the same line.
* Lowering "Max rows" of a catalog now shortens the table at once.

## [6.0.1]
* Wavelengths in m are shown in Å, µm or mm, and long intensity units are shown with superscripts, such as `×10⁻¹⁷ erg/s/cm²/Å/spaxel`.

### Fixed
* Fixed incorrect flux density values in the spectral profiler after changing the intensity unit ([#2878](https://github.com/CARTAvis/carta-frontend/issues/2878)).
* Fixed image, region, and catalog files failing to load when the initial folder is the same as the top-level folder ([#2964](https://github.com/CARTAvis/carta-frontend/issues/2964)).
* Fixed Cmd/Ctrl+C copying the selected region instead of highlighted text in widgets such as the File Header ([#2892](https://github.com/CARTAvis/carta-frontend/issues/2892)).
* Fixed backend messages being dropped when a string field contains invalid UTF-8, such as Latin-1 characters in a FITS header or non-UTF-8 file names ([#3098](https://github.com/CARTAvis/carta-frontend/issues/3098)).

## [6.0.0]

### Added
* Added quick XY/Z/R matching actions to the matching icons and a "Set as all references" action to the Image List right-click menu ([#2390](https://github.com/CARTAvis/carta-frontend/issues/2390)).
* Added support for pole-mode offset coordinates ([#2672](https://github.com/CARTAvis/carta-frontend/issues/2672)).
* Prevent creating regions in the PV preview widget ([#2816](https://github.com/CARTAvis/carta-frontend/issues/2816)).
* Added copy and paste region support ([#1960](https://github.com/CARTAvis/carta-frontend/issues/1960)).
* Added keyboard-first region editing with arrow-key region movement, fine/coarse movement modifiers, zoom-aware movement steps, and context-aware deselection/cancel behavior ([#292](https://github.com/CARTAvis/carta-frontend/issues/292)).
* Added keyboard selection and movement of region control points, including `Tab`/`Shift+Tab` point cycling and `Enter` to enter point-selection mode for supported region types.
* Added multi-region selection workflows in the image viewer, including `Cmd/Ctrl+Click` selection toggling, `Shift+Drag` box selection, grouped dragging, grouped deletion, and selection-aware region dialog opening ([#1040](https://github.com/CARTAvis/carta-frontend/issues/1040) and [#1955](https://github.com/CARTAvis/carta-frontend/issues/1955)).
* Added multi-region selection workflows in the region list, including `Cmd/Ctrl+Click`, `Shift+Click`, `Shift+Arrow`, `Cmd/Ctrl+A`, selection cycling, and selection-aware context menu actions ([#1040](https://github.com/CARTAvis/carta-frontend/issues/1040) and [#1955](https://github.com/CARTAvis/carta-frontend/issues/1955)).
* Added multi-region editing in the Region dialog for shared appearance controls, selected-region lock/unlock, hide/show, export, and delete actions [#1955](https://github.com/CARTAvis/carta-frontend/issues/1955).
* Image viewer can be popped out into a separate window ([#2003](https://github.com/CARTAvis/carta-frontend/issues/2003)).

### Fixed
* Fixed the regression that vector overlays won't update when changing style ([#2750](https://github.com/CARTAvis/carta-frontend/issues/2750)).
* Fixed a missing vertical indicator line in the spatial profile and a misplaced green box above the histogram ([#2749](https://github.com/CARTAvis/carta-frontend/issues/2749) and [#2716](https://github.com/CARTAvis/carta-frontend/issues/2716)).
* Fixed a spectral matching case affected by the default Helio rest frame setting ([#2736](https://github.com/CARTAvis/carta-frontend/issues/2736)).
* Fix the spatial profile chart that occasionally disappears when the line region is outside the image ([#2775](https://github.com/CARTAvis/carta-frontend/issues/2775)).
* Fixed spectral profiler colors not updating when switching the GUI theme ([#2801](https://github.com/CARTAvis/carta-frontend/issues/2801)).
* Fixed incorrect region properties in spectral profile TSV exports for spatially matched images with different pixel sizes ([#2804](https://github.com/CARTAvis/carta-frontend/issues/2804)).
* Fixed incorrect spectral cursor WCS information for rotated Stokes cubes after changing Stokes ([#2795](https://github.com/CARTAvis/carta-frontend/issues/2795)).
* Fixed the persistent streaming progress indicator when generating contours ([#2805](https://github.com/CARTAvis/carta-frontend/issues/2805)).
### Changed
* Changed the layout managers from GoldenLayout to FlexLayout without changing the existing layout features and behaviors ([#2729](https://github.com/CARTAvis/carta-frontend/issues/2729)).
* Reorganized the Hotkeys dialog region sections to separate general region actions, image-viewer region actions, and region-list actions.

## [6.0.0-beta.1]

### Fixed
* Disable text selection in file browser ([#2574](https://github.com/CARTAvis/carta-frontend/issues/2574)).
* Fixed an issue where the PV generator widget and progress bar did not appear when creating a new PV image while another PV image was already open ([#2349](https://github.com/CARTAvis/carta-frontend/issues/2349)).
* Fixed hotkeys of the next and previous images for macOS, resolved keyboard event conflicts between the image viewer and the dropdown menu, and unified the hotkeys dialog and adjusted the layout ([#2575](https://github.com/CARTAvis/carta-frontend/issues/2575), [#758](https://github.com/CARTAvis/carta-frontend/issues/758)).
* Fixed incorrect aspect ratio and compass size when images contained incomplete `CDELTi` and `PCi_j` information ([#2382](https://github.com/CARTAvis/carta-frontend/issues/2382), [#2399](https://github.com/CARTAvis/carta-frontend/issues/2399)).
* Fixed the failure to switch to pixel coordinates when images had non-square pixels ([#2602](https://github.com/CARTAvis/carta-frontend/issues/2602)).
* Made file header search bar move with the window ([#1459](https://github.com/CARTAvis/carta-frontend/issues/1459)).
* Fixed spectral profile widget reverting to original position or size when profile is updated ([#482](https://github.com/CARTAvis/carta-frontend/issues/482)).
* Increased the precision of the coordinate used in the query ([#1669](https://github.com/CARTAvis/carta-frontend/issues/1669)).
* Fixed an issue that caused some images to be misaligned in partially filled panels when using the multi-panel layout ([#2620](https://github.com/CARTAvis/carta-frontend/issues/2620)).
* Fixed cursor info bar not wrapping text properly when the image viewer panel is narrow ([#2621](https://github.com/CARTAvis/carta-frontend/issues/2621)).
* Removed the incorrect WCS information when in image coordinate system ([#2614](https://github.com/CARTAvis/carta-frontend/issues/2614)).
* Fixed incorrect colormap–name pairing ([#2628](https://github.com/CARTAvis/carta-frontend/issues/2628)).
* Fixed vector overlay not updating after session resume ([#2217](https://github.com/CARTAvis/carta-frontend/issues/2217)).
* Fixed the inconsistent input of vector overlay pixel averaging between the vector overlay dialog and preferences dialog ([#2612](https://github.com/CARTAvis/carta-frontend/issues/2612)).
* Improved region dragging performance after toggling the spectral profile widget several times ([#2637](https://github.com/CARTAvis/carta-frontend/issues/2637)).
### Changed
* Set the default aspect ratio to unity when images lacked valid WCS information ([#2604](https://github.com/CARTAvis/carta-frontend/issues/2604)).
* Changed to retrieve all columns instead of default columns from vizier ([#1958](https://github.com/CARTAvis/carta-frontend/issues/1958)).
* Changed offset coordinate system to use spherical geometry instead of linear geometry ([#2663](https://github.com/CARTAvis/carta-frontend/issues/2663)).
### Added
* Added automatic coordinate-column selection for catalog overlays using common equatorial, galactic, ecliptic, and pixel/image column aliases ([#2407](https://github.com/CARTAvis/carta-frontend/issues/2407)).

## [5.1.0]

### Fixed
* Fixed VizieR database query ([#2480](https://github.com/CARTAvis/carta-frontend/issues/2480)).
* Fixed a screen freeze issue that occurred when resuming a disconnected session with unfinished tasks showing a progress bar ([#2082](https://github.com/CARTAvis/carta-frontend/issues/2082)).
* Fixed incorrect angular sizes for catalog sources when size data was missing or zero ([#2609](https://github.com/CARTAvis/carta-frontend/issues/2609)).
* Fixed missing data in the newly enabled catalog columns ([#2611](https://github.com/CARTAvis/carta-frontend/issues/2611)).

## [5.0.3]

### Fixed
* Fixed flux density unit display in spectral profile for images with brightness temperature (K) ([#2572](https://github.com/CARTAvis/carta-frontend/issues/2572)).

## [5.0.2]

### Fixed
* Fixed invalid values in preferences.json cause all preferences to be reset ([#2561](https://github.com/CARTAvis/carta-frontend/issues/2561)).
### Added
* Added support for scrolling in the spectral profile dropdown menus ([#2566](https://github.com/CARTAvis/carta-frontend/issues/2566)).

## [5.0.1]

### Fixed
* Fixed an issue where the dynamic layout incorrectly requested file information for folders ([#2557](https://github.com/CARTAvis/carta-frontend/issues/2557)).

## [5.0.0]

### Fixed
* Fixed inconsistent label offsets of ruler annotations ([#2472](https://github.com/CARTAvis/carta-frontend/issues/2472)).
* Fixed the misplaced spectral line labels in the PNG export with the Retina display ([#2423](https://github.com/CARTAvis/carta-frontend/issues/2423)).
* Fixed incorrect initial position of the first loaded image ([#2486](https://github.com/CARTAvis/carta-frontend/issues/2486)).
* Fixed the crash when loading fits files without CTYPE keywords in their header ([#2481](https://github.com/CARTAvis/carta-frontend/issues/2481)).
* Fixed no WCS overlay after opening a file with a non-standard header ([#2395](https://github.com/CARTAvis/carta-frontend/issues/2395)).
* Fixed no wcs grid if filename contains comma characters ([#2386](https://github.com/CARTAvis/carta-frontend/issues/2386)).
* Fixed incorrect status in the animator widget and incorrect title in the image view widget when PV previews are active ([#2523](https://github.com/CARTAvis/carta-frontend/issues/2523), [#2524](https://github.com/CARTAvis/carta-frontend/issues/2524)).
* Fixed jumpy non-square images after widget resizing ([#2467](https://github.com/CARTAvis/carta-frontend/issues/2467)).
* Colors of multi-spectral profiles do not vary with the image selection ([#2236](https://github.com/CARTAvis/carta-frontend/issues/2236)).
* Fixed reference axes in the scatter plot of Stokes analysis ([#2531](https://github.com/CARTAvis/carta-frontend/issues/2531) and [#2532](https://github.com/CARTAvis/carta-frontend/issues/2532)).
* Fixed incorrect disabling of spectral axis convention for spatial-spectral images ([#2550](https://github.com/CARTAvis/carta-frontend/issues/2550)).
* Fixed slow response to file list by sending basic info only ([#1435](https://github.com/CARTAvis/carta-backend/issues/1435)).
### Added
* Enhanced support for modifying the render configuration and the active channel/polarization in channel map mode ([#2492](https://github.com/CARTAvis/carta-frontend/issues/2492)).
* Enable the copy function in the cursor info widget ([#2468](https://github.com/CARTAvis/carta-frontend/issues/2468)).
* Supported flux density calculations with various pixel units in the statistics widget ([#2521](https://github.com/CARTAvis/carta-frontend/issues/2521)).
* Enhanced support for displaying channel, spectral, and velocity information in channel map mode ([#2492](https://github.com/CARTAvis/carta-frontend/issues/2492)).
* Supported image export with normal, high, and highest resolution in channel map mode ([#2492](https://github.com/CARTAvis/carta-frontend/issues/2492)).
* Added support for generating initial values for multiple Gaussian image fitting ([#2095](https://github.com/CARTAvis/carta-frontend/issues/2095)).
### Changed
* The dropdown options in the z profile widget becomes scrollable with small widget width ([#1600](https://github.com/CARTAvis/carta-frontend/issues/1600)).
* When a PV preview is active, the image view shows the page with the source image instead of the first page.

## [5.0.0-beta.1c]

### Fixed
* Fixed failed to launch Carta with certain navigator.hardwareConcurrency ([#2478](https://github.com/CARTAvis/carta-frontend/pull/2478)).

## [5.0.0-beta.1b]

### Fixed
* Fixed HiPS survey list requests.
* Removed vulnerabilities.

## [5.0.0-beta.1]

### Added
* Added support for changing the depth order of floating widget and dialog on select ([#2307](https://github.com/CARTAvis/carta-frontend/pull/2307)).
* Added the raster matching setting to the preference and improved the raster matching function ([#2004](https://github.com/CARTAvis/carta-frontend/issues/2004) and [#1959](https://github.com/CARTAvis/carta-frontend/issues/1959)).
* Added support for sorting the spectral line table ([#2262](https://github.com/CARTAvis/carta-frontend/issues/2262)).
* Added additional mono-color colormaps with a customized option for the raster image ([#2300](https://github.com/CARTAvis/carta-frontend/issues/2300)).
* Added support for PV image generation using polyline ([#2302](https://github.com/CARTAvis/carta-frontend/issues/2302)).
* Added support for multi-color blending ([#1204](https://github.com/CARTAvis/carta-frontend/issues/1204)).
* Added support for showing relative coordinates in image view ([#681](https://github.com/CARTAvis/carta-frontend/issues/681)).
* Added a button for deleting all regions ([#1040](https://github.com/CARTAvis/carta-frontend/issues/1040)).
* Added support for loading remote FITS files from the hips2fits server ([#1379](https://github.com/CARTAvis/carta-backend/issues/1379)).
* Supported the customized rest frequency for the moment maps ([#2396](https://github.com/CARTAvis/carta-frontend/issues/2396)).
* Supported image coordinates for images with valid WCS headers ([#2366](https://github.com/CARTAvis/carta-frontend/issues/2366)).
* Supported plotting with unit wavelength ^ 2 in z profile and Stokes analysis widgets ([#1685](https://github.com/CARTAvis/carta-frontend/issues/1685)).
* Supported showing the coordinate system reference for RA and Dec labels in the image view panel.
* Supported showing delta x and y in distance measurement ([#2165](https://github.com/CARTAvis/carta-frontend/issues/2165)).
* Supported plotting catalog sources on image pixel size and angular size ([#1956](https://github.com/CARTAvis/carta-frontend/issues/1956)).
* Dynamic layout: automatically applying the layout which is associated with the data type ([#752](https://github.com/CARTAvis/carta-frontend/issues/752)).
* Supported channel map mode: viewing multiple channels of an image cube in the image viewer ([#1203](https://github.com/CARTAvis/carta-frontend/issues/1203)).
### Fixed
* Fixed ruler annotation matching bug ([#2242](https://github.com/CARTAvis/carta-frontend/issues/2242)).
* Fixed compass and ruler annotations update bug in the spatially matched image when changing the coordinate ([#2270](https://github.com/CARTAvis/carta-frontend/issues/2270)).
* Removed distance measurement tool render from PV preview frames ([#2267](https://github.com/CARTAvis/carta-frontend/issues/2267)).
* Improved the dragging performance of the Export Region widget when the list of region/annotation to be exported is large ([#1867](https://github.com/CARTAvis/carta-frontend/issues/1867)).
* Fixed the flashing contour rendering during animation ([#579](https://github.com/CARTAvis/carta-frontend/issues/579)).
* Fixed incorrect range values in the save image dialog with non-convertible spectral axis images by supporting native/channel options in the spectral coordinate selector for non-convertible spectral axis images ([#2225](https://github.com/CARTAvis/carta-frontend/issues/2225)).
* Fixed a bug when applying a filter to the shifted frequency column in the spectral line query widget ([#2326](https://github.com/CARTAvis/carta-frontend/issues/2326)).
* Improved the cursor interaction area in the image view widget ([#1794](https://github.com/CARTAvis/carta-frontend/issues/1794)).
* Fixed saving or opening CASA image with a trailing slash using the URL parameter or the snippets ([#1816](https://github.com/CARTAvis/carta-frontend/issues/1816) and [#1357](https://github.com/CARTAvis/carta-backend/issues/1357)).
* Fixed the incorrect coordinate system when loading or appending images after a coordinate system being specified ([#582](https://github.com/CARTAvis/carta-frontend/issues/582)).
* Upgraded blueprintjs from v3 to v5 ([#2029](https://github.com/CARTAvis/carta-frontend/issues/1395)).
* Fixed the catalog load button status after double clicking catalog files ([#2378](https://github.com/CARTAvis/carta-frontend/issues/2378)).
* Synchronized the value format in the pan and zoom tab in the image view settings widget ([#2235](https://github.com/CARTAvis/carta-frontend/issues/2235)).
* Fixed save image/export regions bug which could cause directory overwrite or deletion ([#1377](https://github.com/CARTAvis/carta-backend/issues/1377)).
* Fixed incorrect rendering of image view when moving the window to monitors with different screen resolution ([[#2285](https://github.com/CARTAvis/carta-frontend/issues/2285)]).
* Fixed the sudden jump of dragged-out marks ([#152](https://github.com/CARTAvis/carta-frontend/issues/152)).
* Fixed missing raster images when panning images to the top edge and right edge ([#948](https://github.com/CARTAvis/carta-frontend/issues/948)).
* Fixed incorrect image viewer title after changing a layout ([#2379](https://github.com/CARTAvis/carta-frontend/issues/2379)).
* Fixed the unit label of the y axis for flux density in the spectral profiles ([#2355](https://github.com/CARTAvis/carta-frontend/issues/2355)).
### Changed
* Changed the limitation of plotting up-to-10 profiles in the spectral profiler multi-profile mode to up-to-16 ([#2440](https://github.com/CARTAvis/carta-frontend/issues/2440)).
* Changed in-app help context to the online readthedocs user manual ([#2241](https://github.com/CARTAvis/carta-frontend/issues/2241)).
* Axes order of the PV diagram becomes a sticky parameter ([#2402](https://github.com/CARTAvis/carta-frontend/issues/2402)).
* Redesign the layout dialog UI ([#773](https://github.com/CARTAvis/carta-frontend/issues/773)).

## [4.1.0]

### Fixed
* Fixed the blank screen when clicking X/Y profile setting button without images opened ([#2247](https://github.com/CARTAvis/carta-frontend/issues/2247)).
* Removed unused help button for PV preview widget ([#2248](https://github.com/CARTAvis/carta-frontend/issues/2248)).
* Fixed PV preview bug where no PV preview shows up after closing a docked PV preview widget ([#2249](https://github.com/CARTAvis/carta-frontend/issues/2249)).
* Fixed the incorrect deletion of contour levels ([#2251](https://github.com/CARTAvis/carta-frontend/issues/2251)).
* Fixed bug that the frontend crashes when deleting annotations if the export window is opened ([#2278](https://github.com/CARTAvis/carta-frontend/issues/2278)).
* Fixed the performance issue when panning images ([#2291](https://github.com/CARTAvis/carta-frontend/issues/2291)).
* Fixed the crash when plotting online Vizier catalog data ([#2321](https://github.com/CARTAvis/carta-frontend/pull/2321)).
* Fixed missing vector overlays on matched images ([#2293](https://github.com/CARTAvis/carta-frontend/issues/2293)).
* Avoided showing the telemetry dialog temporarily ([#2314](https://github.com/CARTAvis/carta-frontend/issues/2314)).
* Fixed failing to match images spatially ([2252](https://github.com/CARTAvis/carta-frontend/issues/2252)).
* Fixed a bug when applying a filter to the shifted frequency column in the spectral line query widget ([#2326](https://github.com/CARTAvis/carta-frontend/issues/2326)).
* Fixed the inability to export regions and the wrong number of export regions after deleting region/annotation under the opened export dialog ([#2297](https://github.com/CARTAvis/carta-frontend/issues/2297)).
* Fixed the delayed start of the program due to telemetry server error ([#2304](https://github.com/CARTAvis/carta-frontend/issues/2304)).

## [4.0.0]

### Added
* Added a shortcut button for image annotation ([#2167](https://github.com/CARTAvis/carta-frontend/issues/2167)).
* Added support for AIPS beam images ([#2164](https://github.com/CARTAvis/carta-frontend/issues/2164)).
* Added telemetry data for spectral profile, PV, moment, and catalog creation. ([#2208](https://github.com/CARTAvis/carta-frontend/issues/2208)).
* Added an increase to the default compression ratio to 32 when the header unit of the image is km/s ([#1223](https://github.com/CARTAvis/carta-frontend/issues/1223)).
* Added a toggle in the moment generator to match generated image(s) ([#2121](https://github.com/CARTAvis/carta-frontend/issues/2121)).
* Added automatically generated documentation website.
* Added the ability to share a workspace via URL when using the frontend via the controller.
### Changed
* Changed the default title string in the image viewer ([#2168](https://github.com/CARTAvis/carta-frontend/issues/2168)).
* Modified text annotation textbox to stay the same dimension as user zoom the image ([#2162](https://github.com/CARTAvis/carta-frontend/issues/2162)).
* Disabled spell check in text input ([#2138](https://github.com/CARTAvis/carta-frontend/issues/2138)).
* Support animation playback with matched images in multi-panel view ([#1860](https://github.com/CARTAvis/carta-frontend/issues/1860)).
* Modified spectral matching type selector in Image List Settings won't affect global preferences ([#2098](https://github.com/CARTAvis/carta-frontend/issues/2098)).
* Enabled enter key to trigger filtering in the filter fields, and modified the buttons in the spectral line query widget and catalog widget ([#2046](https://github.com/CARTAvis/carta-frontend/issues/2046)).
* Switched the Splatalogue URL from test to production ([#2238](https://github.com/CARTAvis/carta-frontend/issues/2238)).
* Changed image fitting center position error unit from arcsecond to second when the format is H:M:S; added integrated flux information in the fitting result.
### Fixed
* Fixed bug where line region computation width cannot be changed in spatial profile setting widget ([#2000](https://github.com/CARTAvis/carta-frontend/issues/2000)).
* Fixed when multiple images are open, PV generator can only produce PV preview with live update for one of the images ([#2171](https://github.com/CARTAvis/carta-frontend/issues/2171)).
* Fixed incorrect beam-related and frequency-related intensity unit conversions in the spectral profiler ([#2033](https://github.com/CARTAvis/carta-frontend/issues/2033)).
* Fixed line region anchor rotation degree when the image has non-square pixels ([#1732](https://github.com/CARTAvis/carta-frontend/issues/1732)).
* Fixed the blank screen when using layout with histogram widget ([#2178](https://github.com/CARTAvis/carta-frontend/issues/2178)).
* Fixed the problem of resuming LEL images ([#1226](https://github.com/CARTAvis/carta-backend/issues/1226)).
* Fixed tsv and txt file export naming ([#1987](https://github.com/CARTAvis/carta-frontend/issues/1987)).
* Fixed the spectral line offset by correcting the redshift factor calculation ([#1327](https://github.com/CARTAvis/carta-frontend/issues/1327)).
* Fixed the alignment in workspace dialog ([#2155](https://github.com/CARTAvis/carta-frontend/issues/2155)).
* Fixed the spectral axis for images with headers in `CDi_j` format ([#2144](https://github.com/CARTAvis/carta-frontend/issues/2144)).
* Fixed spatial matching error in sub-milliarcsecond scale ([#1734](https://github.com/CARTAvis/carta-frontend/issues/1734)).
* Fixed inconsistent region coordinate format when images are spatially matched ([#2189](https://github.com/CARTAvis/carta-frontend/issues/2189)).
* Fixed the right ascension label in the image view ([#2192](https://github.com/CARTAvis/carta-frontend/issues/2192)).
* Fixed the multi-spectral-profile intensity unit conversion ([#1758](https://github.com/CARTAvis/carta-frontend/issues/1758)).
* Fixed the Jy/beam to K intensity unit conversion ([#1907](https://github.com/CARTAvis/carta-frontend/issues/1907)).
* Fixed the blinking toolbar in the image view during animating images ([#2163](https://github.com/CARTAvis/carta-frontend/issues/2163)).
* Fixed image arithmetic bug when there are square brackets in the expression ([#2220](https://github.com/CARTAvis/carta-frontend/issues/2220)).
* Fixed missing tiles and distorted tiles during and after animation. ([#1988](https://github.com/CARTAvis/carta-frontend/issues/1988)).
* Fixed the stuck of stokes animation at low frame rates ([#1293](https://github.com/CARTAvis/carta-backend/issues/1293)).

## [4.0.0-beta.1]

### Added
* Added two entries in Service sub-menu to copy the session ID and the session URL to clipboard ([#1930](https://github.com/cartavis/carta-frontend/issues/1930)).
* Added a button for NaN pixel color selection in render config widget ([#1946](https://github.com/cartavis/carta-frontend/issues/1946)).
* Added a setting dialog for the angular distance measurement ([#1201](https://github.com/cartavis/carta-frontend/issues/1201)).
* Added the functionality to show/hide and lock all regions ([#1796](https://github.com/cartavis/carta-frontend/issues/1796)).
* Added a method to auto-scrolling the selected region into the region list view ([#1797](https://github.com/CARTAvis/carta-frontend/issues/1797)).
* Added the functionality to mirror cursor position on spatially matched frame via hotkey "G" ([#1947](https://github.com/cartavis/carta-frontend/issues/1947)).
* Added support for fitting images with regions, fixed parameters, a background offset, and different solvers; added support for setting initial values in world coordinates; added support for generating model and residual images, exporting fitting result and full log, and creating regions from the results; added support for estimating progress and cancelling tasks ([#1397](https://github.com/CARTAvis/carta-frontend/issues/1397)).
* Added tooltip to the Image column for the image list and cursor info widget ([#1948](https://github.com/CARTAvis/carta-frontend/issues/1948)).
* Added additional cursor info option to spectral profile widget ([#1837](https://github.com/CARTAvis/carta-frontend/issues/1837)).
* Added a selection option in the PV generator widget to swap x and y axis, an input for spectral axis limit, and a toggle button to let users decide whether or not to keep the previously generated PV images ([#1950](https://github.com/cartavis/carta-frontend/issues/1950), [#1951](https://github.com/cartavis/carta-frontend/issues/1951), [#1952](https://github.com/cartavis/carta-frontend/issues/1952)).
* Added a toggle button to let users decide whether or not to keep the previously generated moment images ([#2054](https://github.com/CARTAvis/carta-frontend/issues/2054)).
* Added settings in the image view settings widget for panning and zooming the images ([#1176](https://github.com/CARTAvis/carta-frontend/issues/1176)).
* Added layout renaming dialog ([#458](https://github.com/CARTAvis/carta-frontend/issues/458)).
* Added supports for swapped-axes image cubes ([#1953](https://github.com/CARTAvis/carta-frontend/issues/1953)).
* Added supports for image annotations ([#267](https://github.com/CARTAvis/carta-frontend/issues/267)).
* Added the ability of changing to a new directory by entering a path ([#609](https://github.com/CARTAvis/carta-frontend/issues/609)).
* Added supports for customizing histogram calculations ([#1488](https://github.com/CARTAvis/carta-frontend/issues/1488)).
* Added pv image preview feature ([#1561](https://github.com/CARTAvis/carta-frontend/issues/1561)).
* Added support for saving and restoring workspaces ([#1272](https://github.com/CARTAvis/carta-frontend/issues/1272)). Initial support is limited to restoring open images, render/contour/overlay configs and regions.
### Fixed
* Fixed the issue of annoying text input fields ([#1906](https://github.com/CARTAvis/carta-frontend/issues/1906)).
* Fixed the issues of copying the Session URL in the macOS Electron and Linux AppImage versions ([#2102](https://github.com/CARTAvis/carta-frontend/issues/2102), [#2108](https://github.com/CARTAvis/carta-frontend/issues/2108)).
* Fixed the issue of contour levels not deleted as intended ([#2091](https://github.com/CARTAvis/carta-frontend/issues/2091)).
* Fixed issue of only enabling catalog selection button when there is a layer of catalog overlay ([#1826](https://github.com/CARTAvis/carta-frontend/issues/1826)).
* Fixed the issue of the corrupted spatial profile when cursor is moving ([#1602](https://github.com/CARTAvis/carta-frontend/issues/1602)).
* Fixed NaN pixel value in the cursor info bar of the image viewer when the image is 1x1 pixel ([#1879](https://github.com/CARTAvis/carta-frontend/issues/1879)).
* Fixed issue to show cursor info of smoothed profiles in the spatial and spectral profilers ([#1880](https://github.com/CARTAvis/carta-frontend/issues/1880), [#1938](https://github.com/CARTAvis/carta-frontend/pull/1938)).
* Fixed mean and RMS not updating when smoothing in the spatial and spectral profilers ([#1838](https://github.com/CARTAvis/carta-frontend/issues/1838)).
* Fixed limitations of the point size for catalog overlay rendering ([#1662](https://github.com/CARTAvis/carta-frontend/issues/1662) and [#1802](https://github.com/CARTAvis/carta-frontend/issues/1802)).
* Fixed the issue of updating image view mode when catalog selection button is disabled ([#1967](https://github.com/CARTAvis/carta-frontend/issues/1967)).
* Fixed the issue of stuck image viewer after changing single/multi panel mode after catalog selection ([#1989](https://github.com/CARTAvis/carta-frontend/issues/1989)).
* Fixed empty tsv file export for xy profiler ([#2021](https://github.com/CARTAvis/carta-frontend/issues/2021)).
* Fixed missing catalog overlay for single source catalog files ([#2034](https://github.com/CARTAvis/carta-frontend/issues/2034)).
* Fixed the region position offset mismatch problem after zooming to fit for spatially matched images. ([#2028](https://github.com/CARTAvis/carta-frontend/issues/2028)).
* Improved the performance of loading regions in batches ([#2040](https://github.com/CARTAvis/carta-frontend/issues/2040)).
* Fixed offset between cusorInfo and upper wcs axis in the spatial profilers ([#1319](https://github.com/CARTAvis/carta-frontend/issues/1319)).
* Fixed mismatch between cursor and image during PV image panning ([#1790](https://github.com/CARTAvis/carta-frontend/issues/1790)).
* Fixed the hanging problem for computed stokes animation ([#1238](https://github.com/CARTAvis/carta-backend/issues/1238)).
* Fixed the AST grid rendering issues in different reference systems due to missing explicit equinox in the setup ([#2106](https://github.com/CARTAvis/carta-frontend/issues/2106)).
* Fixed crash when sending spectral line queries without network connection ([#2119](https://github.com/CARTAvis/carta-frontend/issues/2119)).
### Changed
* Re-arranged the order of File menu ([#2092](https://github.com/CARTAvis/carta-frontend/issues/2092)).
* Increased the upper limit of averaging width for line/polyline spatial profiles or PV images calculations ([#1949](https://github.com/CARTAvis/carta-frontend/issues/1949)).
* Set white color or black color, based on the theme, as the background for the image view PNG export ([#2029](https://github.com/CARTAvis/carta-frontend/issues/2029)).
* Spectral line queries are migrated to Splatalogue advanced backend queries due to the upcoming deprecation of the current Splatalogue frontend queries ([#2114](https://github.com/CARTAvis/carta-frontend/issues/2114)).

## [3.0.1]

### Fixed
* Fixed issue with dashboard address ([#1991](https://github.com/CARTAvis/carta-frontend/issues/1991)).

## [3.0.0]

### Added
* Added support for image fitting with field of view ([#1397](https://github.com/CARTAvis/carta-frontend/issues/1397)).
* Size conversion in the image fitting results ([#1397](https://github.com/CARTAvis/carta-frontend/issues/1397)).
* Show a notification when there is a new CARTA release ([#1852](https://github.com/CARTAvis/carta-frontend/issues/1852)).
* Added links to the CARTA Dashboard to the splashscreen and alert dialog where appropriate ([#1874](https://github.com/CARTAvis/carta-frontend/issues/1874)).
### Changed
* Splatalogue queries are now made directly with the server, rather than proxied through the backend ([#1755](https://github.com/CARTAvis/carta-frontend/issues/1755)).
### Fixed
* Added missing vector overlay and image fitting options in the View menu ([#1848](https://github.com/CARTAvis/carta-frontend/issues/1848)).
* Hide code snippet option in the View menu when code snippet is disabled in the preferences ([#1856](https://github.com/CARTAvis/carta-frontend/issues/1856)).
* Fixed the rotation anchor offset of line regions ([#1739](https://github.com/CARTAvis/carta-frontend/issues/1739)).
* Fixed issue with exporting decimated data instead of full resolution data in spatial profiler ([#1546](https://github.com/CARTAvis/carta-frontend/issues/1546)).
* Fixed larger position errors of projected contours, catalog overlays, and vector overlays near the border ([#1843](https://github.com/CARTAvis/carta-frontend/issues/1843)).
* Fixed no updating of spatial profile after region deleting ([#1831](https://github.com/CARTAvis/carta-frontend/issues/1831), [#1855](https://github.com/CARTAvis/carta-frontend/issues/1855)).
* Fixed unable to switch channel by clicking scatter plot in stokes analysis widgets ([#1313](https://github.com/CARTAvis/carta-frontend/issues/1313)).
* Fixed issues of crowded Frame idices in the animator and misalignment of channel slider indices ([#940](https://github.com/CARTAvis/carta-frontend/issues/940), [#1892](https://github.com/CARTAvis/carta-frontend/issues/1892)).
* Fixed gaps in projected unclosed regions ([#1740](https://github.com/CARTAvis/carta-frontend/issues/1740)).
* Fixed projection of polygon regions created on spatially matched images ([#1887](https://github.com/CARTAvis/carta-frontend/issues/1887)).
* Fixed incorrect channels of matched images requested for animation ([#569](https://github.com/CARTAvis/carta-frontend/issues/569)).
* Fixed issue of showing last index of animator sliders ([#1893] (https://github.com/CARTAvis/carta-frontend/issues/1893)).
* Fixed tooltip blocking issue of the toolbar in the image viewer ([#1897](https://github.com/CARTAvis/carta-frontend/issues/1897)).
* Fixed persisent tooltip after exporting a png image ([#1742](https://github.com/CARTAvis/carta-frontend/issues/1742)).
* Fixed high CPU/GPU usage when CARTA is idle or attempting to reconnect to server ([#153](https://github.com/CARTAvis/carta/issues/153) and [#1808](https://github.com/CARTAvis/carta-frontend/issues/1808)).
* Fixed incorrect region positions when importing regions on a spatially matched image ([#1899](https://github.com/CARTAvis/carta-frontend/issues/1899)).
* Fixed issue in the spatial profile setting where the "Show WCS Axis" should be disabled for steps and lines plot styles ([#1905](https://github.com/CARTAvis/carta-frontend/issues/1905)).
* Fixed issue when the active frame changes while the region is being imported.
* Fixed the imprecised catalog plot axis. ([#1884](https://github.com/cartavis/carta-frontend/issues/1884)).
* Fixed the displayed values in the cursor info of the histogram widget by adopting binary-searched data x and y values ([#1917](https://github.com/CARTAvis/carta-frontend/issues/1917)).
* Fixed missing regions when the image is matched or unmatched to the reference ([#1780](https://github.com/CARTAvis/carta-frontend/issues/1780)).
* Fixed inconsistent vector line width on spatially matched images ([#1854](https://github.com/CARTAvis/carta-frontend/issues/1854)).
* Fixed QU profile rendering black at the first channel in the stokes widget ([#1786](https://github.com/CARTAvis/carta-frontend/issues/1786)).

## [3.0.0-beta.3]

### Added
* Added cursor information to the histogram widget ([#1762](https://github.com/CARTAvis/carta-frontend/issues/1762)).
* The ability to load files with LEL (lattice expression language) expressions ([#1264](https://github.com/CARTAvis/carta-frontend/issues/1264)).
* The ability to set a custom rest frequency for saving subimages ([#1653](https://github.com/CARTAvis/carta-frontend/issues/1653)).
* The ability to load complex images with a dropdown menu in the file browser dialog ([#1492](https://github.com/CARTAvis/carta-frontend/issues/1492)).
* Added image fitting widget for multiple 2D Gaussian component fitting ([#1397](https://github.com/CARTAvis/carta-frontend/issues/1397)).
* Added computed polarizations (Polarized intensity, Polarized angle ...) in polarization selectors ([#714](https://github.com/CARTAvis/carta-frontend/issues/714)).
* Vector field rendering is supported in the image view widget. Data configuration and stlying can be set in the vector overlay dialog ([#1155](https://github.com/CARTAvis/carta-frontend/issues/1155)).
### Changed
* Optimization to the region list widget with a large number of regions ([#1252](https://github.com/CARTAvis/carta-frontend/issues/1252)).
* Optimization to loading images with a million channels ([#1774](https://github.com/CARTAvis/carta-frontend/issues/1774)).
* Limited the filename length of downloaded png files to around 200 characters ([#1501](https://github.com/CARTAvis/carta-frontend/issues/1501)).
* Enabled text selection for region info and catalog info when loading/saving regions and loading catalogs ([#1795](https://github.com/CARTAvis/carta-frontend/issues/1795)).
### Fixed
* Corrected hard reload shortcut suggestions for macOS ([#1623](https://github.com/CARTAvis/carta-frontend/issues/1623)).
* Fixed region re-rendering with click to pan method ([#1751](https://github.com/CARTAvis/carta-frontend/issues/1751)).
* Fixed the initial spectral range of the moment generator ([#1749](https://github.com/CARTAvis/carta-frontend/issues/1749)).
* Fixed crash when loading file with fewer axes than CDELT entries ([#1769](https://github.com/CARTAvis/carta-frontend/issues/1769)).
* Fixed crash with empty line plots ([#1772](https://github.com/CARTAvis/carta-frontend/issues/1772)).
* Fixed issue with PV image rendering ([#1708](https://github.com/CARTAvis/carta-frontend/issues/1708)).
* Tab title of image viewer is reset when all images are closed ([#1686](https://github.com/CARTAvis/carta-frontend/issues/1686)).
* Fixed issue with multiple-panel switch of the image viewer ([#1676](https://github.com/CARTAvis/carta-frontend/issues/1676)).
* Fixed issue with the reset button in the spectral line query widget ([#1741](https://github.com/CARTAvis/carta-frontend/issues/1741)).
* Fixed issue with catalog SIMBAD query after cancelling ([#1750](https://github.com/CARTAvis/carta-frontend/issues/1750)).
* Fixed extra catalog overlay sources at the origin ([#1823](https://github.com/CARTAvis/carta-frontend/issues/1823)).

## [3.0.0-beta.2]

### Added
* Added optional usage collection / telemetry [(#637)](https://github.com/CARTAvis/carta-frontend/issues/637).
* Added ability to list files filtered by extension (rather than content) or list all files ([#1](https://github.com/CARTAvis/carta/issues/1)).
* Added two spectral matching types "Vacuum wavelength" and "Air wavelength."
* Circular/linear polarizations are supported in polarization dropdowns for saving subimages and generating hypercubes.
* The ability to export high resolution png images for publication quality in journals.
* The ability to use a custom rest frequency for spectral matching, spectral axis display, and PV image x/y axis display.
* Added new feature: ability to generate a position-velocity (PV) image from a line region on images with a supported coordinate system. The generated images are loaded as separate images, similar to generated moment maps.
### Changed
* Applied a new approach to calculate the sizes and lengths of a region ([#1572](https://github.com/CARTAvis/carta-frontend/issues/1572)).
### Fixed
* Fixed crash when opening the image view configuration dialog before opening an image [(#1705)](https://github.com/CARTAvis/carta-frontend/issues/1705).
* Fixed panning and zooming when opening a new image in distance measuring mode [(#1665)](https://github.com/CARTAvis/carta-frontend/issues/1665).
* Fixed incorrect color gradient of the colorbar ([#1717](https://github.com/CARTAvis/carta-frontend/issues/1717) and [#1718](https://github.com/CARTAvis/carta-frontend/issues/1718)).

## [3.0.0-beta.1b]

### Fixed
* Fixed crash caused by missing region length calculation.

## [3.0.0-beta.1]

### Added
* The image view toolbar can be minimized to prevent it from hiding the image view.
* The last used directory can now be preserved across CARTA sessions.
* The ability to view multiple images at once in a multi-panel view has been added.
* Boolean columns are now supported in FITS and VOTable catalogs.
* Line and poly-line regions can be created. They currently do not have any associated analytic features, but will be used for upcoming PV image features.
* Additional preferences added: smooth updates of the overlay and adjusting the visibility of the cursor overlay.
* The image, region and Stokes value can now be changed on the spatial profiler.
* Multiple images can now be loaded via query parameters, using `?files=[a,b,c]`.
* The Stokes value can be changed on statistics and histogram widgets.
* A cursor widget has been added, which displays the cursor position and value for all open images.
* An experimental JavaScript-based code snippets feature has been added, for scripting CARTA from the frontend. Snippets can be saved, edited and re-executed. The feature can be enabled in the preferences dialog.
* Added a customizable colorbar to the image view widget, with an interactive mode that highlights pixels above a threshold.
* A pixel grid is now displayed at high zoom levels. This can be disabled in the image view settings.
### Changed
* The image overlay title can now be customised on a per-image basis.
* The polarization string (e.g. "Stokes I") is shown instead of the index (e.g. 0).
* The spectral line query widget now checks the Splatalogue server before displaying.
* Optimizations to catalog rendering with a large number of data points.
* Directories displayed in the file browser now have item count and modified date entries. 
### Fixed
* Fixed issue with spectral-matched images not being refreshed [(#1571)](https://github.com/CARTAvis/carta-frontend/issues/1571).
* Fixed issue with image tiles smaller than 4x4 pixels ([#1365](https://github.com/CARTAvis/carta-frontend/issues/1365) and [#1485](https://github.com/CARTAvis/carta-frontend/issues/1485)).
* Fixed crash when region list is initially too small [(#1598)](https://github.com/CARTAvis/carta-frontend/issues/1598).
* Fixed region offset errors when matching and unmatching images [(#1293)](https://github.com/CARTAvis/carta-frontend/issues/1293).
* Fixes progress indicator when displaying multiple spectral profiles [(#1429)](https://github.com/CARTAvis/carta-frontend/issues/1429)
* Fixed minor input issues with the catalog widget ([#1505](https://github.com/CARTAvis/carta-frontend/issues/1505) and [#1544](https://github.com/CARTAvis/carta-frontend/issues/1544)).
* Fixed minor rendering issues on image edges [(#666)](https://github.com/CARTAvis/carta-frontend/issues/666).
* Fixed anchor rendering issue with rotated regions [(#1208)](https://github.com/CARTAvis/carta-frontend/issues/1208).
