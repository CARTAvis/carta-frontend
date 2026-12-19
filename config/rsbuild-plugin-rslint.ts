import {relative} from "node:path";

import type {RsbuildPlugin} from "@rsbuild/core";
import {Rslint} from "@rslint/core";

// Lints src with Rslint and rslint.config.mts on each compilation, as @rsbuild/plugin-eslint did with
// ESLint: a lint error fails `rsbuild build` and shows in the dev server overlay, and a warning is
// reported as a build warning
export const pluginRslint = (): RsbuildPlugin => ({
    name: "carta:rslint",
    setup(api) {
        const root = api.context.rootPath;
        // One Rslint process for the build or the dev server, so that a rebuild reuses it
        let rslint: Rslint | undefined;
        const close = async () => {
            await rslint?.close();
            rslint = undefined;
        };
        api.onCloseBuild(close);
        api.onCloseDevServer(close);

        api.processAssets({stage: "summarize"}, async ({compilation}) => {
            rslint ??= new Rslint({cwd: root});
            const results = await rslint.lintFiles(["src"]);
            for (const result of results) {
                for (const message of result.messages) {
                    const location = `${relative(root, result.filePath)}:${message.line}:${message.column}`;
                    const error = new compilation.compiler.webpack.WebpackError(`[rslint] ${location} ${message.message} (${message.ruleId ?? "rslint"})`);
                    if (message.severity === 2) {
                        compilation.errors.push(error);
                    } else {
                        compilation.warnings.push(error);
                    }
                }
            }
        });
    }
});
