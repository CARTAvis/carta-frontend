> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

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

ESLint is applied to identify program errors and to check for the format of imported packages and TSDoc documentation.
To run the lint checks:

```
npm run check-eslint
```

To automatically fix the identified errors, particularly those related to import package formats:

```
npm run fix-eslint
```

## Unit tests

To run unit tests with Jest:

```
npm test
```

To display individual test results:

```
npm test --verbose
```

For setup prerequisites and writing guidelines, see [Unit test guidelines](https://cartavis.org/carta-frontend/5.1.0/docs/contributing/unit-test-guidelines.md).

## CARTA tools

Additional tools for CARTA developers and site operators (such as image converters and coding-agent workspace setup) are available in the [carta-tools](https://github.com/CARTAvis/carta-tools) repository.
