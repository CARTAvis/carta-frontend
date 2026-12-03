// Generates config/blueprint-color-compat.json for config/postcss-blueprint-color-compat.cjs.
//
// Blueprint 6.23 mixes and derives colors in sRGB, with `color-mix(in srgb, ...)`, where 6.22 used
// OKLCH, with `color-mix(in oklch, ...)` and `oklch(from ... l c h / alpha)`. This shifts the colors
// of buttons, form controls, shadows and other components. This script lists every declaration that
// used OKLCH in the old stylesheet and changed in the new one, with its old value, so the plugin can
// put the old value back in the same place. Rules and variables that are new in the new stylesheet
// stay as they are.
//
// An old value gives its old color only when the variables it reads still hold their old colors.
// The script checks that in Chromium and leaves out the declarations that read a variable whose
// color changed for another reason, such as a new value of a 6.23 theme token.
//
// Usage, with the stylesheets of the two releases (for example from `npm pack @blueprintjs/core@6.22.0`):
//   npm install --no-save playwright && npx playwright install chromium
//   node scripts/generate-blueprint-color-compat.mjs <old blueprint.css> <new blueprint.css>
import fs from "fs";
import {createRequire} from "module";
import postcss from "postcss";
import {chromium} from "playwright";

const plugin = createRequire(import.meta.url)("../config/postcss-blueprint-color-compat.cjs");
const {declarationKey} = plugin;

const [oldPath, newPath] = process.argv.slice(2);
if (!oldPath || !newPath) {
    console.error("Usage: node scripts/generate-blueprint-color-compat.mjs <old blueprint.css> <new blueprint.css>");
    process.exit(1);
}
const outPath = new URL("../config/blueprint-color-compat.json", import.meta.url);

const oldCss = fs.readFileSync(oldPath, "utf8");
const newCss = fs.readFileSync(newPath, "utf8");

function parse(css) {
    const declarations = new Map();
    postcss.parse(css).walkDecls(decl => declarations.set(declarationKey(decl), {prop: decl.prop, value: decl.value}));
    return declarations;
}

const usesOklch = value => /color-mix\(\s*in oklch|oklch\(\s*from /.test(value);
const readsVariables = value => [...value.matchAll(/var\((--[\w-]+)/g)].map(match => match[1]);

// All definitions of each variable, as sorted "key=value" lines
function variableDefinitions(declarations) {
    const lines = new Map();
    for (const [key, {prop, value}] of declarations) {
        if (prop.startsWith("--")) {
            lines.set(prop, [...(lines.get(prop) ?? []), `${key}=${value}`]);
        }
    }
    return new Map([...lines].map(([name, list]) => [name, list.sort().join("\n")]));
}

// The color of each theme variable in the light and dark themes, or "" where it is not a color
const browser = await chromium.launch();
async function variableColors(css, names) {
    const page = await browser.newPage();
    await page.setContent(`<style>${css}</style><div id="light"></div><div class="bp6-dark"><div id="dark"></div></div>`);
    const colors = await page.evaluate(names => {
        const canvas = document.createElement("canvas");
        canvas.width = canvas.height = 1;
        const context = canvas.getContext("2d", {willReadFrequently: true});
        const result = {};
        for (const theme of ["light", "dark"]) {
            const probe = document.createElement("span");
            document.getElementById(theme).appendChild(probe);
            for (const name of names) {
                probe.style.color = "rgb(1, 2, 3)";
                probe.style.color = `var(${name}, rgb(1, 2, 3))`;
                context.clearRect(0, 0, 1, 1);
                context.fillStyle = "#000";
                context.fillStyle = getComputedStyle(probe).color;
                context.fillRect(0, 0, 1, 1);
                const pixel = [...context.getImageData(0, 0, 1, 1).data].join(",");
                result[`${theme} ${name}`] = pixel === "1,2,3,255" ? "" : pixel;
            }
        }
        return result;
    }, names);
    await page.close();
    return colors;
}

const oldDecls = parse(oldCss);
const newDecls = parse(newCss);
const restored = new Map();
for (const [key, {value: newValue}] of newDecls) {
    const oldValue = oldDecls.get(key)?.value;
    if (oldValue !== undefined && oldValue !== newValue && usesOklch(oldValue)) {
        restored.set(key, oldValue);
    }
}

// Drop old values that read a variable whose color differs, until nothing changes. A variable
// that is not a theme color, such as one set on a component, has to be defined as before.
const oldDefinitions = variableDefinitions(oldDecls);
const names = [...oldDefinitions.keys()];
const oldColors = await variableColors(oldCss, names);
for (let changed = true; changed;) {
    changed = false;
    fs.writeFileSync(outPath, JSON.stringify({declarations: Object.fromEntries(restored)}) + "\n");
    delete createRequire(import.meta.url).cache[createRequire(import.meta.url).resolve("../config/blueprint-color-compat.json")];
    const patchedCss = (await postcss([plugin()]).process(newCss, {from: "@blueprintjs/core/lib/css/blueprint.css"})).css;
    const patchedDefinitions = variableDefinitions(parse(patchedCss));
    const patchedColors = await variableColors(patchedCss, names);
    const isSame = name => {
        const isColor = oldColors[`light ${name}`] || oldColors[`dark ${name}`];
        if (isColor) {
            return ["light", "dark"].every(theme => oldColors[`${theme} ${name}`] === patchedColors[`${theme} ${name}`]);
        }
        return patchedDefinitions.get(name) === oldDefinitions.get(name);
    };
    for (const [key, value] of restored) {
        if (!readsVariables(value).every(isSame)) {
            restored.delete(key);
            changed = true;
        }
    }
}
await browser.close();

const sorted = Object.fromEntries([...restored].sort(([a], [b]) => a.localeCompare(b)));
fs.writeFileSync(outPath, JSON.stringify({declarations: sorted}, null, 4) + "\n");
console.log(`${restored.size} declarations keep their OKLCH values from the old stylesheet`);
