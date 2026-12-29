import {defineConfig, type RsbuildPlugin} from "@rsbuild/core";
import {pluginNodePolyfill} from "@rsbuild/plugin-node-polyfill";
import {pluginReact} from "@rsbuild/plugin-react";
import {pluginSass} from "@rsbuild/plugin-sass";
import {pluginTypeCheck} from '@rsbuild/plugin-type-check';

import blueprintColorCompat from "./config/postcss-blueprint-color-compat.cjs";
import {pluginRslint} from "./config/rsbuild-plugin-rslint";

// Fails the build when no stylesheet has the colors of the PostCSS plugin, such as when
// blueprint.css is imported from another path and the plugin leaves it as it is
const pluginBlueprintColorCompatCheck = (): RsbuildPlugin => ({
    name: "carta:blueprint-color-compat-check",
    setup(api) {
        api.processAssets({stage: "summarize"}, ({assets, compilation}) => {
            const styles = Object.entries(assets).filter(([name]) => name.endsWith(".css"));
            if (styles.length && !styles.some(([, source]) => source.source().toString().includes("--bp622-typography-color-"))) {
                compilation.errors.push(new compilation.compiler.webpack.WebpackError("The Blueprint color plugin did not change blueprint.css; check config/postcss-blueprint-color-compat.cjs"));
            }
        });
    }
});

export default defineConfig({
    plugins: [
        pluginRslint(),
        pluginReact(),
        pluginSass(),
        pluginNodePolyfill(),
        pluginTypeCheck(),
        pluginBlueprintColorCompatCheck()
    ],
    source: {
        decorators: {
            version: "legacy",
        },
        define: {
            'process.env.BUILD_DATE': JSON.stringify(new Date().toISOString()),
        },
    },
    dev: {
        lazyCompilation: false,
    },
    output: {
        distPath: {
            root: "build"
        },
        assetPrefix: "auto",
        // The licence of the font that PDF exports embed
        copy: [{from: "./node_modules/@expo-google-fonts/arimo/LICENSE_FONT", to: "static/assets/Arimo-LICENSE.txt"}]
    },
    server: {
        open: true,
        port: 3000,
        host: "localhost"
    },
    splitChunks: {
        preset: "none",
        minSize: 0
    },
    html: {
        template: "./public/index.html",
        title: "CARTA",
    },
    tools: {
        postcss: (_config, {addPlugins}) => {
            // Keeps Blueprint's OKLCH colors as in @blueprintjs/core 6.22; checked by pluginBlueprintColorCompatCheck
            addPlugins(blueprintColorCompat());
        },
        rspack: {
            ignoreWarnings: [
                {
                    module: /protobufjs.*inquire/,
                    message: /Critical dependency: the request of a dependency is an expression/,
                },
            ],
            node: {
                __filename: false,
                __dirname: false,
            },
            resolve: {
                // jsPDF needs these only to draw HTML and SVG by itself, which the image export does not use
                alias: {
                    canvg: false,
                    dompurify: false,
                    html2canvas$: false,
                },
            },
            resolveLoader: {
                alias: {
                    "worker-loader": "worker-rspack-loader",
                },
            },
            module: {
                rules: [
                    {
                        test: /\.glsl$/,
                        type: "asset/source",
                    },
                    {
                        test: /\.worker\.js$/,
                        loader: "worker-rspack-loader",
                    },
                ],
            },
        },
    },
});
