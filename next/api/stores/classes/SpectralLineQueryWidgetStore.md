> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: SpectralLineQueryWidgetStore

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:118](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L118)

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

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:856](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L856)

#### Returns

`SpectralLineQueryWidgetStore`

## Properties

### columnHeaders

```ts
columnHeaders: $Properties[] = [];
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:132](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L132)

***

### controlHeader

```ts
controlHeader: Map<string, ControlHeader>;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:145](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L145)

***

### filteredRowIndexes

```ts
filteredRowIndexes: number[] = [];
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:138](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L138)

***

### filterResult

```ts
filterResult: Map<number, ProcessedColumnData>;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:137](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L137)

***

### headerTableColumnWidths

```ts
headerTableColumnWidths: number[];
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:148](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L148)

***

### intensityLimitValue

```ts
intensityLimitValue: number = -5;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:130](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L130)

***

### isIntensityLimitEnabled

```ts
isIntensityLimitEnabled: boolean = true;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:129](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L129)

***

### isQuerying

```ts
isQuerying: boolean = false;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:131](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L131)

***

### numDataRows

```ts
numDataRows: number = 0;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:143](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L143)

***

### query

```ts
query: any;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:313](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L313)

***

### queryRange

```ts
queryRange: NumberRange;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:126](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L126)

***

### queryRangeByCenter

```ts
queryRangeByCenter: NumberRange;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:127](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L127)

***

### queryRangeType

```ts
queryRangeType: SpectralLineQueryRangeType = SpectralLineQueryRangeType.Range;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:125](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L125)

***

### queryResultTableRef

```ts
queryResultTableRef: any = undefined;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:135](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L135)

***

### queryUnit

```ts
queryUnit: SpectralLineQueryUnit = SpectralLineQueryUnit.MHz;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:128](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L128)

***

### redshiftInput

```ts
redshiftInput: number = 0;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:134](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L134)

***

### redshiftType

```ts
redshiftType: RedshiftType = RedshiftType.V;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:133](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L133)

***

### resultTableHeight

```ts
resultTableHeight: number | undefined = undefined;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:153](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L153)

The height of the result table, in percent of the area below the query settings. The widget records it when the user moves
the separator. It is undefined while the separator is where it starts.

***

### resultTableRestoreCount

```ts
resultTableRestoreCount: number = 0;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:155](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L155)

Changes when a workspace restore sets the height of the result table, so that the widget takes it.

***

### selectedSpectralProfilerID

```ts
selectedSpectralProfilerID: string | undefined;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:144](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L144)

***

### sortedIndexMap

```ts
sortedIndexMap: number[] = [];
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:147](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L147)

***

### sortingInfo

```ts
sortingInfo: object;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:146](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L146)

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

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:124](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L124)

#### Implementation of

[`WorkspaceConfigurableWidget`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md).[`widgetId`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md#widgetid)

***

### RESULT_TABLE_HEIGHT_DEFAULT

```ts
readonly static RESULT_TABLE_HEIGHT_DEFAULT: 60 = 60;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:122](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L122)

The height of the result table when the widget opens, in percent of the area below the query settings.

***

### RESULT_TABLE_HEIGHT_MIN

```ts
readonly static RESULT_TABLE_HEIGHT_MIN: 5 = 5;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:120](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L120)

The smallest height of the result table, in percent of the area below the query settings.

## Accessors

### displayedColumnHeaders

#### Get Signature

```ts
get displayedColumnHeaders(): $Properties[];
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:508](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L508)

##### Returns

`$Properties`\[]

***

### filters

#### Get Signature

```ts
get filters(): string[];
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:528](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L528)

##### Returns

`string`\[]

***

### fullRowIndexes

#### Get Signature

```ts
get fullRowIndexes(): number[];
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:485](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L485)

##### Returns

`number`\[]

***

### hasFilter

#### Get Signature

```ts
get hasFilter(): boolean;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:481](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L481)

##### Returns

`boolean`

***

### isRedshiftInputDisabled

#### Get Signature

```ts
get isRedshiftInputDisabled(): boolean;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:497](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L497)

##### Returns

`boolean`

***

### isXAxisRestFrameActive

#### Get Signature

```ts
get isXAxisRestFrameActive(): boolean;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:493](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L493)

##### Returns

`boolean`

***

### numSelectedLines

#### Get Signature

```ts
get numSelectedLines(): number;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:518](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L518)

##### Returns

`number`

***

### numVisibleRows

#### Get Signature

```ts
get numVisibleRows(): number;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:489](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L489)

##### Returns

`number`

***

### observedFrequencyFactor

#### Get Signature

```ts
get observedFrequencyFactor(): number;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:501](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L501)

##### Returns

`number`

***

### resultTableColumnWidths

#### Get Signature

```ts
get resultTableColumnWidths(): (number | null | undefined)[];
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:545](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L545)

##### Returns

(`number` | `null` | `undefined`)\[]

***

### resultTableInfo

#### Get Signature

```ts
get resultTableInfo(): string;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:538](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L538)

##### Returns

`string`

## Methods

### applyWorkspaceBinding()

```ts
applyWorkspaceBinding(): string[];
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:737](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L737)

#### Returns

`string`\[]

#### Implementation of

[`WorkspaceConfigurableWidget`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md).[`applyWorkspaceBinding`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md#applyworkspacebinding)

***

### applyWorkspaceConfig()

```ts
applyWorkspaceConfig(config): string[];
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:740](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L740)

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

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:687](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L687)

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

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:790](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L790)

#### Returns

`void`

#### Implementation of

[`WorkspaceConfigurableWidget`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md).[`applyWorkspaceView`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md#applyworkspaceview)

***

### dispose()

```ts
dispose(): void;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:878](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L878)

#### Returns

`void`

***

### filter()

```ts
filter(): void;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:399](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L399)

#### Returns

`void`

***

### getSelectedLines()

```ts
getSelectedLines(): SpectralLine[];
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:555](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L555)

#### Returns

[`SpectralLine`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/SpectralLine.md)\[]

***

### initSortedIndexMap()

```ts
initSortedIndexMap(): void;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:477](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L477)

#### Returns

`void`

***

### isValidRedshiftInput()

```ts
isValidRedshiftInput(input): boolean;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:209](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L209)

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

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:443](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L443)

#### Returns

`void`

***

### restoreWorkspaceResult()

```ts
restoreWorkspaceResult(config, isWanted?): Promise<string[]>;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:800](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L800)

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

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:244](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L244)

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

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:384](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L384)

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

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:187](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L187)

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

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:462](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L462)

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

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:183](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L183)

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

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:167](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L167)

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

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:171](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L171)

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

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:163](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L163)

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

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:240](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L240)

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

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:175](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L175)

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

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:202](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L202)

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

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:194](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L194)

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

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:455](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L455)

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

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:262](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L262)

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

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:468](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L468)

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

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:179](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L179)

#### Returns

`void`

***

### toWorkspaceConfig()

```ts
toWorkspaceConfig(): WorkspaceSpectralLineQueryWidgetConfig;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:718](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L718)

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

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:693](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L693)

#### Returns

[`SpectralLineQueryWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/SpectralLineQueryWidgetConfig.md)

#### Implementation of

[`WorkspaceLayoutConfigurable`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceLayoutConfigurable.md).[`toWorkspaceLayoutConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceLayoutConfigurable.md#toworkspacelayoutconfig)

***

### updateSortedIndexMap()

```ts
updateSortedIndexMap(): void;
```

Defined in: [src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:473](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts#L473)

#### Returns

`void`
