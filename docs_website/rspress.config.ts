import path from "node:path";
import {defineConfig} from "@rspress/core";

export default defineConfig({
    root: path.join(import.meta.dirname, "docs"),
    base: "/carta-frontend/",
    title: "CARTA Frontend Documentation",
    description: "Welcome to the CARTA frontend documentation",
    icon: "/img/carta_icon_128px.png",
    logo: "/img/carta_icon_128px.png",
    logoText: "CARTA Frontend Documentation",
    multiVersion: {
        default: "6.0.0",
        versions: ["6.0.0", "5.1.0", "next"]
    },
    search: {
        mode: "local",
        versioned: true
    },
    globalStyles: path.join(import.meta.dirname, "theme/custom.css"),
    themeDir: path.join(import.meta.dirname, "theme"),
    ssg: {
        experimentalWorker: true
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
