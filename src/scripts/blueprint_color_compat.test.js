/* eslint-disable @blueprintjs/classes-constants -- the test checks the selectors of the compiled stylesheet */

const FS = require("fs");
const PostCSS = require("postcss");

// @ts-expect-error The PostCSS plugin is intentionally outside the frontend rootDir.
const Plugin = require("../../config/postcss-blueprint-color-compat.cjs");

const BLUEPRINT_CSS = require.resolve("@blueprintjs/core/lib/css/blueprint.css");

function compat(css = FS.readFileSync(BLUEPRINT_CSS, "utf8")) {
    return PostCSS([Plugin()]).process(css, {from: BLUEPRINT_CSS});
}

function selectorsWith(css, prop, value) {
    const selectors = [];
    PostCSS.parse(css).walkDecls(prop, decl => {
        if (decl.value === value && decl.parent.type === "rule") {
            selectors.push(decl.parent.selector);
        }
    });
    return selectors;
}

describe("blueprint color compat", () => {
    test("finds every listed rule and declaration in blueprint.css", async () => {
        const result = await compat();
        expect(result.warnings()).toHaveLength(0);
    });

    test("keeps the descendant combinator in inserted dark rules", async () => {
        const {css} = await compat();
        const selectors = selectorsWith(css, "color", "var(--bp622-typography-color-muted)");
        expect(selectors).toContain(".bp6-dark .bp6-tag.bp6-minimal:not([class*=bp6-intent-]) .bp6-tag-remove, [data-bp-color-scheme=dark] .bp6-tag.bp6-minimal:not([class*=bp6-intent-]) .bp6-tag-remove");
        expect(selectors.some(selector => selector.includes("]).bp6-tag-remove"))).toBe(false);
    });

    test("puts back the dark rule of the animated tab indicator", async () => {
        const {css} = await compat();
        expect(selectorsWith(css, "background-color", "#8abbff")).toContain(".bp6-dark .bp6-tab-indicator");
    });

    test("dims the close icon that Toast renders", async () => {
        const {css} = await compat();
        const selectors = [];
        PostCSS.parse(css).walkRules(rule => selectors.push(...rule.selectors));
        for (const intent of ["primary", "success", "warning", "danger"]) {
            expect(selectors).toContain(`.bp6-toast.bp6-intent-${intent} .bp6-button:last-child > .bp6-icon-cross`);
        }
    });

    test("fails when a listed rule is missing", async () => {
        await expect(compat(".bp6-button { color: red; }")).rejects.toThrow(/regenerate config\/blueprint-color-compat.json/);
    });
});
