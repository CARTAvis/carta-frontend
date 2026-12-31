import {PlotType} from "enums";
import {AppStore} from "stores";
import * as exportUtilities from "utilities/export/export";

import {LinePlotComponent, type LinePlotComponentProps} from "./LinePlotComponent";

describe("LinePlotComponent TSV export header", () => {
    const exportedFiles = (props: Partial<LinePlotComponentProps>) => {
        const exportTsvFile = rs.spyOn(exportUtilities, "exportTsvFile").mockReturnValue(null);
        new LinePlotComponent({xLabel: "Channel", yLabel: "Value", ...props} as LinePlotComponentProps).exportData();
        const files = exportTsvFile.mock.calls.map(([imageName, plotName, content]) => ({imageName, plotName, firstLine: content.split("\n")[0], content}));
        exportTsvFile.mockRestore();
        return files;
    };

    test("uses the export title after the image name when one is given", () => {
        const [file] = exportedFiles({data: [{x: 0, y: 1}], imageName: "image_IQU.fits", plotName: "PI-profile", exportTitle: "PI profile"});
        expect(file).toEqual(expect.objectContaining({imageName: "image_IQU.fits", plotName: "PI-profile", firstLine: "# image_IQU.fits PI profile"}));
    });

    test("uses the export title of a line in a multi-line plot", () => {
        const multiPlotPropsMap = new Map([["Qz", {imageName: "image_IQU.fits", plotName: "Q-profile", exportTitle: "Q profile", data: [{x: 0, y: 1}], type: PlotType.STEPS}]]);
        const [file] = exportedFiles({imageName: "image_IQU.fits", plotName: "quLine", multiPlotPropsMap});
        expect(file).toEqual(expect.objectContaining({imageName: "image_IQU.fits", plotName: "Q-profile", firstLine: "# image_IQU.fits Q profile"}));
        expect(file.content).not.toContain("# Qz");
    });

    describe("with a fit", () => {
        const makeSeries = (length: number, offset = 0) => ({imageName: "cube.fits", plotName: "fit", data: Array.from({length}, (_, x) => ({x, y: x + offset})), type: PlotType.LINES, shouldNotExport: true});
        const makeProfile = (length: number) => ({...makeSeries(length), shouldNotExport: false, followingData: ["fittingModel", "fittingResidual"]});
        const rowsOf = (content: string) =>
            content
                .trim()
                .split("\n")
                .slice(3)
                .map(row => row.split("\t"));

        test.each([
            ["with the residual", true, ["# x", "y", "fittingModel", "fittingResidual"]],
            ["without the residual", false, ["# x", "y", "fittingModel"]]
        ])("has a column for each shown series %s", (_name, hasResidual, header) => {
            const multiPlotPropsMap = new Map([
                ["profile0", makeProfile(4)],
                // The model does not cover the last sample
                ["fittingModel", makeSeries(3, 0.5)]
            ]);
            if (hasResidual) {
                multiPlotPropsMap.set("fittingResidual", makeSeries(4, -0.5));
            }

            const [file] = exportedFiles({multiPlotPropsMap});
            const rows = rowsOf(file.content);

            expect(rows).toHaveLength(5);
            expect(rows[0]).toEqual(header);
            expect(rows.map(row => row.length)).toEqual(new Array(5).fill(header.length));
            expect(rows[2].slice(0, 3)).toEqual(["1", "1.0000000000e+0", "1.500000e+0"]);
            expect(rows[4][2]).toBe("NaN");
        });

        test("reads each sample of the model a fixed number of times", () => {
            const countReads = (length: number) => {
                let readNum = 0;
                const model = makeSeries(length);
                model.data = model.data.map(({x, y}) => ({
                    get x() {
                        readNum++;
                        return x;
                    },
                    y
                }));
                exportedFiles({
                    multiPlotPropsMap: new Map([
                        ["profile0", {...makeProfile(length), followingData: ["fittingModel"]}],
                        ["fittingModel", model]
                    ])
                });
                return readNum;
            };
            const readNum = countReads(100);
            expect(readNum).toBeGreaterThan(0);
            expect(countReads(1000)).toBe(readNum * 10);
        });
    });

    test("puts the image name first for plots without an export title", () => {
        const [single] = exportedFiles({data: [{x: 0, y: 1}], imageName: "cube.fits", plotName: "histogram"});
        expect(single.firstLine).toBe("# cube.fits histogram");
        const multiPlotPropsMap = new Map([["profile0", {imageName: "cube.fits", plotName: "Z-profile", data: [{x: 0, y: 1}], type: PlotType.STEPS}]]);
        const [multi] = exportedFiles({imageName: "cube.fits", plotName: "zProfile", multiPlotPropsMap});
        expect(multi.firstLine).toBe("# cube.fits Z-profile");
    });
});

describe("LinePlotComponent PNG export", () => {
    afterEach(() => rs.restoreAllMocks());

    test("downloads in the window of the plot, which can be popped out", () => {
        const iframe = document.body.appendChild(document.createElement("iframe"));
        const ownerWindow = iframe.contentWindow as Window & typeof globalThis;
        const blob = new Blob(["png"]);
        const downloadBlob = rs.spyOn(exportUtilities, "downloadBlob").mockImplementation(() => {});
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({preferenceStore: {hasTransparentImageBackground: false}} as AppStore);
        rs.spyOn(ownerWindow.HTMLCanvasElement.prototype, "getContext").mockReturnValue({fillRect: rs.fn(), drawImage: rs.fn()} as never);
        rs.spyOn(ownerWindow.HTMLCanvasElement.prototype, "toBlob").mockImplementation(callback => callback(blob));
        const component = new LinePlotComponent({imageName: "cube.fits", plotName: "profile"} as LinePlotComponentProps);
        Object.assign(component, {plotRef: {canvas: ownerWindow.document.createElement("canvas")}});

        component.exportImage();

        expect(downloadBlob).toHaveBeenCalledWith(blob, expect.stringMatching(/^cube\.fits-profile-.*\.png$/), ownerWindow);
        iframe.remove();
    });
});
