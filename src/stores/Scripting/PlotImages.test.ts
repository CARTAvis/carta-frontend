import {rs} from "@rstest/core";

import {type AppStore, PlotImages, type PlotImageSource, type ScriptingPlot, ScriptingStore} from "stores";

describe("plot images for scripts", () => {
    const disposers: (() => void)[] = [];
    const store = new ScriptingStore({} as AppStore);

    afterEach(() => disposers.splice(0).forEach(dispose => dispose()));

    function addPlot(plot?: Partial<ScriptingPlot>) {
        const canvas = {width: 300, height: 200, toDataURL: rs.fn(() => "data:image/png;base64,AA==")} as unknown as HTMLCanvasElement;
        const source = {
            describePlot: () => (plot ? {plotId: "histogram-0", imageName: "cube.fits", plotName: "histogram", xLabel: "Value", yLabel: "Count", isDrawn: true, ...plot} : undefined),
            composeImage: rs.fn(() => canvas)
        } satisfies PlotImageSource;
        const remove = PlotImages.Instance.add(source);
        disposers.push(remove);
        return {source, remove};
    }

    test("list the plots that have an ID, and return the image of one", () => {
        addPlot();
        addPlot({});
        addPlot({plotId: "spectral-profiler-0", plotName: "profile"});

        expect(store.listPlots().map(({plotId}) => plotId)).toEqual(["histogram-0", "spectral-profiler-0"]);
        const image = store.getPlotImage("spectral-profiler-0");

        expect(image).toEqual({
            plotId: "spectral-profiler-0",
            imageName: "cube.fits",
            plotName: "profile",
            xLabel: "Value",
            yLabel: "Count",
            isDrawn: true,
            dataUrl: "data:image/png;base64,AA==",
            width: 300,
            height: 200
        });
    });

    test("refuse a plot that is closed, hidden or without data", () => {
        const {remove} = addPlot({});
        const {source} = addPlot({plotId: "histogram-1", isDrawn: false});
        remove();

        expect(() => store.getPlotImage("histogram-0")).toThrow('[unknown_plot] There is no plot with the ID "histogram-0". The plots are: histogram-1');
        expect(() => store.getPlotImage("histogram-1")).toThrow("[plot_not_drawn]");
        expect(source.composeImage).not.toHaveBeenCalled();
    });
});
