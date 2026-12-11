import fs from "node:fs";
import path from "node:path";
import {defineConfig} from "@rspress/core";
import {writeLegacyRedirects} from "./scripts/legacy-redirects.js";

const versions: string[] = JSON.parse(fs.readFileSync(path.join(import.meta.dirname, "versions.json"), "utf8"));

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
                    api.transform({test: /@rspress[\\/]core[\\/]dist[\\/]theme[\\/]components[\\/]Nav[\\/]hooks\.js$/}, ({code}) => {
                        const pattern = /(if\s*\(version\.current\s*!==\s*version\.default\)\s*parts\.shift\(\);\s*\}\s*else)\s*parts\.shift\(\);/;
                        if (pattern.test(code)) {
                            return code.replace(pattern, "$1 if (version.current !== version.default) parts.shift();");
                        }
                        if (!code.includes("else if (version.current !== version.default) parts.shift();")) {
                            console.warn("[fix-rspress-default-version-link] Expected replaceVersion pattern not found in @rspress/core Nav/hooks.js; check if the upstream bug is fixed or needs an updated patch.");
                        }
                        return code;
                    });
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
