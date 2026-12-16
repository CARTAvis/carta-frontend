> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: ImageSaveComponent

Defined in: components/Dialogs/FileBrowser/ImageSave/ImageSaveComponent.tsx:14

## Extends

- `unknown`

## Constructors

### Constructor

```ts
new ImageSaveComponent(props): ImageSaveComponent;
```

Defined in: components/Dialogs/FileBrowser/ImageSave/ImageSaveComponent.tsx:15

#### Parameters

##### props

`any`

#### Returns

`ImageSaveComponent`

#### Overrides

`React.Component.constructor`

## Accessors

### stokesOptions

#### Get Signature

```ts
get stokesOptions(): any[];
```

Defined in: components/Dialogs/FileBrowser/ImageSave/ImageSaveComponent.tsx:75

##### Returns

`any`\[]

***

### validSaveSpectralRangeEnd

#### Get Signature

```ts
get validSaveSpectralRangeEnd(): boolean;
```

Defined in: components/Dialogs/FileBrowser/ImageSave/ImageSaveComponent.tsx:34

##### Returns

`boolean`

***

### validSaveSpectralRangeStart

#### Get Signature

```ts
get validSaveSpectralRangeStart(): boolean;
```

Defined in: components/Dialogs/FileBrowser/ImageSave/ImageSaveComponent.tsx:29

##### Returns

`boolean`

## Methods

### render()

```ts
render(): any;
```

Defined in: components/Dialogs/FileBrowser/ImageSave/ImageSaveComponent.tsx:126

#### Returns

`any`

***

### updateSpectralCoordinate()

```ts
updateSpectralCoordinate(coordStr): void;
```

Defined in: components/Dialogs/FileBrowser/ImageSave/ImageSaveComponent.tsx:56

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

Defined in: components/Dialogs/FileBrowser/ImageSave/ImageSaveComponent.tsx:63

#### Parameters

##### specsys

[`SpectralSystem`](https://cartavis.org/carta-frontend/5.1.0/api/models/enumerations/SpectralSystem.md)

#### Returns

`void`

***

### updateStokes()

```ts
updateStokes(option): void;
```

Defined in: components/Dialogs/FileBrowser/ImageSave/ImageSaveComponent.tsx:70

#### Parameters

##### option

`number`

#### Returns

`void`
