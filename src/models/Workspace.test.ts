import Ajv from "ajv";
import {CARTA} from "carta-protobuf";

import {closedSchema} from "utilities/schema/closedSchema";

import {describeCatalogSource, describeImageSource, getLelFileNames, newerWorkspaceVersion, type Workspace, WORKSPACE_VERSION, type WorkspaceCatalogQuerySource, WorkspaceConfig} from "./Workspace";

const WORKSPACE_SCHEMA = require("carta-schemas/workspace_schema_2.json");

describe("WorkspaceConfig.upgradeForRuntime", () => {
    test("upgrades legacy alpha without modifying the stored workspace", () => {
        const storedWorkspace = {
            workspaceVersion: 1,
            frontendVersion: "5.0.0",
            files: [
                {
                    id: 0,
                    filename: "image.fits",
                    renderConfig: {
                        alpha: 1_000_000,
                        alphaLog: 2,
                        gamma: 1
                    }
                }
            ]
        } as unknown as Workspace;
        const originalJson = JSON.stringify(storedWorkspace);

        const runtimeWorkspace = WorkspaceConfig.upgradeForRuntime(storedWorkspace);
        const runtimeRenderConfig = runtimeWorkspace.files?.[0].renderConfig;

        expect(runtimeWorkspace).not.toBe(storedWorkspace);
        expect(runtimeWorkspace.files?.[0]).not.toBe(storedWorkspace.files?.[0]);
        expect(runtimeRenderConfig).not.toBe(storedWorkspace.files?.[0].renderConfig);
        expect(runtimeRenderConfig).toEqual({alphaLog: 2, alphaPower: 1_000_000, gamma: 1});
        expect(runtimeRenderConfig).not.toHaveProperty("alpha");
        expect(JSON.stringify(storedWorkspace)).toBe(originalJson);
    });

    test("removes an invalid legacy alpha without creating current alpha fields", () => {
        const storedWorkspace = {
            workspaceVersion: 1,
            frontendVersion: "5.0.0",
            files: [
                {
                    id: 0,
                    filename: "image.fits",
                    renderConfig: {alpha: "invalid"}
                }
            ]
        } as unknown as Workspace;

        const runtimeRenderConfig = WorkspaceConfig.upgradeForRuntime(storedWorkspace).files?.[0].renderConfig;

        expect(runtimeRenderConfig).toEqual({});
        expect(storedWorkspace.files?.[0].renderConfig).toHaveProperty("alpha", "invalid");
    });
});

describe("WorkspaceConfig.upgradeForRuntime image sources", () => {
    test("describes a legacy file as a file source", () => {
        const storedWorkspace = {
            workspaceVersion: 1,
            frontendVersion: "5.0.0",
            files: [{id: 0, directory: "images", filename: "image.fits", hdu: "1"}]
        } as unknown as Workspace;
        const originalJson = JSON.stringify(storedWorkspace);

        const runtimeWorkspace = WorkspaceConfig.upgradeForRuntime(storedWorkspace);

        expect(runtimeWorkspace.files?.[0].source).toEqual({type: "file", directory: "images", filename: "image.fits", hdu: "1"});
        expect(JSON.stringify(storedWorkspace)).toBe(originalJson);
    });

    test("leaves a source that is already there alone", () => {
        const storedWorkspace = {
            workspaceVersion: WORKSPACE_VERSION,
            frontendVersion: "5.0.0",
            files: [{id: 0, source: {type: "lel", directory: "images", expression: "image.fits*2"}}]
        } as unknown as Workspace;

        const runtimeWorkspace = WorkspaceConfig.upgradeForRuntime(storedWorkspace);

        expect(runtimeWorkspace.files?.[0].source).toEqual({type: "lel", directory: "images", expression: "image.fits*2"});
    });
});

describe("WorkspaceConfig.upgradeForRuntime catalog table config", () => {
    test("gives the table state back to the catalog it belongs to", () => {
        const storedWorkspace = {
            workspaceVersion: WORKSPACE_VERSION,
            frontendVersion: "5.0.0",
            catalogs: [
                {
                    id: 1,
                    source: {type: "file", filename: "sources.vot"},
                    displayConfig: {color: "#112233", maxRows: 25, sorting: {columnName: "Fmag", sortingType: 2}}
                }
            ]
        } as unknown as Workspace;
        const originalJson = JSON.stringify(storedWorkspace);

        const catalog = WorkspaceConfig.upgradeForRuntime(storedWorkspace).catalogs?.[0];

        expect(catalog?.tableConfig).toEqual({displayedColumns: undefined, maxRows: 25, columnSettings: undefined, sorting: {columnName: "Fmag", sortingType: 2}});
        expect(catalog?.displayConfig).toEqual({color: "#112233"});
        expect(JSON.stringify(storedWorkspace)).toBe(originalJson);
    });

    test("leaves a catalog whose table state is already its own alone", () => {
        const storedWorkspace = {
            workspaceVersion: WORKSPACE_VERSION,
            frontendVersion: "5.0.0",
            catalogs: [{id: 1, source: {type: "file", filename: "sources.vot"}, tableConfig: {maxRows: 25}, displayConfig: {color: "#112233"}}]
        } as unknown as Workspace;

        const catalog = WorkspaceConfig.upgradeForRuntime(storedWorkspace).catalogs?.[0];

        expect(catalog?.tableConfig).toEqual({maxRows: 25});
        expect(catalog?.displayConfig).toEqual({color: "#112233"});
    });
});

describe("workspace schema 2", () => {
    const validate = new Ajv({strictTypes: false, allErrors: true}).compile<Workspace>(WORKSPACE_SCHEMA);
    // Rejects the fields that the schema does not declare, as a check of what this frontend writes.
    const validateDeclared = new Ajv({strictTypes: false, allErrors: true}).compile<Workspace>(closedSchema(WORKSPACE_SCHEMA));

    const catalog = {
        id: 1,
        source: {type: "file", directory: "catalogs", filename: "sources.vot"},
        coordinateSystem: "PIX1",
        associatedImageId: 0,
        rowCount: 42,
        tableConfig: {
            displayedColumns: ["RA", "DEC", "Fmag"],
            maxRows: 25,
            columnSettings: {Fmag: {filter: "> 2", width: 180}},
            sorting: {columnName: "Fmag", sortingType: 2}
        },
        selection: {
            rowRanges: [
                [0, 2],
                [7, 7]
            ],
            isShowingSelectedData: true
        },
        displayConfig: {
            color: "#112233",
            size: 10,
            displayMode: "Custom",
            sizeAxis: {mapColumn: "Fmag", columnMinClip: 1, columnMaxClip: 10, scalingType: 1, scalingParameters: {log: 500}},
            colorAxis: {mapColumn: "Vmag", colorMap: "viridis", inverted: true},
            orientationAxis: {mapColumn: "PA", angleMin: 0, angleMax: 360},
            imageOverlay: {xAxis: "RA", yAxis: "DEC", system: "ICRS", maxRows: 20}
        }
    };

    function createWorkspace(overrides: Record<string, unknown> = {}) {
        return {
            workspaceVersion: WORKSPACE_VERSION,
            frontendVersion: "5.0.0",
            files: [{id: 0, source: {type: "file", filename: "image.fits"}}],
            ...overrides
        };
    }

    test("accepts every kind of image source", () => {
        const workspace = createWorkspace({
            files: [
                {id: 0, source: {type: "file", directory: "images", filename: "image.fits", hdu: "1"}},
                {id: 1, source: {type: "lel", directory: "images", expression: "image.fits*2"}},
                {
                    id: 2,
                    source: {
                        type: "hypercube",
                        directory: "images",
                        stokesFiles: [
                            {filename: "i.fits", polarizationType: 1},
                            {filename: "q.fits", polarizationType: 2}
                        ]
                    }
                }
            ]
        });

        expect(validate(workspace)).toBe(true);
    });

    test("accepts catalogs from a file and from an online query", () => {
        const workspace = createWorkspace({
            catalogs: [
                catalog,
                {id: 2, source: {type: "simbad", center: {x: 12.3, y: -45.6}, system: "ICRS", radius: 1, radiusUnits: "deg", maxObjects: 1000}, contentHash: "3f2a1b0c9d8e7f60"},
                {id: 3, source: {type: "vizier", center: {x: 12.3, y: -45.6}, system: "FK5", radius: 1, radiusUnits: "deg", maxObjects: 1000, table: "I/345/gaia2", keywords: "gaia"}}
            ],
            selectedCatalogId: 2,
            catalogWidgets: {
                "catalog-overlay-0": {type: "catalog-overlay", catalogId: 2, settingsTabs: {"2": 1}},
                "catalog-plot-0": {type: "catalog-plot", catalogId: 3, xColumnName: "RA", yColumnName: "DEC", nBinX: 10, isFittingEnabled: true}
            }
        });

        expect(validate(workspace)).toBe(true);
    });

    test("rejects a catalog widget entry that does not say what kind of widget it is", () => {
        const workspace = createWorkspace({catalogs: [catalog], catalogWidgets: {"catalog-overlay-0": {catalogId: 1}}});

        expect(validate(workspace)).toBe(false);
    });

    test("accepts the catalog display mode values written by the frontend", () => {
        for (const displayMode of ["Custom", "Angular size"]) {
            const workspace = createWorkspace({
                catalogs: [{...catalog, displayConfig: {...catalog.displayConfig, displayMode, orientationAxis: {angleMin: 0, angleMax: 720}}}]
            });
            expect(validate(workspace)).toBe(true);
        }
    });

    test("accepts the layout a workspace was arranged in", () => {
        const workspace = createWorkspace({
            layout: {layoutVersion: 2, docked: {type: "row", content: [{type: "component", id: "image-view"}]}, floating: []}
        });

        expect(validate(workspace)).toBe(true);
    });

    test("accepts the settings and results that the profile and analysis widgets save", () => {
        const workspace = createWorkspace({
            files: [
                {id: 1, source: {type: "file", filename: "cube.fits"}},
                {id: 2, source: {type: "file", filename: "other.fits"}}
            ],
            plotWidgets: {
                "spectral-line-query-0": {
                    type: "spectral-line-query",
                    headerTableColumnWidths: [150, 70, 250],
                    result: {frequencyRange: [230000, 231000], rowCount: 3, columns: {Species: {display: true, filter: "CO", width: 80}}, filtered: true, sort: {columnName: "Species", sortingType: 1}, selectedRowRanges: [[2, 2]]}
                },
                "render-config-0": {type: "render-config", biasContrastOpen: true},
                "pv-generator-0": {
                    type: "pv-generator",
                    imageId: 2,
                    channelRange: [1, 2],
                    channelUnit: "Frequency (GHz), LSRK",
                    channelRangeImageId: 1,
                    preview: {panel: {x: 10, y: 20, width: 300, height: 200}, request: {imageId: 1, regionId: 3, width: 3, channels: [0, 9], reverse: false, previewRegionId: -1, xyRebin: 1, zRebin: 1}}
                }
            }
        });

        expect(validate(workspace)).toBe(true);
    });

    test("accepts the plots that a catalog plot tab keeps for its other catalogs, and a field that a plot does not declare", () => {
        const plotTab = {type: "catalog-plot", catalogId: 1, xColumnName: "RA", otherPlots: {"2": {xColumnName: "FLUX", yColumnName: "SIZE", isLogScaleY: false}}};
        const withPlotTab = (tab: object) => createWorkspace({catalogs: [catalog, {...catalog, id: 2}], catalogWidgets: {"catalog-plot-0": tab}});

        expect(validate(withPlotTab(plotTab))).toBe(true);
        expect(validate(withPlotTab({...plotTab, otherPlots: {"2": {catalogId: 2}}}))).toBe(true);
        expect(validateDeclared(withPlotTab({...plotTab, otherPlots: {"2": {catalogId: 2}}}))).toBe(false);
    });

    test("accepts the zoom, the center and the view size of a PV preview, and rejects a view without its size", () => {
        const view = {center: {x: 40, y: 7}, zoomLevel: 2, axisZoomLevel: {x: 2, y: 3}, zoomAxis: "y", viewSize: {width: 400, height: 200, devicePixelRatio: 2}};
        const withView = (preview: object) => createWorkspace({plotWidgets: {"pv-generator-0": {type: "pv-generator", preview}}});

        expect(validate(withView({view}))).toBe(true);
        expect(validate(withView({view: {center: view.center, zoomLevel: 2}}))).toBe(false);
        // The size of the viewer does not declare the fields of the size of the image view.
        expect(validate(withView({view: {...view, viewSize: {...view.viewSize, fullWidth: 800}}}))).toBe(true);
        expect(validateDeclared(withView({view: {...view, viewSize: {...view.viewSize, fullWidth: 800}}}))).toBe(false);
    });

    test("accepts the number of decimal places of a ruler", () => {
        const ruler = {
            id: 1,
            points: [
                {x: 0, y: 0},
                {x: 10, y: 10}
            ],
            rotation: 0,
            type: 14,
            annotationStyles: {fontSize: 13, decimals: 2}
        };

        expect(validate(createWorkspace({files: [{id: 0, source: {type: "file", filename: "image.fits"}, regionsSet: {regions: [ruler]}}]}))).toBe(true);
    });

    test("accepts the zoom of each axis, the zoom axis and the time series membership of an image, and rejects other types", () => {
        const image = {id: 1, source: {type: "file", filename: "pv.fits"}, axisZoomLevel: {x: 2, y: 0.5}, zoomAxis: "x", timeSeriesMember: true};
        const generated = {request: {type: "pv", sourceImageId: 1, regionId: 3, width: 1, reverse: false}, images: [{id: 2, axisZoomLevel: {x: 1, y: 3}, zoomAxis: "both"}]};

        expect(validate(createWorkspace({files: [image], generatedImages: [generated]}))).toBe(true);
        expect(validate(createWorkspace({files: [{...image, zoomAxis: "z"}]}))).toBe(false);
        expect(validate(createWorkspace({files: [{...image, axisZoomLevel: {x: 2}}]}))).toBe(false);
        // The frontend uses the zoom level of the viewport instead of a zoom that is not above 0.
        expect(validate(createWorkspace({files: [{...image, axisZoomLevel: {x: -1, y: 0}}]}))).toBe(true);
        expect(validate(createWorkspace({files: [{...image, axisZoomLevel: {x: "2", y: 1}}]}))).toBe(false);
        expect(validate(createWorkspace({files: [{...image, timeSeriesMember: "yes"}]}))).toBe(false);
    });

    test("accepts the name of a color-blended image, and rejects a name that is not text", () => {
        const blend = {name: "Color Blending 2", imageListIndex: 1, selectedFrameId: [0], alpha: [1, 1]};

        expect(validate(createWorkspace({colorBlendingImages: [blend]}))).toBe(true);
        expect(validate(createWorkspace({colorBlendingImages: [{...blend, name: 2}]}))).toBe(false);
    });

    test("rejects an image with no source", () => {
        expect(validate(createWorkspace({files: [{id: 0, filename: "image.fits"}]}))).toBe(false);
    });

    test("rejects a catalog ID no catalog widget could name", () => {
        expect(validate(createWorkspace({catalogs: [{...catalog, id: 0}]}))).toBe(false);
    });

    test("rejects a catalog source that names neither a file nor a query", () => {
        expect(validate(createWorkspace({catalogs: [{id: 1, source: {type: "file"}}]}))).toBe(false);
    });

    test("accepts a legacy workspace once it has been upgraded", () => {
        const storedWorkspace = {
            workspaceVersion: 0,
            frontendVersion: "4.0.0",
            files: [{id: 0, directory: "images", filename: "image.fits"}]
        } as unknown as Workspace;

        expect(validate(storedWorkspace)).toBe(false);
        expect(validate(WorkspaceConfig.upgradeForRuntime(storedWorkspace))).toBe(true);
    });

    test("accepts a plot that kept the range its fit was drawn over once it has been upgraded", () => {
        const plot = {type: "catalog-plot", catalogId: 1, xColumnName: "RA", yColumnName: "DEC", isFittingEnabled: true};
        const storedWorkspace = createWorkspace({catalogs: [catalog], catalogWidgets: {"catalog-plot-0": {...plot, fittingRange: {minVal: 0, maxVal: 1}}}}) as unknown as Workspace;

        const runtimeWorkspace = WorkspaceConfig.upgradeForRuntime(storedWorkspace);

        expect(validate(storedWorkspace)).toBe(true);
        expect(validateDeclared(storedWorkspace)).toBe(false);
        expect(validateDeclared(runtimeWorkspace)).toBe(true);
        expect(runtimeWorkspace.catalogWidgets).toEqual({"catalog-plot-0": plot});
        // The stored workspace is left as it was.
        expect(storedWorkspace.catalogWidgets?.["catalog-plot-0"]).toHaveProperty("fittingRange");
    });
});

describe("newerWorkspaceVersion", () => {
    test("returns the version of a workspace that a newer version of CARTA saved", () => {
        expect(newerWorkspaceVersion({workspaceVersion: WORKSPACE_VERSION + 1})).toBe(WORKSPACE_VERSION + 1);
    });

    test("returns undefined for a workspace of this version or an older one, or without a version number", () => {
        for (const workspace of [{workspaceVersion: WORKSPACE_VERSION}, {workspaceVersion: 0}, {workspaceVersion: "3"}, {workspaceVersion: Infinity}, {}, undefined, null]) {
            expect(newerWorkspaceVersion(workspace)).toBeUndefined();
        }
    });
});

describe("describeCatalogSource", () => {
    test("names a file, and an online query as where the catalog came from", () => {
        const query = {center: {x: 12.3, y: -45.6}, system: "ICRS", radius: 1, radiusUnits: "deg", maxObjects: 1000} as Omit<WorkspaceCatalogQuerySource, "type">;
        expect(describeCatalogSource({type: "file", filename: "sources.vot"})).toBe("sources.vot");
        expect(describeCatalogSource({type: "simbad", ...query})).toBe("from the SIMBAD query");
        expect(describeCatalogSource({type: "vizier", ...query, table: "I/345/gaia2"})).toBe("from the VizieR query for I/345/gaia2");
    });
});

describe("describeImageSource", () => {
    test("names a file, an expression and the images of a hypercube", () => {
        expect(describeImageSource({type: "file", filename: "image.fits"})).toBe("image.fits");
        expect(describeImageSource({type: "lel", expression: "image.fits*2"})).toBe("image.fits*2");
        expect(describeImageSource({type: "hypercube", stokesFiles: [{filename: "i.fits"}, {filename: "q.fits"}]})).toBe("i.fits, q.fits");
    });

    test("says so when there is nothing to name", () => {
        expect(describeImageSource(undefined)).toBe("an image of an unknown kind");
    });
});

describe("getLelFileNames", () => {
    const namesOf = (expression: string) => getLelFileNames(expression).names.map(({name}) => name);

    test("reads unquoted names as images, also without an extension, and leaves out functions, numbers and keywords", () => {
        expect(namesOf("sqrt(cube_image^2 + band6.fits^2) * 2.5e-3 + 1.5i")).toEqual(["cube_image", "band6.fits"]);
        expect(namesOf("iif(a.fits > 0 && T, a.fits, b.fits)")).toEqual(["a.fits", "b.fits"]);
        expect(namesOf("max(INDEX1 IN [1:5], NOT F)")).toEqual([]);
    });

    test("reads an unquoted slash as a division, and a quoted or escaped slash as part of the name", () => {
        expect(namesOf("sub/q.image")).toEqual(["sub", "q.image"]);
        expect(namesOf('"sub/q image" - sub\\/u.image')).toEqual(["sub/q image", "sub/u.image"]);
        expect(namesOf(`"a'b"'c"d' + x`)).toEqual([`a'bc"d`, "x"]);
    });

    test("leaves the mask and the region out of the file name, and leaves out temporary images", () => {
        expect(namesOf('cube.fits:mask0 + "cont 1.fits:nomask" + cube.fits::reg1 + $1 * $r2 + ::reg2')).toEqual(["cube.fits", "cont 1.fits"]);
    });

    test("marks a single name inside brackets as one that may be a region", () => {
        expect(getLelFileNames("cube.fits[centre] + other.fits[mask(cube.fits)]").names).toEqual([
            {name: "cube.fits", canBeRegion: false},
            {name: "centre", canBeRegion: true},
            {name: "other.fits", canBeRegion: false}
        ]);
    });

    test("says that an expression with a quote that is not closed cannot be read to its end", () => {
        expect(getLelFileNames('a.fits + "b.fits')).toEqual({names: [{name: "a.fits", canBeRegion: false}], isComplete: false});
    });
});

describe("workspace annulus statistics compatibility", () => {
    const schema = require("carta-schemas/workspace_schema_1.json");
    const validate = new Ajv({strictTypes: false}).compile({definitions: schema.definitions, $ref: "#/definitions/region"});
    const region = {id: 1, points: [], rotation: 0, type: CARTA.RegionType.ANNULUS};

    test("accepts legacy regions and statistics settings without schema extensions", () => {
        expect(validate(region)).toBe(true);
        expect(validate({...region, statsArea: "annulus", statsBackground: "inner"})).toBe(true);
        expect(validate({...region, statsArea: "inner", statsBackground: "none"})).toBe(true);
    });
});
