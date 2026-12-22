> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: ImageSaveComponent

Defined in: [src/components/Dialogs/FileBrowser/ImageSave/ImageSaveComponent.tsx:15](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/components/Dialogs/FileBrowser/ImageSave/ImageSaveComponent.tsx#L15)

## Extends

- `unknown`

## Constructors

### Constructor

```ts
new ImageSaveComponent(props): ImageSaveComponent;
```

Defined in: [src/components/Dialogs/FileBrowser/ImageSave/ImageSaveComponent.tsx:18](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/components/Dialogs/FileBrowser/ImageSave/ImageSaveComponent.tsx#L18)

#### Parameters

##### props

`any`

#### Returns

`ImageSaveComponent`

#### Overrides

`React.Component.constructor`

## Accessors

### isValidSaveSpectralRangeEnd

#### Get Signature

```ts
get isValidSaveSpectralRangeEnd(): boolean;
```

Defined in: [src/components/Dialogs/FileBrowser/ImageSave/ImageSaveComponent.tsx:46](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/components/Dialogs/FileBrowser/ImageSave/ImageSaveComponent.tsx#L46)

##### Returns

`boolean`

***

### isValidSaveSpectralRangeStart

#### Get Signature

```ts
get isValidSaveSpectralRangeStart(): boolean;
```

Defined in: [src/components/Dialogs/FileBrowser/ImageSave/ImageSaveComponent.tsx:40](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/components/Dialogs/FileBrowser/ImageSave/ImageSaveComponent.tsx#L40)

##### Returns

`boolean`

***

### stokesOptions

#### Get Signature

```ts
get stokesOptions(): OptionProps[];
```

Defined in: [src/components/Dialogs/FileBrowser/ImageSave/ImageSaveComponent.tsx:88](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/components/Dialogs/FileBrowser/ImageSave/ImageSaveComponent.tsx#L88)

##### Returns

`OptionProps`\[]

## Methods

### componentWillUnmount()

```ts
componentWillUnmount(): void;
```

Defined in: [src/components/Dialogs/FileBrowser/ImageSave/ImageSaveComponent.tsx:35](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/components/Dialogs/FileBrowser/ImageSave/ImageSaveComponent.tsx#L35)

#### Returns

`void`

***

### render()

```ts
render(): any;
```

Defined in: [src/components/Dialogs/FileBrowser/ImageSave/ImageSaveComponent.tsx:139](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/components/Dialogs/FileBrowser/ImageSave/ImageSaveComponent.tsx#L139)

#### Returns

`any`

***

### updateSpectralCoordinate()

```ts
updateSpectralCoordinate(coordStr): void;
```

Defined in: [src/components/Dialogs/FileBrowser/ImageSave/ImageSaveComponent.tsx:69](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/components/Dialogs/FileBrowser/ImageSave/ImageSaveComponent.tsx#L69)

#### Parameters

##### coordStr

`string`

#### Returns

`void`

***

### updateSpectralSystem()

```ts
updateSpectralSystem(specsys): void;
```

Defined in: [src/components/Dialogs/FileBrowser/ImageSave/ImageSaveComponent.tsx:76](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/components/Dialogs/FileBrowser/ImageSave/ImageSaveComponent.tsx#L76)

#### Parameters

##### specsys

[`SpectralSystem`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/SpectralSystem.md)

#### Returns

`void`

***

### updateStokes()

```ts
updateStokes(option): void;
```

Defined in: [src/components/Dialogs/FileBrowser/ImageSave/ImageSaveComponent.tsx:83](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/components/Dialogs/FileBrowser/ImageSave/ImageSaveComponent.tsx#L83)

#### Parameters

##### option

`number`

#### Returns

`void`
