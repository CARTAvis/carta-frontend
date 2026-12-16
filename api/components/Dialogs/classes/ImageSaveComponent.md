> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: ImageSaveComponent

Defined in: components/Dialogs/FileBrowser/ImageSave/ImageSaveComponent.tsx:14

## Extends

- `unknown`

## Constructors

### Constructor

```ts
new ImageSaveComponent(props): ImageSaveComponent;
```

Defined in: components/Dialogs/FileBrowser/ImageSave/ImageSaveComponent.tsx:17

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

Defined in: components/Dialogs/FileBrowser/ImageSave/ImageSaveComponent.tsx:45

##### Returns

`boolean`

***

### isValidSaveSpectralRangeStart

#### Get Signature

```ts
get isValidSaveSpectralRangeStart(): boolean;
```

Defined in: components/Dialogs/FileBrowser/ImageSave/ImageSaveComponent.tsx:39

##### Returns

`boolean`

***

### stokesOptions

#### Get Signature

```ts
get stokesOptions(): OptionProps[];
```

Defined in: components/Dialogs/FileBrowser/ImageSave/ImageSaveComponent.tsx:87

##### Returns

`OptionProps`\[]

## Methods

### componentWillUnmount()

```ts
componentWillUnmount(): void;
```

Defined in: components/Dialogs/FileBrowser/ImageSave/ImageSaveComponent.tsx:34

#### Returns

`void`

***

### render()

```ts
render(): any;
```

Defined in: components/Dialogs/FileBrowser/ImageSave/ImageSaveComponent.tsx:138

#### Returns

`any`

***

### updateSpectralCoordinate()

```ts
updateSpectralCoordinate(coordStr): void;
```

Defined in: components/Dialogs/FileBrowser/ImageSave/ImageSaveComponent.tsx:68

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

Defined in: components/Dialogs/FileBrowser/ImageSave/ImageSaveComponent.tsx:75

#### Parameters

##### specsys

[`SpectralSystem`](https://cartavis.org/carta-frontend/api/enums/enumerations/SpectralSystem.md)

#### Returns

`void`

***

### updateStokes()

```ts
updateStokes(option): void;
```

Defined in: components/Dialogs/FileBrowser/ImageSave/ImageSaveComponent.tsx:82

#### Parameters

##### option

`number`

#### Returns

`void`
