> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WorkspaceSpectralFitting

Defined in: [src/models/Workspace.ts:1041](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L1041)

The fitting settings of a spectral profiler: the function, the continuum, the initial guesses and
the fit result.

## Properties

### autoDetectedComponents?

```ts
autoDetectedComponents?: number;
```

Defined in: [src/models/Workspace.ts:1058](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L1058)

How many components auto detect found, when the settings show its message. Left out when auto detect has not run.

***

### autoDetectWithContinuum

```ts
autoDetectWithContinuum: boolean;
```

Defined in: [src/models/Workspace.ts:1052](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L1052)

***

### autoDetectWithFitting

```ts
autoDetectWithFitting: boolean;
```

Defined in: [src/models/Workspace.ts:1053](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L1053)

***

### components

```ts
components: object[];
```

Defined in: [src/models/Workspace.ts:1051](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L1051)

The initial guesses of each component.

#### amp

```ts
amp: number;
```

#### ampLocked

```ts
ampLocked: boolean;
```

#### center

```ts
center: number;
```

#### centerLocked

```ts
centerLocked: boolean;
```

#### fwhm

```ts
fwhm: number;
```

#### fwhmLocked

```ts
fwhmLocked: boolean;
```

***

### continuum

```ts
continuum: FittingContinuum;
```

Defined in: [src/models/Workspace.ts:1045](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L1045)

The order of the continuum, saved as its number: -1 is none, 0 is constant and 1 is linear.

***

### function

```ts
function: FittingFunction;
```

Defined in: [src/models/Workspace.ts:1043](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L1043)

The fitting function, saved as its number: 0 is Gaussian and 1 is Lorentzian.

***

### residualVisible

```ts
residualVisible: boolean;
```

Defined in: [src/models/Workspace.ts:1054](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L1054)

***

### result?

```ts
result?: WorkspaceSpectralFitResult;
```

Defined in: [src/models/Workspace.ts:1070](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L1070)

The fit result, in the same units as the guesses. Left out when the profile has no fit result.
The residual is not saved. A restore computes it from the profile and the result.

***

### selectedComponent?

```ts
selectedComponent?: number;
```

Defined in: [src/models/Workspace.ts:1056](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L1056)

The component whose guesses the settings show, counted from 0. Left out for the first component.

***

### slope

```ts
slope: number;
```

Defined in: [src/models/Workspace.ts:1047](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L1047)

***

### slopeLocked

```ts
slopeLocked: boolean;
```

Defined in: [src/models/Workspace.ts:1049](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L1049)

***

### xUnit

```ts
xUnit: string;
```

Defined in: [src/models/Workspace.ts:1064](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L1064)

The units of the x and y axes that the guesses are in, such as "Frequency (GHz), LSRK, rest
frame" and "Jy/beam". A restore applies the guesses only when it shows the same profile in
the same units.

***

### yIntercept

```ts
yIntercept: number;
```

Defined in: [src/models/Workspace.ts:1046](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L1046)

***

### yInterceptLocked

```ts
yInterceptLocked: boolean;
```

Defined in: [src/models/Workspace.ts:1048](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L1048)

***

### yUnit

```ts
yUnit: string;
```

Defined in: [src/models/Workspace.ts:1065](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L1065)
