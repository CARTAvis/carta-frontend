import {defineConfig, globalIgnores} from "@rslint/core";
import simpleImportSort from "eslint-plugin-simple-import-sort";
import tsdocPlugin from "eslint-plugin-tsdoc";
import bpEslintPlugin from "@blueprintjs/eslint-plugin";

/**
 * The folders of `src` from the lowest layer to the highest. A file may import from its own layer and from lower ones. An import from a
 * higher layer makes a cycle, and the files in it can be changed and tested only together. Imports of types only are allowed.
 */
const LAYERS = ["enums", "utilities", "models", "services", "stores", "icons", "components", "HotkeyWrapper", "App"];

/**
 * The files that already imported from a higher layer when the rule was added. Do not add a file: pass the value as a parameter, or move
 * the shared part to a lower layer. Remove a file when it no longer needs to be here.
 */
const KNOWN_LAYER_EXCEPTIONS: Record<string, string[]> = {
    models: ["AbstractCatalogProfile/AbstractCatalogProfile.ts", "ControlMap/CatalogControlMap.ts", "Layout/LayoutConfig.ts", "Widget/Widget.ts"],
    services: ["ApiService.ts", "BackendService.ts", "CatalogApiService.ts", "PlaneFrames.ts", "ScriptingService.ts", "TelemetryService.ts", "TileService.ts"],
    stores: [
        "AppStore/AppStore.ts",
        "AxesDialogStore/AxesDialogStore.ts",
        "DesktopUpdate/DesktopUpdateStore.ts",
        "DynamicLayoutStore/DynamicLayoutStore.ts",
        "FileBrowserStore/FileBrowserStore.ts",
        "Frame/FrameStore.ts",
        "ImageFittingStore/ImageFittingStore.ts",
        "ImageMaskEditor/ImageMaskEditorStore.ts",
        "LastSession/LastSessionStore.ts",
        "LayoutStore/LayoutStore.ts",
        "ProfileFittingStore/ProfileFittingStore.ts",
        "Scripting/PreferenceTools.ts",
        "Snippet/SnippetStore.ts",
        "Widgets/PvGeneratorWidgetStore/PvGeneratorWidgetStore.ts",
        "Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts",
        "Widgets/WidgetsStore.ts"
    ],
    utilities: [
        "CatalogApiProcessed/CatalogApiProcessed.ts",
        "color/color.ts",
        "export/catalogLayerSvgExport.ts",
        "export/imageExportDom.ts",
        "export/imageViewSvgExport.ts",
        "export/regionSvgExport.ts",
        "export/scaleBarSvgExport.ts",
        "fitting_heuristics/fitting_heuristics.ts",
        "region/region.ts",
        "tiling/tiling.ts",
        "units/units.ts",
        "wcs/wcs.ts",
        "webgl/webgl.ts"
    ]
};

const layerRules = LAYERS.slice(0, -1).map((layer, index) => ({
    files: [`src/${layer}/**/*.{ts,tsx}`],
    ignores: ["**/*.test.{ts,tsx}", ...(KNOWN_LAYER_EXCEPTIONS[layer] ?? []).map(file => `src/${layer}/${file}`)],
    rules: {
        "@typescript-eslint/no-restricted-imports": [
            "error",
            {
                patterns: [
                    {
                        regex: `^(\\.\\./)*(${LAYERS.slice(index + 1).join("|")})(/|$)`,
                        allowTypeImports: true,
                        message: `Files in src/${layer} do not import values from higher layers. See LAYERS in rslint.config.mts.`
                    }
                ]
            }
        ]
    }
}));

export default defineConfig([
    globalIgnores(["node_modules/**", "docs_website/**", "protobuf/**"]),
    // Rslint's built-in plugins and third-party ESLint plugins cannot share one `plugins` field:
    // the array form enables built-in plugins, the object form loads JS plugins.
    {
        files: ["**/*.js", "**/*.jsx", "**/*.ts", "**/*.tsx"],
        plugins: ["@typescript-eslint", "import"]
    },
    {
        files: ["**/*.js", "**/*.jsx", "**/*.ts", "**/*.tsx"],
        languageOptions: {
            ecmaVersion: "latest",
            sourceType: "module",
            parserOptions: {
                project: ["./tsconfig.lint.json"]
            }
        },
        plugins: {
            "simple-import-sort": simpleImportSort,
            tsdoc: tsdocPlugin,
            "@blueprintjs": bpEslintPlugin
        },
        rules: {
            // Rslint sorts these options in one list, and its comparator treats two different selectors
            // (e.g. `variable` and `classicAccessor`) as equal, so an option does not always move ahead of a
            // less specific option for the same selector (https://github.com/web-infra-dev/rslint/issues/2784).
            // List them already in typescript-eslint's priority order: for each selector, an option with a
            // `filter`, then `types`, then more `modifiers`, before a plain option, and the `default` selector last.
            // Two more Rslint bugs in this rule needed changes in src: a top-level `for...of` variable counts as
            // global (https://github.com/web-infra-dev/rslint/issues/2785), and a type that is only `null` or
            // `undefined` counts as boolean (https://github.com/web-infra-dev/rslint/issues/2786).
            "@typescript-eslint/naming-convention": [
                "error",
                // exceptions for certain patterns and don't follow the conventions below
                // list of exception for legacy code (try not to add another exception):
                // const N = maxIndex - minIndex;
                // const M = controlPoints.length + (closed ? 1 : 0);
                // const Jys = Object.values(Jansky);
                // const SN = 2;
                // const Iz = requiredCoordinate.indexOf(StokesCoordinate.TotalIntensity);
                // const UIn8 = getBufferElementType(data) === "UIn8";
                // return this.fixedParams.filter(p => p === true).length;
                {
                    selector: ["classProperty", "classicAccessor", "variable", "parameter"],
                    filter: {
                        regex: "^(N|M|p|UIn8|Iz|Jys|SN)$|^(CARTA|HDU|WCS)",
                        match: true
                    },
                    format: null
                },
                {
                    selector: "variable",
                    types: ["function"],
                    modifiers: ["const", "global"],
                    format: ["PascalCase"]
                },
                {
                    selector: ["variable", "parameter", "classProperty", "classicAccessor", "autoAccessor"],
                    types: ["boolean"],
                    format: ["PascalCase"],
                    prefix: ["is", "are", "should", "has", "have", "can", "did", "will"],
                    leadingUnderscore: "allow"
                },
                {
                    selector: "variable",
                    modifiers: ["const", "global"],
                    format: ["UPPER_CASE"]
                },
                {
                    selector: "classProperty",
                    modifiers: ["private", "static", "readonly"],
                    format: ["PascalCase"]
                },
                {
                    selector: "classProperty",
                    modifiers: ["protected"],
                    format: ["camelCase"]
                },
                {
                    selector: "classProperty",
                    modifiers: ["public", "static", "readonly"],
                    format: ["UPPER_CASE"]
                },
                {
                    selector: ["classicAccessor"],
                    modifiers: ["public", "static"],
                    format: ["PascalCase"]
                },
                {
                    selector: ["function", "variable", "classProperty", "classMethod", "classicAccessor", "autoAccessor"],
                    format: ["camelCase"],
                    leadingUnderscore: "allow"
                },
                {
                    selector: ["parameter"],
                    format: ["camelCase", "PascalCase"],
                    leadingUnderscore: "allow"
                },
                {
                    selector: ["enumMember", "objectLiteralProperty", "typeProperty", "objectLiteralMethod", "typeMethod"],
                    format: null
                },
                {
                    selector: ["class", "enum", "interface", "typeAlias", "typeParameter"],
                    format: ["PascalCase"]
                },
                {
                    selector: "default",
                    format: ["camelCase", "PascalCase", "UPPER_CASE"],
                    leadingUnderscore: "allow",
                    trailingUnderscore: "forbid"
                }
            ],
            "@typescript-eslint/no-deprecated": "error",
            "@typescript-eslint/no-unused-expressions": "error",
            "@typescript-eslint/consistent-type-imports": [
                "error",
                {
                    fixStyle: "inline-type-imports"
                }
            ],
            "import/no-webpack-loader-syntax": "off",
            "no-unused-expressions": "off",
            "no-unused-vars": "off",
            "@typescript-eslint/no-explicit-any": "off",
            "@typescript-eslint/no-unused-vars": [
                "error",
                {
                    args: "none"
                }
            ],
            "object-curly-spacing": "off",
            "jsx-a11y/alt-text": "off",
            "simple-import-sort/imports": [
                "error",
                {
                    groups: [["^react", "^@?\\w"], ["^(components|enums|icons|models|services|stores|utilities)(/.*|$)"], ["^\\u0000"], ["^\\.\\.(?!/?$)", "^\\.\\./?$"], ["^\\./(?=.*/)(?!/?$)", "^\\.(?!/?$)", "^\\./?$"], ["^.+\\.?(css)$"]]
                }
            ],
            "simple-import-sort/exports": "error",
            "import/newline-after-import": "error",
            "import/no-duplicates": "error",
            "tsdoc/syntax": "error",
            "prefer-const": "error",
            "@blueprintjs/classes-constants": "error",
            "@blueprintjs/html-components": "error"
        }
    },
    {
        files: ["**/*.{test,spec}.{js,jsx,ts,tsx}"],
        rules: {"no-restricted-globals": ["error", {name: "jest", message: "Use rs from @rstest/core."}]}
    },
    ...layerRules
]);
