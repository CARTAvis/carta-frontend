> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: AlertStore

Defined in: stores/AlertStore/AlertStore.ts:9

## Properties

### alertIcon

```ts
alertIcon: any = undefined;
```

Defined in: stores/AlertStore/AlertStore.ts:21

***

### alertText

```ts
alertText: any = "";
```

Defined in: stores/AlertStore/AlertStore.ts:20

***

### alertType

```ts
alertType: AlertType = AlertType.Info;
```

Defined in: stores/AlertStore/AlertStore.ts:22

***

### interactiveAlertText

```ts
interactiveAlertText: any = "";
```

Defined in: stores/AlertStore/AlertStore.ts:23

***

### isAlertVisible

```ts
isAlertVisible: boolean = false;
```

Defined in: stores/AlertStore/AlertStore.ts:19

***

### shouldShowDashboardLink

```ts
shouldShowDashboardLink: boolean = false;
```

Defined in: stores/AlertStore/AlertStore.ts:24

## Accessors

### Instance

#### Get Signature

```ts
get static Instance(): AlertStore;
```

Defined in: stores/AlertStore/AlertStore.ts:12

##### Returns

`AlertStore`

## Methods

### dismissAlert()

```ts
dismissAlert(): void;
```

Defined in: stores/AlertStore/AlertStore.ts:57

#### Returns

`void`

***

### handleInteractiveAlertClosed()

```ts
handleInteractiveAlertClosed(isConfirmed): void;
```

Defined in: stores/AlertStore/AlertStore.ts:89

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

Defined in: stores/AlertStore/AlertStore.ts:47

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

Defined in: stores/AlertStore/AlertStore.ts:63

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

Defined in: stores/AlertStore/AlertStore.ts:76

#### Parameters

##### text

`any`

##### icon?

`any`

##### shouldShowDashboard?

`boolean` = `false`

#### Returns

`Promise`\<`boolean`>
