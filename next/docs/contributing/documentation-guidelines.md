> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Documentation guidelines

Guidelines for building and writing this website.

## Building documentation

The website is built with Rspress and hosted on GitHub Pages. Whenever the `dev` branch is updated, the website is automatically rebuilt and deployed using GitHub Actions.

To build and test the website locally, navigate to the `docs_website/` directory and install package dependencies:

```bash
cd docs_website
npm ci
```

Generate the API reference markdown (if not already present) and start the development server:

```bash
npm run dev
```

`predev` and `prebuild` automatically run `npm run generate-all-api -- --if-missing`, which generates any missing `docs/<version>/api/` directories and regenerates `docs/next/api/` when files in `src/` have changed since it was last generated. When you edit files under `docs/<version>/docs/`, the dev server automatically reloads and displays the changes.

To create a local production build:

```bash
npm run build
```

To test the local production build:

```bash
npm run preview
```

## Writing documentation pages

The "Docs" pages for the upcoming release live in `docs/next/docs/`. Simply edit these markdown/MDX files to modify existing content or add new pages. Sidebar order and section titles are controlled by `_meta.json` in each folder.

Use standard relative Markdown links when linking to other docs pages or API subpages (for example, `../../api/stores/classes/AppStore.md#openfile`). Rspress automatically resolves relative links within the active version, and validates links and heading anchors during `npm run build`.

### Formatting

To check the format of the changes, run (from the `docs_website/` folder):

```bash
npm run checkformat
```

To automatically fix the format:

```bash
npm run reformat
```

This maintains consistent markdown styling, including indentation, maximum line length, and list numbering. Please refer to the [Prettier documentation](https://prettier.io/blog/2017/11/07/1.8.0.html#markdown-support) for more information.

## Writing API documentation

The "API" subpages are generated into `docs/<version>/api/` (gitignored) from TSDoc comments in the codebase by `scripts/generate-api.js` using `typedoc` and `typedoc-plugin-markdown`. Catalogs are created based on the `index.ts` files, and elements need to be exported in the respective `index.ts` file to appear in the API docs. Private and protected elements are not displayed.

Because the development server does not re-parse TSDoc while it is running, restart it or run the generator manually when you modify TSDoc comments in `src/`:

```bash
npm run generate-api
```

To regenerate API docs for `next` and all released versions listed in `versions.json` (using git tags `v<version>`):

```bash
npm run generate-all-api
```

To regenerate one released version, pass its version; the generator uses the git tag `v<version>` unless you pass `--git-ref <ref>`:

```bash
npm run generate-api -- --version 6.0.0
```

### Formatting

For TSDoc format, please refer to the [TSDoc documentation](https://tsdoc.org). ESLint is applied to check for the required format. To run the lint checks (from the repository root):

```bash
npm run check-eslint
```

## Versioning

`versions.json` lists all released documentation versions (the first entry is served as the default version at `/carta-frontend/`).

To tag a new version, run (from the `docs_website/` folder):

```bash
npm run versioning -- 1.2.3
```

This snapshots `docs/next/docs/`, `docs/next/index.mdx`, and `docs/next/_nav.json` into `docs/1.2.3/`, generates API docs from git tag `v1.2.3`, and prepends `"1.2.3"` to `versions.json`. The git tag `v1.2.3` must exist first (pass `--allow-untagged` to test locally before tagging, though CI requires the tag). To modify the content or add new pages for a specific released version, edit the files inside `docs/<version>/docs/`.

To remove a version, run (from the `docs_website/` folder):

```bash
npm run unversioning -- 1.2.3
```

This removes `docs/1.2.3/` and deletes `"1.2.3"` from `versions.json`.
