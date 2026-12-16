> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: ASTSettingsString

Defined in: utilities/ast/ast.ts:6

## Constructors

### Constructor

```ts
new ASTSettingsString(): ASTSettingsString;
```

Defined in: utilities/ast/ast.ts:9

#### Returns

`ASTSettingsString`

## Properties

### stringList

```ts
stringList: string[];
```

Defined in: utilities/ast/ast.ts:7

## Methods

### add()

```ts
add(
   name, 
   value, 
   shouldStoreIf?
): void;
```

Defined in: utilities/ast/ast.ts:13

#### Parameters

##### name

`string`

##### value

`any`

##### shouldStoreIf?

`boolean` = `true`

#### Returns

`void`

***

### addSection()

```ts
addSection(section): void;
```

Defined in: utilities/ast/ast.ts:20

#### Parameters

##### section

`string`

#### Returns

`void`

***

### toString()

```ts
toString(): string;
```

Defined in: utilities/ast/ast.ts:26

#### Returns

`string`
