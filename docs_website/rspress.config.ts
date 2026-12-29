import fs from "node:fs";
import path from "node:path";
import {defineConfig} from "@rspress/core";
import {writeLegacyRedirects} from "./scripts/legacy-redirects.js";

const versions: string[] = JSON.parse(fs.readFileSync(path.join(import.meta.dirname, "versions.json"), "utf8"));

// The dead-anchor check reads the anchors of each linked page while that page is compiled. With the persistent
// build cache, unchanged pages are not recompiled and their anchors go unchecked, so production builds run without
// it. Set RSPRESS_PERSISTENT_CACHE=true to use the cache anyway; `rspress dev` keeps it.
if (process.env.NODE_ENV === "production") {
    process.env.RSPRESS_PERSISTENT_CACHE ??= "false";
}

export default defineConfig({
    root: path.join(import.meta.dirname, "docs"),
    base: "/carta-frontend/",
    siteOrigin: "https://cartavis.org",
    title: "CARTA Frontend Documentation",
    description: "Welcome to the CARTA frontend documentation",
    icon: "/img/carta_icon_128px.png",
    logo: "/img/carta_icon_128px.png",
    logoText: "CARTA Frontend Documentation",
    multiVersion: {
        default: versions[0],
        versions: [...versions, "next"]
    },
    search: {
        mode: "local",
        versioned: true
    },
    globalStyles: path.join(import.meta.dirname, "theme/custom.css"),
    themeDir: path.join(import.meta.dirname, "theme"),
    ssg: {
        experimentalWorker: true,
        experimentalExcludeRoutePaths: [/^\/(?:[^/]+\/)?api(?:\/|$)/]
    },
    plugins: [
        {
            name: "carta-legacy-redirects",
            afterBuild(config, isProd) {
                if (isProd) {
                    writeLegacyRedirects(path.resolve(import.meta.dirname, config.outDir ?? "doc_build"), config.base ?? "/", {
                        siteOrigin: config.siteOrigin,
                        nonDefaultVersions: [...versions.slice(1), "next"]
                    });
                }
            }
        }
    ],
    builderConfig: {
        plugins: [
            {
                name: "fix-rspress-default-version-link",
                setup(api) {
                    // Works around an upstream bug in @rspress/core (pinned in package.json) that drops the
                    // version segment from nav links on the default version. Fail the build instead of
                    // silently shipping broken links if an upgrade changes or moves the patched code.
                    const pattern = /(if\s*\(version\.current\s*!==\s*version\.default\)\s*parts\.shift\(\);\s*\}\s*else)\s*parts\.shift\(\);/;
                    const fixedCode = "else if (version.current !== version.default) parts.shift();";
                    const fail = (reason: string) => new Error(`[fix-rspress-default-version-link] ${reason}; check if the upstream bug is fixed or the patch needs updating.`);

                    // Check the file on disk: the transform below does not run for modules served from the build cache.
                    const hooksPath = path.join(import.meta.dirname, "node_modules/@rspress/core/dist/theme/components/Nav/hooks.js");
                    if (!fs.existsSync(hooksPath)) {
                        throw fail("@rspress/core Nav/hooks.js not found");
                    }
                    const original = fs.readFileSync(hooksPath, "utf8");
                    if (!pattern.test(original) && !original.includes(fixedCode)) {
                        throw fail("Expected replaceVersion pattern not found in @rspress/core Nav/hooks.js");
                    }

                    api.transform({test: /@rspress[\\/]core[\\/]dist[\\/]theme[\\/]components[\\/]Nav[\\/]hooks\.js$/}, ({code}) => code.replace(pattern, "$1 if (version.current !== version.default) parts.shift();"));
                }
            }
        ]
    },
    themeConfig: {
        socialLinks: [
            {
                icon: "github",
                mode: "link",
                content: "https://github.com/CARTAvis/carta-frontend"
            }
        ],
        footer: {
            message: `Copyright © ${new Date().getFullYear()} CARTA development team. Built with Rspress.`
        }
    }
});
