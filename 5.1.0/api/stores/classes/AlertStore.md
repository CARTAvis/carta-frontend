> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: AlertStore

Defined in: stores/AlertStore/AlertStore.ts:14

## Properties

### alertIcon

```ts
alertIcon: any;
```

Defined in: stores/AlertStore/AlertStore.ts:26

***

### alertText

```ts
alertText: any;
```

Defined in: stores/AlertStore/AlertStore.ts:25

***

### alertType

```ts
alertType: AlertType;
```

Defined in: stores/AlertStore/AlertStore.ts:27

***

### alertVisible

```ts
alertVisible: boolean;
```

Defined in: stores/AlertStore/AlertStore.ts:24

***

### interactiveAlertText

```ts
interactiveAlertText: any;
```

Defined in: stores/AlertStore/AlertStore.ts:28

***

### showDashboardLink

```ts
showDashboardLink: boolean;
```

Defined in: stores/AlertStore/AlertStore.ts:29

## Accessors

### Instance

#### Get Signature

```ts
get static Instance(): AlertStore;
```

Defined in: stores/AlertStore/AlertStore.ts:17

##### Returns

`AlertStore`

## Methods

### dismissAlert()

```ts
dismissAlert(): void;
```

Defined in: stores/AlertStore/AlertStore.ts:40

#### Returns

`void`

***

### handleInteractiveAlertClosed()

```ts
handleInteractiveAlertClosed(confirmed): void;
```

Defined in: stores/AlertStore/AlertStore.ts:64

#### Parameters

##### confirmed

`boolean`

#### Returns

`void`

***

### showAlert()

```ts
showAlert(
   text, 
   icon?, 
   showDashboard?
): void;
```

Defined in: stores/AlertStore/AlertStore.ts:32

#### Parameters

##### text

`any`

##### icon?

`any`

##### showDashboard?

`boolean` = `false`

#### Returns

`void`

***

### showInteractiveAlert()

```ts
showInteractiveAlert(
   text, 
   icon?, 
   showDashboard?
): Promise<boolean>;
```

Defined in: stores/AlertStore/AlertStore.ts:44

#### Parameters

##### text

`any`

##### icon?

`any`

##### showDashboard?

`boolean` = `false`

#### Returns

`Promise`\<`boolean`>

***

### showRetryAlert()

```ts
showRetryAlert(
   text, 
   icon?, 
   showDashboard?
): Promise<boolean>;
```

Defined in: stores/AlertStore/AlertStore.ts:54

#### Parameters

##### text

`any`

##### icon?

`any`

##### showDashboard?

`boolean` = `false`

#### Returns

`Promise`\<`boolean`>
