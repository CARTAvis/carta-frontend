// Checks that config/postcss-blueprint-color-compat.cjs keeps the colors of an older @blueprintjs/core.
//
// For each selector of the two stylesheets, the script builds an element that the selector matches,
// once in the light theme and once inside `.bp6-dark`, and compares the computed colors of that
// element under the old stylesheet and under the new stylesheet with the plugin applied. As the
// elements see the whole stylesheet, a dark rule that the new release removed shows up too.
// Interaction states such as `:hover` and `:disabled` become classes in both stylesheets, so they
// can be set on the element. Selectors that the built element does not match, such as structural
// pseudo-classes, are left out and counted.
//
// Usage, with the stylesheet of the old release (for example from `npm pack @blueprintjs/core@6.21.0`):
//   npm install --no-save playwright && npx playwright install chromium
//   node scripts/check-blueprint-colors.mjs <old blueprint.css> [new blueprint.css]
import fs from "fs";
import {createRequire} from "module";
import postcss from "postcss";
import {chromium} from "playwright";

const require = createRequire(import.meta.url);
const plugin = require("../config/postcss-blueprint-color-compat.cjs");

const [oldPath, newPath = require.resolve("@blueprintjs/core/lib/css/blueprint.css")] = process.argv.slice(2);
if (!oldPath) {
    console.error("Usage: node scripts/check-blueprint-colors.mjs <old blueprint.css> [new blueprint.css]");
    process.exit(1);
}

const STATES = ["hover", "active", "focus-visible", "focus-within", "focus", "disabled", "checked", "indeterminate", "read-only", "invalid", "placeholder-shown"];
// `:hover` becomes `.__hover`, so a state can be set as a class
const withStateClasses = css => css.replace(new RegExp(`(?<!:):(${STATES.join("|")})(?![\\w-(])`, "g"), ".__$1");

const oldCss = withStateClasses(fs.readFileSync(oldPath, "utf8"));
const newSource = fs.readFileSync(newPath, "utf8");
const newCss = withStateClasses((await postcss([plugin()]).process(newSource, {from: "@blueprintjs/core/lib/css/blueprint.css"})).css);

const selectors = new Set();
for (const css of [oldCss, newCss]) {
    postcss.parse(css).walkRules(rule => {
        if (!rule.parent || rule.parent.type === "root" || (rule.parent.type === "atrule" && rule.parent.name === "media")) {
            rule.selectors.forEach(selector => selectors.add(selector.trim()));
        }
    });
}

const browser = await chromium.launch();
const page = await browser.newPage();
await page.setContent(`<style id="sheet"></style><div id="light"></div><div id="dark" class="bp6-dark"></div>`);
const built = await page.evaluate(
    selectorList => {
        // Splits a selector at the combinators that are outside brackets and parentheses
        const split = selector => {
            const parts = [];
            let depth = 0;
            let current = "";
            for (let i = 0; i < selector.length; i++) {
                const char = selector[i];
                depth += "([".includes(char) ? 1 : ")]".includes(char) ? -1 : 0;
                if (depth === 0 && " >+~".includes(char)) {
                    if (current) {
                        parts.push(current);
                    }
                    current = "";
                    if (char !== " ") {
                        parts.push(char);
                    }
                    continue;
                }
                current += char;
            }
            parts.push(current);
            return parts.filter(Boolean);
        };
        const compound = text => {
            const pseudoElement = text.match(/::?(before|after|placeholder|selection|-webkit-[\w-]+)$/);
            const body = pseudoElement ? text.slice(0, pseudoElement.index) : text;
            const tag = body.match(/^[a-z][\w-]*/i)?.[0] ?? "div";
            const element = document.createElement(tag === "svg" || tag === "path" ? "span" : tag);
            for (const [, name] of body.matchAll(/\.(-?[\w-]+)/g)) {
                element.classList.add(name);
            }
            for (const [, name, op, value] of body.matchAll(/\[([\w-]+)(?:([*^$~|]?=)["']?([^\]"']*)["']?)?\]/g)) {
                if (name === "class" && value) {
                    element.classList.add(op === "*=" || op === "^=" ? `${value}x` : value);
                } else {
                    element.setAttribute(name, value ?? "");
                }
            }
            const id = body.match(/#([\w-]+)/);
            if (id) {
                element.id = id[1];
            }
            return {element, pseudo: pseudoElement ? `::${pseudoElement[1]}` : null};
        };
        const result = [];
        let index = 0;
        for (const selector of selectorList) {
            for (const theme of ["light", "dark"]) {
                const wrapper = document.createElement("div");
                let parent = wrapper;
                let target = null;
                let pseudo = null;
                let pending = " ";
                try {
                    for (const part of split(selector)) {
                        if (">+~ ".includes(part)) {
                            pending = part;
                            continue;
                        }
                        const built = compound(part);
                        if (pending === "+" || pending === "~") {
                            target.after(built.element);
                        } else {
                            (target ?? parent).append(built.element);
                        }
                        target = built.element;
                        pseudo = built.pseudo;
                        pending = " ";
                    }
                    const plain = selector.replace(/::?(before|after|placeholder|selection|-webkit-[\w-]+)$/, "");
                    document.getElementById(theme).append(wrapper);
                    if (!target.matches(plain)) {
                        wrapper.remove();
                        continue;
                    }
                } catch {
                    wrapper.remove();
                    continue;
                }
                target.dataset.probe = String(index++);
                result.push({selector, theme, pseudo});
            }
        }
        return result;
    },
    [...selectors]
);

const PROPS = ["color", "background-color", "background-image", "border-top-color", "border-right-color", "border-bottom-color", "border-left-color", "outline-color", "box-shadow", "fill", "stroke", "text-decoration-color"];
const collect = css =>
    page.evaluate(
        ({css, props, probes}) => {
            // Without transitions, the colors do not animate from the previous stylesheet
            document.getElementById("sheet").textContent = `${css}\n*, *::before, *::after { transition: none !important; animation: none !important; }`;
            const canvas = document.createElement("canvas");
            canvas.width = canvas.height = 1;
            const context = canvas.getContext("2d", {willReadFrequently: true});
            // A color as the RGBA that the browser draws
            const rgba = color => {
                context.clearRect(0, 0, 1, 1);
                context.fillStyle = "#000";
                context.fillStyle = color;
                context.fillRect(0, 0, 1, 1);
                return `rgba(${[...context.getImageData(0, 0, 1, 1).data].join(",")})`;
            };
            // An icon in a data URL counts by its fill colors, as the new release can change its shape
            const icons = value => value.replace(/url\("data:image\/svg\+xml,[^"]*"\)/g, url => `icon(${[...decodeURIComponent(url).matchAll(/fill='([^']*)'/g)].map(match => match[1]).join(" ")})`);
            const colors = value => icons(value).replace(/(?:rgba?|color|oklch|oklab|lab|lch|hsla?)\([^()]*\)/g, rgba);
            return probes.map(({pseudo}, i) => {
                const style = getComputedStyle(document.querySelector(`[data-probe="${i}"]`), pseudo);
                return props.map(prop => colors(style.getPropertyValue(prop)));
            });
        },
        {css, props: PROPS, probes: built}
    );

const oldValues = await collect(oldCss);
const newValues = await collect(newCss);
await browser.close();

// Rounding of the color math can differ by one step per channel
const close = (a, b) => {
    const numbers = text => [...text.matchAll(/-?[\d.]+/g)].map(match => Number(match[0]));
    const [x, y] = [numbers(a), numbers(b)];
    return a.replace(/-?[\d.]+/g, "") === b.replace(/-?[\d.]+/g, "") && x.length === y.length && x.every((value, i) => Math.abs(value - y[i]) <= 1);
};
const differences = [];
built.forEach((probe, i) => {
    PROPS.forEach((prop, j) => {
        if (!close(oldValues[i][j], newValues[i][j])) {
            differences.push(`${probe.theme} ${probe.selector} { ${prop}: ${oldValues[i][j]} -> ${newValues[i][j]} }`);
        }
    });
});
for (const line of differences) {
    console.log(line);
}
console.log(`${built.length} elements from ${selectors.size} selectors in two themes, ${selectors.size * 2 - built.length} left out, ${differences.length} different colors`);
process.exitCode = differences.length ? 1 : 0;
