import {createRoot} from "react-dom/client";
import {FocusStyleManager, HotkeysProvider, OverlaysProvider} from "@blueprintjs/core";
import axios from "axios";

import {ApiService} from "services";
import {rememberLocalMark} from "utilities/connection/sameComputer";
import {loadIcons} from "utilities/icons/loadIcons";

// Pre-load static assets
import allMaps from "./static/allmaps.png";
import asinhPng from "./static/equations/asinh.png";
import gammaPng from "./static/equations/gamma.png";
import linearPng from "./static/equations/linear.png";
import logPng from "./static/equations/log.png";
import powerPng from "./static/equations/power.png";
import sinhPng from "./static/equations/sinh.png";
import sqrtPng from "./static/equations/sqrt.png";
import squaredPng from "./static/equations/squared.png";
import {App} from "./App";

import "./index.scss";

[allMaps, linearPng, logPng, sqrtPng, squaredPng, gammaPng, powerPng, sinhPng, asinhPng].forEach(src => {
    new Image().src = src;
});

// Remove focus on tabs
FocusStyleManager.onlyShowFocusOnTabs();

// Before anything reads the address
rememberLocalMark();

async function fetchConfig() {
    const baseUrl = window.location.href.replace(window.location.search, "").replace("index.html", "");
    const configUrl = baseUrl + (baseUrl.endsWith("/") ? "" : "/") + "config";
    try {
        const res = await axios.get(configUrl);
        ApiService.setRuntimeConfig(res?.data);
    } catch (e) {
        console.log("No runtime config provided. Using default configuration");
        console.error(e);
        ApiService.setRuntimeConfig({});
    }

    await loadIcons();
    const container = document.getElementById("root") as HTMLElement;
    const root = createRoot(container);
    root.render(
        <HotkeysProvider>
            <OverlaysProvider>
                <App />
            </OverlaysProvider>
        </HotkeysProvider>
    );
}

fetchConfig().then(() => {
    console.log("Configuration complete. Rendering frontend");
});
