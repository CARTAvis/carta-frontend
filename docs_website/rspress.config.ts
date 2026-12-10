import fs from "node:fs";
import path from "node:path";
import {defineConfig} from "@rspress/core";

const versions: string[] = JSON.parse(fs.readFileSync(path.join(import.meta.dirname, "versions.json"), "utf8"));

export default defineConfig({
    root: path.join(import.meta.dirname, "docs"),
    base: "/carta-frontend/",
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
    builderConfig: {
        plugins: [
            {
                name: "fix-rspress-default-version-link",
                setup(api) {
                    api.transform({test: /@rspress[\\/]core[\\/]dist[\\/]theme[\\/]components[\\/]Nav[\\/]hooks\.js$/}, ({code}) =>
                        code.replace(/(if\s*\(version\.current\s*!==\s*version\.default\)\s*parts\.shift\(\);\s*\}\s*else)\s*parts\.shift\(\);/, "$1 if (version.current !== version.default) parts.shift();")
                    );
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
