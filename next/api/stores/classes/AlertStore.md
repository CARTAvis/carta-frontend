> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: AlertStore

Defined in: [src/stores/AlertStore/AlertStore.ts:9](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/AlertStore/AlertStore.ts#L9)

## Properties

### alertIcon

```ts
alertIcon: any = undefined;
```

Defined in: [src/stores/AlertStore/AlertStore.ts:21](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/AlertStore/AlertStore.ts#L21)

***

### alertText

```ts
alertText: any = "";
```

Defined in: [src/stores/AlertStore/AlertStore.ts:20](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/AlertStore/AlertStore.ts#L20)

***

### alertType

```ts
alertType: AlertType = AlertType.Info;
```

Defined in: [src/stores/AlertStore/AlertStore.ts:22](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/AlertStore/AlertStore.ts#L22)

***

### interactiveAlertText

```ts
interactiveAlertText: any = "";
```

Defined in: [src/stores/AlertStore/AlertStore.ts:23](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/AlertStore/AlertStore.ts#L23)

***

### isAlertVisible

```ts
isAlertVisible: boolean = false;
```

Defined in: [src/stores/AlertStore/AlertStore.ts:19](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/AlertStore/AlertStore.ts#L19)

***

### shouldShowDashboardLink

```ts
shouldShowDashboardLink: boolean = false;
```

Defined in: [src/stores/AlertStore/AlertStore.ts:24](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/AlertStore/AlertStore.ts#L24)

## Accessors

### Instance

#### Get Signature

```ts
get static Instance(): AlertStore;
```

Defined in: [src/stores/AlertStore/AlertStore.ts:12](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/AlertStore/AlertStore.ts#L12)

##### Returns

`AlertStore`

## Methods

### dismissAlert()

```ts
dismissAlert(): void;
```

Defined in: [src/stores/AlertStore/AlertStore.ts:57](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/AlertStore/AlertStore.ts#L57)

#### Returns

`void`

***

### handleInteractiveAlertClosed()

```ts
handleInteractiveAlertClosed(isConfirmed): void;
```

Defined in: [src/stores/AlertStore/AlertStore.ts:89](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/AlertStore/AlertStore.ts#L89)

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

Defined in: [src/stores/AlertStore/AlertStore.ts:47](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/AlertStore/AlertStore.ts#L47)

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

Defined in: [src/stores/AlertStore/AlertStore.ts:63](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/AlertStore/AlertStore.ts#L63)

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

Defined in: [src/stores/AlertStore/AlertStore.ts:76](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/AlertStore/AlertStore.ts#L76)

#### Parameters

##### text

`any`

##### icon?

`any`

##### shouldShowDashboard?

`boolean` = `false`

#### Returns

`Promise`\<`boolean`>
