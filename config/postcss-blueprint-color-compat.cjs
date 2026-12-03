// Keeps the colors that @blueprintjs/core mixes and derives in OKLCH as they were in 6.22.
//
// Blueprint 6.23 changed `color-mix(in oklch, ...)` and `oklch(from ... l c h / alpha)` to
// `color-mix(in srgb, ...)`, which shifts the colors of buttons, form controls, shadows and other
// components. This plugin puts the 6.22 values of those declarations back, in place, so the rules,
// variables and themes of the new release otherwise stay as they are.
//
// After a @blueprintjs/core update, regenerate the list with scripts/generate-blueprint-color-compat.mjs.
const BLUEPRINT_CSS = /[\\/]@blueprintjs[\\/]core[\\/]lib[\\/]css[\\/]blueprint\.css$/;

// Removes formatting, so a stylesheet matches with or without minification
const normalize = text =>
    text
        .replace(/\s+/g, " ")
        .replace(/\s*([,>+~():])\s*/g, "$1")
        .replace(/["']/g, "")
        .trim();

// Identifies a declaration by its at-rules, selector and property
function declarationKey(decl) {
    let context = "";
    for (let parent = decl.parent; parent && parent.type !== "root"; parent = parent.parent) {
        context = normalize(parent.type === "atrule" ? `@${parent.name} ${parent.params}` : parent.selector) + "|" + context;
    }
    return context + decl.prop;
}

function plugin() {
    const {declarations} = require("./blueprint-color-compat.json");
    return {
        postcssPlugin: "blueprint-color-compat",
        Once(root, {result}) {
            if (!BLUEPRINT_CSS.test(root.source?.input?.file ?? "")) {
                return;
            }
            const found = new Set();
            root.walkDecls(decl => {
                const key = declarationKey(decl);
                if (key in declarations) {
                    decl.value = declarations[key];
                    found.add(key);
                }
            });
            const total = Object.keys(declarations).length;
            if (found.size !== total) {
                result.warn(`Found ${found.size} of ${total} Blueprint declarations to restore; regenerate config/blueprint-color-compat.json`);
            }
        }
    };
}
plugin.postcss = true;

module.exports = plugin;
module.exports.declarationKey = declarationKey;
