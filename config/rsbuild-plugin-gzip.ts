import {promisify} from "node:util";
import {gzip} from "node:zlib";

import type {RsbuildPlugin} from "@rsbuild/core";

const compress = promisify(gzip);
/** A smaller file fits into the first packets anyway. */
const MIN_SIZE = 10_000;

// Writes a compressed copy, such as main.js.gz, beside each large file that the page loads at its start.
// carta-engine and carta-backend send it in place of the file. Other servers ignore it.
export const pluginGzip = (): RsbuildPlugin => ({
    name: "carta:gzip",
    apply: "build",
    setup(api) {
        api.processAssets({stage: "optimize-transfer"}, async ({assets, compilation, sources}) => {
            await Promise.all(
                Object.entries(assets).map(async ([name, asset]) => {
                    if (/\.(js|css|wasm)$/.test(name) && asset.size() >= MIN_SIZE) {
                        compilation.emitAsset(`${name}.gz`, new sources.RawSource(await compress(asset.buffer(), {level: 9})));
                    }
                })
            );
        });
    }
});
