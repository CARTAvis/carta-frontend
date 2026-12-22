> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Developer tips

Useful commands for development.

## Checking and fixing code format

To check the code format:

```
npm run checkformat
```

To automatically fix the code format:

```
npm run reformat
```

## Code linting

[Rslint](https://rslint.rs/) is applied, with the rules in `rslint.config.mts`, to identify program errors and to check for the format of imported packages and TSDoc documentation.
To run the lint checks:

```
npm run check-lint
```

To automatically fix the identified errors, particularly those related to import package formats:

```
npm run fix-lint
```

## Unit tests

To run the full unit test suite with Rstest:

```
npm test
```

To run tests from a specific file or directory:

```
npm test -- src/utilities/math/math.test.ts
```

To run unit tests in watch mode:

```
npm run test:watch
```

To generate a test coverage report:

```
npm run test:coverage
```

To detect async leaks in unit tests:

```
npm run test:leaks
```

For setup prerequisites and writing guidelines, see [Unit test guidelines](https://cartavis.org/carta-frontend/next/docs/contributing/unit-test-guidelines.md).

## Git hooks

This repository uses Husky and lint-staged to run checks automatically during commit and push.

- `pre-commit`: runs Prettier on staged files in `src/` (repo root Prettier) and on staged files in `docs_website/` using `docs_website/node_modules/.bin/prettier`, and runs Rslint auto-fix on staged JS/TS files in `src/`.
- `pre-push`: runs `npm run check-lint` and `npm run checkformat`, and additionally runs `npm --prefix docs_website run checkformat` when pushed commits include `docs_website/` changes.

Hooks are installed automatically when running:

```
npm install
```

If install scripts are skipped (for example, `npm ci --ignore-scripts`), run:

```
npm run prepare
```

If you modify files under `docs_website/`, make sure docs dependencies are installed first:

```
npm --prefix docs_website install
```

## CARTA tools

Additional tools for CARTA developers and site operators (such as image converters and coding-agent workspace setup) are available in the [carta-tools](https://github.com/CARTAvis/carta-tools) repository.
