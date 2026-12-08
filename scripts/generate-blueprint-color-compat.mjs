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
// 6.23 also changed the text color tokens, such as the disabled and muted text colors. The tokens
// stay as they are, for the rules that 6.23 wrote for them. The old tokens are added under private
// names, and the declarations that read a token read the old one instead, with their old values.
const readsTextToken = value => /var\(--bp-typography-color-/.test(value);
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
            // An invalid color inherits, so the parent holds the same marker color
            const probe = document.createElement("span");
            probe.style.color = "rgb(1, 2, 3)";
            probe.appendChild(document.createElement("span"));
            document.getElementById(theme).appendChild(probe);
            for (const name of names) {
                probe.firstChild.style.color = `var(${name}, rgb(1, 2, 3))`;
                context.clearRect(0, 0, 1, 1);
                context.fillStyle = "#000";
                context.fillStyle = getComputedStyle(probe.firstChild).color;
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

// The 6.22 text tokens, under private names in the same rules
const OLD_TOKEN = "--bp622-typography-color-";
const additions = {};
for (const [key, {prop, value}] of oldDecls) {
    if (prop.startsWith("--bp-typography-color-")) {
        const context = key.slice(0, -prop.length);
        additions[context] = {...additions[context], [prop.replace("--bp-typography-color-", OLD_TOKEN)]: value};
    }
}
const splitKey = key => [key.slice(0, key.lastIndexOf("|")), key.slice(key.lastIndexOf("|") + 1)];
const toOldTokens = value => value.replaceAll("var(--bp-typography-color-", `var(${OLD_TOKEN}`);

const restored = new Map();
let insertions = {};
for (const [key, {prop, value: newValue}] of newDecls) {
    const oldValue = oldDecls.get(key)?.value;
    if (prop.startsWith("--") || oldValue === undefined) {
        if (oldValue !== undefined && oldValue !== newValue && usesOklch(oldValue)) {
            restored.set(key, toOldTokens(oldValue));
        }
        continue;
    }
    const value = toOldTokens(usesOklch(oldValue) || readsTextToken(newValue) ? oldValue : newValue);
    if (value !== newValue) {
        restored.set(key, value);
    }
}

// Drop old values that read a variable whose color differs, until nothing changes. A variable
// that is not a theme color, such as one set on a component, has to be defined as before. A
// private 6.22 token has to give the color of the 6.22 token.
const oldName = name => name.replace(OLD_TOKEN, "--bp-typography-color-");
const oldDefinitions = variableDefinitions(oldDecls);
const names = [...oldDefinitions.keys()];
const oldColors = await variableColors(oldCss, names);
const writeData = () => {
    const sortedEntries = map => Object.fromEntries([...map].sort(([a], [b]) => a.localeCompare(b)));
    fs.writeFileSync(outPath, JSON.stringify({additions: sortedEntries(Object.entries(additions)), declarations: sortedEntries(restored), insertions: sortedEntries(Object.entries(insertions))}, null, 4) + "\n");
};
for (let changed = true; changed;) {
    changed = false;
    writeData();
    delete createRequire(import.meta.url).cache[createRequire(import.meta.url).resolve("../config/blueprint-color-compat.json")];
    const patchedCss = (await postcss([plugin()]).process(newCss, {from: "@blueprintjs/core/lib/css/blueprint.css"})).css;
    const patchedDefinitions = variableDefinitions(parse(patchedCss));
    const patchedNames = [...new Set([...restored.values()].flatMap(readsVariables))];
    const patchedColors = await variableColors(patchedCss, patchedNames);
    const isSame = name => {
        const isColor = oldColors[`light ${oldName(name)}`] || oldColors[`dark ${oldName(name)}`];
        if (isColor) {
            return ["light", "dark"].every(theme => oldColors[`${theme} ${oldName(name)}`] === patchedColors[`${theme} ${name}`]);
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
// 6.23 removed some dark theme rules, such as `.bp6-dark .bp6-non-ideal-state`, and reads its dark
// tokens instead. Where a light rule gets its old value back, its old dark rule is put back after it,
// or the dark theme would get the light value.
// A dark rule can name the element alone, such as `.bp6-dark .bp6-tab-indicator` for
// `.bp6-tab-indicator-wrapper .bp6-tab-indicator`, so the last compound selectors are compared.
// The keys are normalized, so the rules are inserted with their selectors from the old stylesheet.
insertions = {};
const removedDark = [...oldDecls].filter(([key]) => !newDecls.has(key) && key.includes(".bp6-dark"));
const oldSelectors = new Map();
postcss.parse(oldCss).walkRules(rule => {
    if (rule.parent.type === "root") {
        oldSelectors.set(splitKey(plugin.ruleKey(rule))[0], rule.selectors.join(", "));
    }
});
const lastCompound = selector => selector.split(/[ >+~]/).pop();
const DARK = ".bp6-dark ";
for (const key of restored.keys()) {
    const [selector, prop] = splitKey(key);
    if (selector.includes("|")) {
        continue;
    }
    const parts = selector.split(",");
    for (const [darkKey, {value}] of removedDark) {
        const [darkSelector, darkProp] = splitKey(darkKey);
        const darkParts = darkSelector
            .split(",")
            .filter(part => part.startsWith(DARK))
            .map(part => part.slice(DARK.length));
        if (darkProp === prop && !darkSelector.includes("|") && parts.some(part => darkParts.some(dark => dark === part || dark === lastCompound(part)))) {
            const rule = (insertions[`${selector}|`] ??= {});
            const original = oldSelectors.get(darkSelector);
            rule[original] = {...rule[original], [prop]: toOldTokens(value)};
        }
    }
}
const insertedValues = Object.values(insertions).flatMap(rules => Object.values(rules).flatMap(Object.values));
await browser.close();

writeData();
console.log(`${restored.size} declarations keep their colors from the old stylesheet, and ${insertedValues.length} dark theme declarations are put back`);
