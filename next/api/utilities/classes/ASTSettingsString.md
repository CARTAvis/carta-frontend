> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: ASTSettingsString

Defined in: [src/utilities/ast/ast.ts:8](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/utilities/ast/ast.ts#L8)

## Constructors

### Constructor

```ts
new ASTSettingsString(): ASTSettingsString;
```

Defined in: [src/utilities/ast/ast.ts:11](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/utilities/ast/ast.ts#L11)

#### Returns

`ASTSettingsString`

## Properties

### stringList

```ts
stringList: string[];
```

Defined in: [src/utilities/ast/ast.ts:9](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/utilities/ast/ast.ts#L9)

## Methods

### add()

```ts
add(
   name, 
   value, 
   shouldStoreIf?
): void;
```

Defined in: [src/utilities/ast/ast.ts:15](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/utilities/ast/ast.ts#L15)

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

Defined in: [src/utilities/ast/ast.ts:22](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/utilities/ast/ast.ts#L22)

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

Defined in: [src/utilities/ast/ast.ts:28](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/utilities/ast/ast.ts#L28)

#### Returns

`string`
