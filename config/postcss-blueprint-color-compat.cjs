// Keeps the colors that @blueprintjs/core mixes and derives in OKLCH as they were in 6.22.
//
// Blueprint 6.23 changed `color-mix(in oklch, ...)` and `oklch(from ... l c h / alpha)` to
// `color-mix(in srgb, ...)`, which shifts the colors of buttons, form controls, shadows and other
// components. 6.23 also changed the text color tokens, such as the disabled and muted text colors.
// This plugin puts the 6.22 values of those declarations back, in place, and adds the 6.22 text
// tokens under private names for them. Where 6.23 removed a dark theme rule that such a declaration
// needs, the plugin puts the old dark rule back after it. The rules, variables and themes of the new
// release otherwise stay as they are.
//
// @blueprintjs/core is pinned in package.json. After an update, regenerate the list with scripts/generate-blueprint-color-compat.mjs.
const BLUEPRINT_CSS = /[\\/]@blueprintjs[\\/]core[\\/]lib[\\/]css[\\/]blueprint\.css$/;

// Removes formatting, so a stylesheet matches with or without minification
const normalize = text =>
    text
        .replace(/\s+/g, " ")
        // A space after `)` can be a descendant combinator, so it stays
        .replace(/\s*([,>+~(:])\s*/g, "$1")
        .replace(/\s+\)/g, ")")
        .replace(/["']/g, "")
        .trim();

// Identifies a rule by its at-rules and selector
function ruleKey(rule) {
    let context = "";
    for (let node = rule; node && node.type !== "root"; node = node.parent) {
        context = normalize(node.type === "atrule" ? `@${node.name} ${node.params}` : node.selector) + "|" + context;
    }
    return context;
}

// Identifies a declaration by its at-rules, selector and property
function declarationKey(decl) {
    return ruleKey(decl.parent) + decl.prop;
}

// 6.23 dims the close icon of an intent toast as `.bp6-icon-x`, but its Toast still renders
// `CrossIcon`, `.bp6-icon-cross`. Both icons get the rule.
const TOAST_CLOSE_ICON = /^\.bp6-toast\.bp6-intent-\w+ \.bp6-button:last-child>\.bp6-icon-x$/;
const TOAST_CLOSE_RULES = 4;

function plugin() {
    const {additions, declarations, insertions = {}} = require("./blueprint-color-compat.json");
    return {
        postcssPlugin: "blueprint-color-compat",
        Once(root, {result}) {
            if (!BLUEPRINT_CSS.test(root.source?.input?.file ?? "")) {
                return;
            }
            const found = new Set();
            let toastCloseRules = 0;
            root.walkRules(rule => {
                const toastClose = rule.selectors.filter(selector => TOAST_CLOSE_ICON.test(normalize(selector)));
                if (toastClose.length) {
                    rule.selectors = [...rule.selectors, ...toastClose.map(selector => selector.replace(/\.bp6-icon-x$/, ".bp6-icon-cross"))];
                    toastCloseRules++;
                }
                const key = ruleKey(rule);
                if (key in additions && !found.has(key)) {
                    for (const [prop, value] of Object.entries(additions[key])) {
                        rule.append({prop, value});
                    }
                    found.add(key);
                }
                if (key in insertions && !found.has(`insert ${key}`)) {
                    // Dark theme rules that the new release removed, after the light rule
                    for (const [selector, values] of Object.entries(insertions[key]).reverse()) {
                        const darkRule = rule.cloneAfter({selector, nodes: []});
                        for (const [prop, value] of Object.entries(values)) {
                            darkRule.append({prop, value});
                        }
                    }
                    found.add(`insert ${key}`);
                }
            });
            root.walkDecls(decl => {
                const key = declarationKey(decl);
                if (key in declarations) {
                    decl.value = declarations[key];
                    found.add(key);
                }
            });
            const total = Object.keys(additions).length + Object.keys(declarations).length + Object.keys(insertions).length;
            if (found.size !== total) {
                // A new @blueprintjs/core can change the stylesheet, so the build stops until the list is regenerated
                throw root.error(`Found ${found.size} of ${total} Blueprint rules and declarations to restore; regenerate config/blueprint-color-compat.json`);
            }
            if (toastCloseRules !== TOAST_CLOSE_RULES) {
                throw root.error(`Found ${toastCloseRules} of ${TOAST_CLOSE_RULES} toast close icon rules; check TOAST_CLOSE_ICON in config/postcss-blueprint-color-compat.cjs`);
            }
        }
    };
}
plugin.postcss = true;

module.exports = plugin;
module.exports.declarationKey = declarationKey;
module.exports.ruleKey = ruleKey;
