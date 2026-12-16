> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: SpectralLineQueryWidgetStore

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:117](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L117)

A widget store that keeps more settings in the layout copy of a workspace than in a regular
layout. `toWorkspaceLayoutConfig` returns the settings of a regular layout and the extra
settings. `applyWorkspaceLayoutConfig` applies them.

## Implements

- [`WorkspaceLayoutConfigurable`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceLayoutConfigurable.md)\<[`SpectralLineQueryWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/SpectralLineQueryWidgetConfig.md)>
- [`WorkspaceConfigurableWidget`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md)\<[`WorkspaceSpectralLineQueryWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceSpectralLineQueryWidgetConfig.md)>

## Constructors

### Constructor

```ts
new SpectralLineQueryWidgetStore(): SpectralLineQueryWidgetStore;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:830](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L830)

#### Returns

`SpectralLineQueryWidgetStore`

## Properties

### columnHeaders

```ts
columnHeaders: $Properties[] = [];
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:131](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L131)

***

### controlHeader

```ts
controlHeader: Map<string, ControlHeader>;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:142](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L142)

***

### filteredRowIndexes

```ts
filteredRowIndexes: number[] = [];
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:137](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L137)

***

### filterResult

```ts
filterResult: Map<number, ProcessedColumnData>;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:136](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L136)

***

### headerTableColumnWidths

```ts
headerTableColumnWidths: number[];
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:145](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L145)

***

### intensityLimitValue

```ts
intensityLimitValue: number = -5;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:129](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L129)

***

### isIntensityLimitEnabled

```ts
isIntensityLimitEnabled: boolean = true;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:128](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L128)

***

### isQuerying

```ts
isQuerying: boolean = false;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:130](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L130)

***

### numDataRows

```ts
numDataRows: number = 0;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:140](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L140)

***

### query

```ts
query: any;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:300](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L300)

***

### queryRange

```ts
queryRange: NumberRange;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:125](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L125)

***

### queryRangeByCenter

```ts
queryRangeByCenter: NumberRange;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:126](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L126)

***

### queryRangeType

```ts
queryRangeType: SpectralLineQueryRangeType = SpectralLineQueryRangeType.Range;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:124](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L124)

***

### queryResultTableRef

```ts
queryResultTableRef: any = undefined;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:134](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L134)

***

### queryUnit

```ts
queryUnit: SpectralLineQueryUnit = SpectralLineQueryUnit.MHz;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:127](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L127)

***

### redshiftInput

```ts
redshiftInput: number = 0;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:133](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L133)

***

### redshiftType

```ts
redshiftType: RedshiftType = RedshiftType.V;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:132](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L132)

***

### resultTableHeight

```ts
resultTableHeight: number | undefined = undefined;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:150](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L150)

The height of the result table, in percent of the area below the query settings. The widget records it when the user moves
the separator. It is undefined while the separator is where it starts.

***

### resultTableRestoreCount

```ts
resultTableRestoreCount: number = 0;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:152](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L152)

Changes when a workspace restore sets the height of the result table, so that the widget takes it.

***

### selectedSpectralProfilerID

```ts
selectedSpectralProfilerID: string | undefined;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:141](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L141)

***

### sortedIndexMap

```ts
sortedIndexMap: number[] = [];
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:144](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L144)

***

### sortingInfo

```ts
sortingInfo: object;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:143](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L143)

#### columnName

```ts
columnName: string | null;
```

#### sortingType

```ts
sortingType: any;
```

***

### widgetId

```ts
widgetId: string = "";
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:123](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L123)

#### Implementation of

[`WorkspaceConfigurableWidget`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md).[`widgetId`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md#widgetid)

***

### RESULT_TABLE_HEIGHT_DEFAULT

```ts
readonly static RESULT_TABLE_HEIGHT_DEFAULT: 60 = 60;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:121](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L121)

The height of the result table when the widget opens, in percent of the area below the query settings.

***

### RESULT_TABLE_HEIGHT_MIN

```ts
readonly static RESULT_TABLE_HEIGHT_MIN: 5 = 5;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:119](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L119)

The smallest height of the result table, in percent of the area below the query settings.

## Accessors

### displayedColumnHeaders

#### Get Signature

```ts
get displayedColumnHeaders(): $Properties[];
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:482](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L482)

##### Returns

`$Properties`\[]

***

### filters

#### Get Signature

```ts
get filters(): string[];
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:502](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L502)

##### Returns

`string`\[]

***

### fullRowIndexes

#### Get Signature

```ts
get fullRowIndexes(): number[];
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:459](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L459)

##### Returns

`number`\[]

***

### hasFilter

#### Get Signature

```ts
get hasFilter(): boolean;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:455](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L455)

##### Returns

`boolean`

***

### isRedshiftInputDisabled

#### Get Signature

```ts
get isRedshiftInputDisabled(): boolean;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:471](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L471)

##### Returns

`boolean`

***

### isXAxisRestFrameActive

#### Get Signature

```ts
get isXAxisRestFrameActive(): boolean;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:467](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L467)

##### Returns

`boolean`

***

### numSelectedLines

#### Get Signature

```ts
get numSelectedLines(): number;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:492](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L492)

##### Returns

`number`

***

### numVisibleRows

#### Get Signature

```ts
get numVisibleRows(): number;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:463](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L463)

##### Returns

`number`

***

### observedFrequencyFactor

#### Get Signature

```ts
get observedFrequencyFactor(): number;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:475](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L475)

##### Returns

`number`

***

### resultTableColumnWidths

#### Get Signature

```ts
get resultTableColumnWidths(): (number | null | undefined)[];
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:519](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L519)

##### Returns

(`number` | `null` | `undefined`)\[]

***

### resultTableInfo

#### Get Signature

```ts
get resultTableInfo(): string;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:512](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L512)

##### Returns

`string`

## Methods

### applyWorkspaceBinding()

```ts
applyWorkspaceBinding(): string[];
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:711](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L711)

#### Returns

`string`\[]

#### Implementation of

[`WorkspaceConfigurableWidget`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md).[`applyWorkspaceBinding`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md#applyworkspacebinding)

***

### applyWorkspaceConfig()

```ts
applyWorkspaceConfig(config): string[];
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:714](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L714)

Applies the saved query settings. A value that is not valid keeps its default. [restoreWorkspaceResult](#restoreworkspaceresult) queries again.

#### Parameters

##### config

[`WorkspaceSpectralLineQueryWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceSpectralLineQueryWidgetConfig.md)

#### Returns

`string`\[]

#### Implementation of

[`WorkspaceConfigurableWidget`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md).[`applyWorkspaceConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md#applyworkspaceconfig)

***

### applyWorkspaceLayoutConfig()

```ts
applyWorkspaceLayoutConfig(widgetSettings): void;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:661](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L661)

#### Parameters

##### widgetSettings

[`Persisted`](https://cartavis.org/carta-frontend/next/api/models/index.md#persisted)\<[`SpectralLineQueryWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/SpectralLineQueryWidgetConfig.md)>

#### Returns

`void`

#### Implementation of

[`WorkspaceLayoutConfigurable`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceLayoutConfigurable.md).[`applyWorkspaceLayoutConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceLayoutConfigurable.md#applyworkspacelayoutconfig)

***

### applyWorkspaceView()

```ts
applyWorkspaceView(): void;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:764](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L764)

#### Returns

`void`

#### Implementation of

[`WorkspaceConfigurableWidget`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md).[`applyWorkspaceView`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md#applyworkspaceview)

***

### dispose()

```ts
dispose(): void;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:852](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L852)

#### Returns

`void`

***

### filter()

```ts
filter(): void;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:384](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L384)

#### Returns

`void`

***

### getSelectedLines()

```ts
getSelectedLines(): SpectralLine[];
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:529](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L529)

#### Returns

[`SpectralLine`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/SpectralLine.md)\[]

***

### initSortedIndexMap()

```ts
initSortedIndexMap(): void;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:451](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L451)

#### Returns

`void`

***

### isValidRedshiftInput()

```ts
isValidRedshiftInput(input): boolean;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:206](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L206)

#### Parameters

##### input

`number`

#### Returns

`boolean`

***

### resetFilter()

```ts
resetFilter(): void;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:418](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L418)

#### Returns

`void`

***

### restoreWorkspaceResult()

```ts
restoreWorkspaceResult(config, isWanted?): Promise<string[]>;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:774](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L774)

Runs the saved query again, and applies the saved column settings, filters, sorting and
selected lines to the new result. The result comes from Splatalogue, so it can differ from
the saved one. The selected lines are applied only when the query returns as many lines as
before.

#### Parameters

##### config

[`WorkspaceSpectralLineQueryWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceSpectralLineQueryWidgetConfig.md)

##### isWanted?

() => `boolean`

#### Returns

`Promise`\<`string`\[]>

the problems, as sentences about the widget.

#### Implementation of

[`WorkspaceConfigurableWidget`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md).[`restoreWorkspaceResult`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md#restoreworkspaceresult)

***

### selectSingleLine()

```ts
selectSingleLine(rowIndex): void;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:232](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L232)

#### Parameters

##### rowIndex

`number`

#### Returns

`void`

***

### setColumnFilter()

```ts
setColumnFilter(filterInput, columnName): void;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:369](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L369)

#### Parameters

##### filterInput

`string`

##### columnName

`string`

#### Returns

`void`

***

### setHeaderDisplay()

```ts
setHeaderDisplay(isDisplayed, columnName): void;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:184](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L184)

#### Parameters

##### isDisplayed

`boolean`

##### columnName

`string`

#### Returns

`void`

***

### setHeaderTableColumnWidth()

```ts
setHeaderTableColumnWidth(index, width): void;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:436](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L436)

#### Parameters

##### index

`number`

##### width

`number`

#### Returns

`void`

***

### setIntensityLimitValue()

```ts
setIntensityLimitValue(intensityLimitValue): void;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:180](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L180)

#### Parameters

##### intensityLimitValue

`number`

#### Returns

`void`

***

### setQueryRange()

```ts
setQueryRange(queryRange): void;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:164](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L164)

#### Parameters

##### queryRange

`NumberRange`

#### Returns

`void`

***

### setQueryRangeByCenter()

```ts
setQueryRangeByCenter(queryRange): void;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:168](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L168)

#### Parameters

##### queryRange

`NumberRange`

#### Returns

`void`

***

### setQueryRangeType()

```ts
setQueryRangeType(queryRangeType): void;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:160](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L160)

#### Parameters

##### queryRangeType

[`SpectralLineQueryRangeType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/SpectralLineQueryRangeType.md)

#### Returns

`void`

***

### setQueryResultTableRef()

```ts
setQueryResultTableRef(ref): void;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:228](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L228)

#### Parameters

##### ref

`Table`

#### Returns

`void`

***

### setQueryUnit()

```ts
setQueryUnit(queryUnit): void;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:172](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L172)

#### Parameters

##### queryUnit

[`SpectralLineQueryUnit`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/SpectralLineQueryUnit.md)

#### Returns

`void`

***

### setRedshiftInput()

```ts
setRedshiftInput(input): void;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:199](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L199)

#### Parameters

##### input

`number`

#### Returns

`void`

***

### setRedshiftType()

```ts
setRedshiftType(redshiftType): void;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:191](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L191)

#### Parameters

##### redshiftType

[`RedshiftType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/RedshiftType.md)

#### Returns

`void`

***

### setResultTableColumnWidth()

```ts
setResultTableColumnWidth(width, columnName): void;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:429](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L429)

#### Parameters

##### width

`number`

##### columnName

`string`

#### Returns

`void`

***

### setSelectedSpectralProfiler()

```ts
setSelectedSpectralProfiler(widgetID): void;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:250](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L250)

#### Parameters

##### widgetID

`string`

#### Returns

`void`

***

### setSortingInfo()

```ts
setSortingInfo(columnName, sortingType): void;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:442](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L442)

#### Parameters

##### columnName

`string`

##### sortingType

`any`

#### Returns

`void`

***

### toggleIntensityLimit()

```ts
toggleIntensityLimit(): void;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:176](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L176)

#### Returns

`void`

***

### toWorkspaceConfig()

```ts
toWorkspaceConfig(): WorkspaceSpectralLineQueryWidgetConfig;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:692](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L692)

Returns the query settings and the result table that a workspace saves. The spectral profiler is named by its widget ID, which stays the same after a restore.

#### Returns

[`WorkspaceSpectralLineQueryWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceSpectralLineQueryWidgetConfig.md)

#### Implementation of

[`WorkspaceConfigurableWidget`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md).[`toWorkspaceConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md#toworkspaceconfig)

***

### toWorkspaceLayoutConfig()

```ts
toWorkspaceLayoutConfig(): SpectralLineQueryWidgetConfig;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:667](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L667)

#### Returns

[`SpectralLineQueryWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/SpectralLineQueryWidgetConfig.md)

#### Implementation of

[`WorkspaceLayoutConfigurable`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceLayoutConfigurable.md).[`toWorkspaceLayoutConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceLayoutConfigurable.md#toworkspacelayoutconfig)

***

### updateSortedIndexMap()

```ts
updateSortedIndexMap(): void;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:447](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L447)

#### Returns

`void`
