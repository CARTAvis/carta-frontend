> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: AlertStore

Defined in: [src/stores/AlertStore/AlertStore.ts:9](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/AlertStore/AlertStore.ts#L9)

## Properties

### alertIcon

```ts
alertIcon: any = undefined;
```

Defined in: [src/stores/AlertStore/AlertStore.ts:21](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/AlertStore/AlertStore.ts#L21)

***

### alertText

```ts
alertText: any = "";
```

Defined in: [src/stores/AlertStore/AlertStore.ts:20](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/AlertStore/AlertStore.ts#L20)

***

### alertType

```ts
alertType: AlertType = AlertType.Info;
```

Defined in: [src/stores/AlertStore/AlertStore.ts:22](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/AlertStore/AlertStore.ts#L22)

***

### interactiveAlertText

```ts
interactiveAlertText: any = "";
```

Defined in: [src/stores/AlertStore/AlertStore.ts:23](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/AlertStore/AlertStore.ts#L23)

***

### isAlertVisible

```ts
isAlertVisible: boolean = false;
```

Defined in: [src/stores/AlertStore/AlertStore.ts:19](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/AlertStore/AlertStore.ts#L19)

***

### shouldShowDashboardLink

```ts
shouldShowDashboardLink: boolean = false;
```

Defined in: [src/stores/AlertStore/AlertStore.ts:24](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/AlertStore/AlertStore.ts#L24)

## Accessors

### Instance

#### Get Signature

```ts
get static Instance(): AlertStore;
```

Defined in: [src/stores/AlertStore/AlertStore.ts:12](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/AlertStore/AlertStore.ts#L12)

##### Returns

`AlertStore`

## Methods

### dismissAlert()

```ts
dismissAlert(): void;
```

Defined in: [src/stores/AlertStore/AlertStore.ts:59](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/AlertStore/AlertStore.ts#L59)

#### Returns

`void`

***

### handleInteractiveAlertClosed()

```ts
handleInteractiveAlertClosed(isConfirmed): void;
```

Defined in: [src/stores/AlertStore/AlertStore.ts:91](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/AlertStore/AlertStore.ts#L91)

#### Parameters

##### isConfirmed

`boolean`

#### Returns

`void`

***

### showAlert()

```ts
showAlert(
   text, 
   icon?, 
   shouldShowDashboard?
): void;
```

Defined in: [src/stores/AlertStore/AlertStore.ts:49](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/AlertStore/AlertStore.ts#L49)

#### Parameters

##### text

`any`

##### icon?

`any`

##### shouldShowDashboard?

`boolean` = `false`

#### Returns

`void`

***

### showInteractiveAlert()

```ts
showInteractiveAlert(
   text, 
   icon?, 
   shouldShowDashboard?
): Promise<boolean>;
```

Defined in: [src/stores/AlertStore/AlertStore.ts:65](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/AlertStore/AlertStore.ts#L65)

#### Parameters

##### text

`any`

##### icon?

`any`

##### shouldShowDashboard?

`boolean` = `false`

#### Returns

`Promise`\<`boolean`>

***

### showRetryAlert()

```ts
showRetryAlert(
   text, 
   icon?, 
   shouldShowDashboard?
): Promise<boolean>;
```

Defined in: [src/stores/AlertStore/AlertStore.ts:78](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/AlertStore/AlertStore.ts#L78)

#### Parameters

##### text

`any`

##### icon?

`any`

##### shouldShowDashboard?

`boolean` = `false`

#### Returns

`Promise`\<`boolean`>
