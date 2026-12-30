import {resolve} from "node:path";

import {withRsbuildConfig} from "@rstest/adapter-rsbuild";
import {defineConfig} from "@rstest/core";

const fromRoot = (path: string) => resolve(import.meta.dirname, path);

export default defineConfig({
    extends: withRsbuildConfig({
        modifyRsbuildConfig: config => ({
            ...config,
            plugins: config.plugins?.filter(plugin => plugin.name !== "carta:rslint")
        })
    }),
    clearMocks: true,
    globals: true,
    include: ["src/**/*.{test,spec}.{js,jsx,ts,tsx}"],
    setupFiles: ["./src/setupTests.js"],
    testEnvironment: "jsdom",
    coverage: {
        provider: "v8",
        include: ["src/**/*.{js,jsx,ts,tsx}"],
        exclude: ["src/**/*.d.ts", "src/index.tsx", "src/registerServiceWorker.ts", "src/setupTests.js"]
    },
    tools: {
        // An alias cannot replace these modules, because their paths in tsconfig.json come first
        rspack: (_config, {appendPlugins, rspack}) =>
            appendPlugins(
                ["ast_wrapper", "carta_computation", "gsl_wrapper", "zfp_wrapper"].map(name => new rspack.NormalModuleReplacementPlugin(new RegExp(`^${name}$`), fromRoot(`src/__mocks__/${name}.js`)))
            )
    },
    resolve: {
        alias: {
            "carta-protobuf": fromRoot("protobuf/build"),
            "carta-schemas": fromRoot("schemas")
        }
    }
});
