import {ScriptingError} from "./ScriptingJob";

/** What a script reads about a plot of a widget. */
export interface ScriptingPlot {
    /** The ID of the widget, such as "histogram-0". A widget with more than one plot adds the name of the plot to it, such as "stokes-0-pi". */
    plotId: string;
    /** The name of the image that the plot shows data of, and the name of the plot, as an exported file has them. */
    imageName: string;
    plotName: string;
    xLabel: string;
    yLabel: string;
    /** Whether the plot is on the screen and has data. Only such a plot has an image. */
    isDrawn: boolean;
}

/** The image of a plot. */
export interface ScriptingPlotImage extends ScriptingPlot {
    /** The image as a PNG data URL. */
    dataUrl: string;
    /** The size in pixels. */
    width: number;
    height: number;
}

/** A plot that can give scripts its image. */
export interface PlotImageSource {
    /** Describes the plot, or returns undefined when scripts cannot name it. */
    describePlot(): ScriptingPlot | undefined;
    /** Draws the image that the export button of the plot saves. */
    composeImage(): HTMLCanvasElement | undefined;
}

/**
 * The plots of the open widgets, so that a script can read their images. It imports nothing from the
 * stores, so that the plot components can use it.
 */
export class PlotImages {
    private static staticInstance: PlotImages;

    static get Instance(): PlotImages {
        if (!PlotImages.staticInstance) {
            PlotImages.staticInstance = new PlotImages();
        }
        return PlotImages.staticInstance;
    }

    private readonly sources = new Set<PlotImageSource>();

    /** Adds a plot. Returns a function that removes it. */
    add(source: PlotImageSource): () => void {
        this.sources.add(source);
        return () => {
            this.sources.delete(source);
        };
    }

    /** Returns the plots that a script can name. */
    list(): ScriptingPlot[] {
        return Array.from(this.sources, source => source.describePlot()).filter((plot): plot is ScriptingPlot => plot !== undefined);
    }

    /**
     * Returns the image of a plot.
     *
     * @throws A `ScriptingError` when no plot has the ID `plotId`, or when the plot is not drawn.
     */
    imageOf(plotId: string): ScriptingPlotImage {
        const source = Array.from(this.sources).find(plot => plot.describePlot()?.plotId === plotId);
        const plot = source?.describePlot();
        if (!source || !plot) {
            const plotIds = this.list().map(({plotId: id}) => id);
            throw new ScriptingError("unknown_plot", `There is no plot with the ID "${plotId}". ${plotIds.length ? `The plots are: ${plotIds.join(", ")}` : "No widget with a plot is open"}`);
        }
        const canvas = plot.isDrawn ? source.composeImage() : undefined;
        if (!canvas) {
            throw new ScriptingError("plot_not_drawn", `The plot "${plotId}" is not on the screen, or has no data yet`);
        }
        return {...plot, dataUrl: canvas.toDataURL("image/png"), width: canvas.width, height: canvas.height};
    }
}
