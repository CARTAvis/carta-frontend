import {relative} from "node:path";

import type {RsbuildPlugin} from "@rsbuild/core";
import {type LintResult, Rslint} from "@rslint/core";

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
            // Clear it first, so that a compilation during the close starts a new process
            const closing = rslint;
            rslint = undefined;
            await closing?.close();
        };
        api.onCloseBuild(close);
        api.onCloseDevServer(close);

        api.processAssets({stage: "summarize"}, async ({compilation}) => {
            rslint ??= new Rslint({cwd: root});
            let results: LintResult[];
            try {
                results = await rslint.lintFiles(["src"]);
            } catch (error) {
                // Such as a mistake in rslint.config.mts, or a stopped Rslint process. Report it as a
                // compilation error, since an error thrown here stops the dev server from rebuilding, and
                // start a new process on the next compilation.
                await close();
                compilation.errors.push(new compilation.compiler.webpack.WebpackError(`[rslint] ${error}`));
                return;
            }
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
