> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WorkspaceSpectralFitResult

Defined in: [src/models/Workspace.ts:1074](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L1074)

The result of a spectral fitting. A value that is not finite, such as the error of a locked value, is saved as null.

## Properties

### components

```ts
components: object[];
```

Defined in: [src/models/Workspace.ts:1080](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L1080)

The result of each component, in the order of the components of the guesses.

#### amp

```ts
amp: number | null;
```

#### ampError

```ts
ampError: number | null;
```

#### center

```ts
center: number | null;
```

#### centerError

```ts
centerError: number | null;
```

#### fwhm

```ts
fwhm: number | null;
```

#### fwhmError

```ts
fwhmError: number | null;
```

#### integral

```ts
integral: number | null;
```

#### integralError

```ts
integralError: number | null;
```

***

### log

```ts
log: string;
```

Defined in: [src/models/Workspace.ts:1091](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L1091)

The log of the fit, as the "View log" button shows it.

***

### slope

```ts
slope: number | null;
```

Defined in: [src/models/Workspace.ts:1077](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L1077)

***

### slopeError

```ts
slopeError: number | null;
```

Defined in: [src/models/Workspace.ts:1078](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L1078)

***

### yIntercept

```ts
yIntercept: number | null;
```

Defined in: [src/models/Workspace.ts:1075](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L1075)

***

### yInterceptError

```ts
yInterceptError: number | null;
```

Defined in: [src/models/Workspace.ts:1076](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L1076)
