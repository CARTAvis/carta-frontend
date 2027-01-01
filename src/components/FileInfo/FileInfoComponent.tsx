import * as React from "react";
import {List} from "react-window";
import {
    Button,
    ButtonGroup,
    Classes,
    ControlGroup,
    Divider,
    FormGroup,
    HTMLSelect,
    Icon,
    InputGroup,
    NonIdealState,
    type OptionProps,
    PopoverInteractionKind,
    PopoverNext,
    Pre,
    Spinner,
    Tab,
    type TabId,
    Tabs,
    Text,
    Tooltip
} from "@blueprintjs/core";
import {CARTA} from "carta-protobuf";
import classNames from "classnames";
import {action, makeObservable, observable} from "mobx";
import {observer} from "mobx-react";

import {ImageSaveComponent, RegionSelectComponent} from "components/Dialogs";
import {SimpleTableComponent, type SimpleTableComponentProps} from "components/Shared";
import {FileInfoType} from "enums";
import {GetComputedEntriesForDisplay, GetHeaderRowPrefix, GetHeaderRows, GetHeaderRowText, GetMetadataRows, type HeaderRow} from "models";
import {AppStore} from "stores";
import {exportTxtFile} from "utilities";

import "./FileInfoComponent.scss";

/** The number of rows to keep outside the visible part, so that a selection can go on while the list scrolls. */
const OVERSCAN_COUNT = 1000;

/** The general reasons why an image cannot be opened, in the order that they are shown */
const UNREADABLE_REASONS: readonly [CARTA.UnreadableKind, string][] = [
    [CARTA.UnreadableKind.UNREADABLE_NOT_SUPPORTED, "This kind of data is not supported"],
    [CARTA.UnreadableKind.UNREADABLE_DAMAGED, "The data is incomplete or damaged"],
    [CARTA.UnreadableKind.UNREADABLE_IN_OTHER_FILES, "The data is in other files"],
    [CARTA.UnreadableKind.UNREADABLE_OTHER, "The image cannot be read"]
];

/** The width in pixels of a level of the tree of metadata */
const INDENT = 16;

/**
 * Copies the selected rows with a line break between them. The rows have an absolute position, and the browser
 * puts no line break between such elements. A row of a group gets its full name, such as `exposure.start_time`, unless only
 * a part of one row is selected.
 */
const HandleHeaderCopy = (ev: React.ClipboardEvent<HTMLElement>) => {
    const selection = window.getSelection();
    if (!selection?.rangeCount || selection.isCollapsed) {
        return;
    }
    const range = selection.getRangeAt(0);
    const rows = [...ev.currentTarget.querySelectorAll("[data-header-row]")].filter(row => range.intersectsNode(row));
    const lines = rows.map(row => {
        const part = document.createRange();
        part.selectNodeContents(row);
        const text = part.toString();
        if (part.comparePoint(range.startContainer, range.startOffset) === 0) {
            part.setStart(range.startContainer, range.startOffset);
        }
        const hasStart = part.toString() === text;
        if (part.comparePoint(range.endContainer, range.endOffset) === 0) {
            part.setEnd(range.endContainer, range.endOffset);
        }
        const line = part.toString().trimEnd();
        const prefix = hasStart && (rows.length > 1 || line === text.trimEnd()) ? row.getAttribute("data-header-row") : "";
        return `${prefix}${line}`;
    });
    if (lines.length > 0) {
        ev.clipboardData.setData("text/plain", lines.join("\n"));
        ev.preventDefault();
    }
};

@observer
export class FileInfoComponent extends React.Component<{
    infoTypes: FileInfoType[];
    HDUOptions?: {HDUList: OptionProps[]; handleSelectedHDUChange: (hdu: string) => void};
    /** The images of the file that cannot be opened, each with the reason */
    unreadableImages?: CARTA.UnreadableImage.$Properties[];
    fileInfoExtended: CARTA.FileInfoExtended.$Properties | null;
    regionFileInfo: string;
    catalogFileInfo: CARTA.CatalogFileInfo.$Properties | null;
    selectedTab: TabId;
    handleTabChange: (tab: TabId) => void;
    isLoading: boolean;
    errorMessage: string;
    catalogHeaderTable?: SimpleTableComponentProps;
    selectedFile?: CARTA.FileInfo.$Properties | CARTA.CatalogFileInfo.$Properties;
    /** The text of the header search to open the search with, as a workspace restore gives it. Undefined opens no search. */
    searchString?: string;
    /** Called with the text of the header search, or with undefined when the search closes. */
    onSearchChange?: (searchString: string | undefined) => void;
}> {
    /** The list of images that is unfolded. Another file has another list, which is folded again. */
    @observable.ref unfoldedImages: CARTA.UnreadableImage.$Properties[] | undefined = undefined;
    @observable searchString: string = "";
    @observable matchedIter: number = 0;
    @observable isMouseEntered: boolean = false;
    /** The full names of the groups of metadata that show their rows. They stay open for the next file. */
    @observable.ref openGroups: ReadonlySet<string> = new Set();

    private isSearchOpened: boolean = false;
    /** The search text that the component opens with. It is applied when the search opens, and then forgotten. */
    private pendingSearchString: string | undefined;
    /**
     * Whether the search is open when the component mounts. It does not change later. The popover
     * of the search sets its open state again each time this value changes, so a value that changes
     * would close the search.
     */
    private readonly isSearchOpenedOnMount: boolean;
    private isScrollPending: boolean = false;
    private matchedTotal: number = 0;
    private matchedIterLocation: {line: number; num: number} = {line: -1, num: -1};
    private selectedFile: CARTA.FileInfo.$Properties | CARTA.CatalogFileInfo.$Properties | undefined;
    private splitLengthArray: Array<Array<number>> = [];
    private matchedLocationArray: Array<{line: number; num: number}> = [];
    private listRef = React.createRef<any>();
    private clickMatchedTimer: ReturnType<typeof setInterval> | undefined;
    private clickMatchedTimerStart: ReturnType<typeof setTimeout> | undefined;

    @action onMouseEnter = () => {
        this.isMouseEntered = true;
    };

    @action onMouseLeave = () => {
        this.isMouseEntered = false;
    };

    @action private openAll = (groups: string[]) => {
        if (groups.some(group => !this.openGroups.has(group))) {
            this.openGroups = new Set([...this.openGroups, ...groups]);
        }
    };

    @action private toggleGroup = (group: string) => {
        const groups = new Set(this.openGroups);
        if (!groups.delete(group)) {
            groups.add(group);
        }
        this.openGroups = groups;
    };

    /**
     * All rows of the header, also those of closed groups. A file with metadata of its own has no header: the backend makes
     * the entries, so they are not shown.
     */
    private get headerRows(): HeaderRow[] {
        const {metadata, headerEntries} = this.props.fileInfoExtended ?? {};
        return metadata?.length ? GetMetadataRows(metadata) : GetHeaderRows(headerEntries ?? []);
    }

    /** The rows that are not in a closed group, each with its place among all rows */
    private getVisibleRows = (rows: HeaderRow[]) => rows.map((row, line) => ({row, line})).filter(({row}) => row.parents.every(group => this.openGroups.has(group)));

    @action resetSearchString = () => {
        this.searchString = "";
    };

    @action setSearchString = (inputSearchString: string) => {
        this.searchString = inputSearchString.replace("\b", "");
    };

    @action resetMatchedIter = () => {
        this.matchedIter = 0;
    };

    @action addMatchedIter = () => {
        if (this.matchedIter === 0) {
            return;
        } else if (this.matchedIter >= this.matchedTotal) {
            this.matchedIter = 1;
        } else {
            this.matchedIter += 1;
        }
    };

    @action minusMatchedIter = () => {
        if (this.matchedIter === 0) {
            return;
        } else if (this.matchedIter === 1) {
            this.matchedIter = this.matchedTotal;
        } else {
            this.matchedIter -= 1;
        }
    };

    @action initMatchedIter = () => {
        this.matchedIter = this.matchedTotal > 0 ? 1 : 0;
    };

    @action addMatchedTotal = (inputNum: number) => {
        this.matchedTotal += inputNum;
    };

    private updateMatchedIterLocation = () => {
        this.matchedIterLocation = this.matchedTotal > 0 ? this.matchedLocationArray[this.matchedIter - 1] : {line: -1, num: -1};
        this.openAll(this.headerRows[this.matchedIterLocation.line]?.parents ?? []);
        // The rows of a group that opens are there after the next update.
        this.isScrollPending = true;
        this.forceUpdate();
    };

    // scrollToItem() scroll to positions without the effect of padding
    // calculate the correct positions and use scrollTo() instead
    private scrollToPosition = () => {
        const index = this.getVisibleRows(this.headerRows).findIndex(({line}) => line === this.matchedIterLocation.line);
        if (index >= 0) {
            this.listRef.current?.scrollToRow({index, align: "center"});
        }
    };

    private handleSearchPanelClicked = (isOpened: boolean) => {
        this.isSearchOpened = isOpened ? true : false;
        this.resetSearchString();
        this.resetMatchedIter();
        this.matchedTotal = 0;
        this.matchedIterLocation = {line: -1, num: -1};
        if (isOpened && this.pendingSearchString) {
            this.search(this.pendingSearchString);
        }
        this.pendingSearchString = undefined;
        this.props.onSearchChange?.(isOpened ? this.searchString : undefined);
    };

    private handleSearchStringChanged = (ev: React.ChangeEvent<HTMLInputElement>) => {
        this.search(ev.target.value);
    };

    /** Finds the text in the header, and scrolls to the first match. */
    private search = (searchString: string) => {
        this.setSearchString(searchString);
        this.props.onSearchChange?.(this.searchString);
        this.resetMatchedIter();
        this.matchedTotal = 0;

        if (this.searchString !== "") {
            // RegExp ignores the difference of lettercase; use special characters as normal strings by putting \ in the front
            const searchStringRegExp = new RegExp(this.searchString.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
            this.splitLengthArray = [];
            this.matchedLocationArray = [];

            const rows = this.headerRows;
            rows.forEach((row, index) => {
                const splitString = GetHeaderRowText(row).split(searchStringRegExp);
                this.splitLengthArray.push(splitString.map(value => value.length));
                this.matchedTotal += splitString.length - 1;
                if (splitString.length > 1) {
                    let numIter = 0;
                    while (numIter < splitString.length - 1) {
                        this.matchedLocationArray.push({line: index, num: numIter});
                        numIter += 1;
                    }
                }
            });

            this.openAll(this.matchedLocationArray.flatMap(({line}) => rows[line].parents));
            this.initMatchedIter();
            this.updateMatchedIterLocation();
        }
    };

    // mode 1/-1: one step forward/backward, 99/-99: continuously forward/backward, 0: stop
    private handleClickMatched = (mode: number, keyEvent?) => {
        if ((keyEvent && keyEvent.key !== "Enter") || this.searchString === "") {
            return;
        }
        if (mode === 0) {
            clearTimeout(this.clickMatchedTimerStart);
            this.clickMatchedTimerStart = undefined;
            clearInterval(this.clickMatchedTimer);
            this.clickMatchedTimer = undefined;
        } else {
            const clickMatched = () => {
                if (mode === -1 || mode === -99) {
                    this.minusMatchedIter();
                } else {
                    this.addMatchedIter();
                }
                this.updateMatchedIterLocation();
            };

            if (mode === 99 || mode === -99) {
                clickMatched();
                this.clickMatchedTimerStart = setTimeout(() => {
                    this.clickMatchedTimer = setInterval(clickMatched, 100);
                }, 500);
            } else if (mode === 1 || mode === -1) {
                clickMatched();
            } else {
                return;
            }
        }
    };

    constructor(props) {
        super(props);
        makeObservable(this);
        this.pendingSearchString = props.searchString;
        this.isSearchOpenedOnMount = props.searchString !== undefined;
    }

    componentDidMount() {
        if (this.pendingSearchString !== undefined) {
            this.isSearchOpened = true;
            this.search(this.pendingSearchString);
        }
    }

    componentWillUnmount() {
        clearTimeout(this.clickMatchedTimerStart);
        this.clickMatchedTimerStart = undefined;
        clearInterval(this.clickMatchedTimer);
        this.clickMatchedTimer = undefined;
    }

    componentDidUpdate(prevProps: Readonly<{fileInfoExtended: CARTA.FileInfoExtended.$Properties | null}>) {
        if (this.isSearchOpened && this.searchString !== "" && prevProps.fileInfoExtended !== this.props.fileInfoExtended) {
            this.search(this.searchString);
        }
        if (this.isScrollPending) {
            this.isScrollPending = false;
            this.scrollToPosition();
        }
    }

    private renderInfoTabs = () => {
        const infoTypes = this.props.infoTypes;
        const tabEntries = infoTypes.map(infoType => {
            switch (infoType) {
                case FileInfoType.IMAGE_FILE:
                    return <Tab key={infoType} id={infoType} title="File Information" data-testid={"file-information-tab-title"} />;
                case FileInfoType.IMAGE_HEADER:
                    return <Tab key={infoType} id={infoType} title="Header" />;
                case FileInfoType.SAVE_IMAGE:
                    return <Tab key={infoType} id={infoType} title="Save Image" />;
                case FileInfoType.CATALOG_FILE:
                    return <Tab key={infoType} id={infoType} title="Catalog Information" />;
                case FileInfoType.CATALOG_HEADER:
                    return <Tab key={infoType} id={infoType} title="Catalog Header" />;
                case FileInfoType.REGION_FILE:
                    return <Tab key={infoType} id={infoType} title="Region Information" />;
                case FileInfoType.SELECT_REGION:
                    return <Tab key={infoType} id={infoType} title="Select Regions" />;
                default:
                    return "";
            }
        });
        return (
            <Tabs id="file-info-tabs" onChange={value => this.props.handleTabChange(value)} selectedTabId={this.props.selectedTab}>
                {tabEntries}
            </Tabs>
        );
    };

    private renderHDUList = () => {
        return this.props.HDUOptions && this.props.HDUOptions.HDUList?.length > 1 ? (
            <ControlGroup vertical={false}>
                <Divider />
                <FormGroup inline={true} label="HDU">
                    <HTMLSelect options={this.props.HDUOptions.HDUList} onChange={ev => this.props.HDUOptions?.handleSelectedHDUChange(ev.currentTarget.value)} />
                </FormGroup>
            </ControlGroup>
        ) : undefined;
    };

    private renderUnreadableImages = () => {
        const images = this.props.unreadableImages ?? [];
        const isUnfolded = images === this.unfoldedImages;
        const groups = UNREADABLE_REASONS.map(([kind, text]) => ({text, images: images.filter(image => (UNREADABLE_REASONS.some(([known]) => known === image.kind) ? image.kind : CARTA.UnreadableKind.UNREADABLE_OTHER) === kind)}));
        return (
            <div className="unreadable-images" data-testid="unreadable-images">
                <Button
                    variant="minimal"
                    size="small"
                    icon={isUnfolded ? "chevron-down" : "chevron-right"}
                    text={images.length === 1 ? "1 image of the file cannot be opened" : `${images.length} images of the file cannot be opened`}
                    aria-expanded={isUnfolded}
                    onClick={action(() => (this.unfoldedImages = isUnfolded ? undefined : images))}
                />
                {isUnfolded && (
                    <div className="unreadable-groups">
                        {groups
                            .filter(group => group.images.length > 0)
                            .map(group => (
                                <div key={group.text}>
                                    <b>{group.text}</b>
                                    <div>
                                        {group.images.map(({name, reason}, index) => (
                                            <React.Fragment key={index}>
                                                {index > 0 && ", "}
                                                <Tooltip content={reason ?? ""} disabled={!reason} popoverClassName="unreadable-reason">
                                                    <span tabIndex={reason ? 0 : undefined}>{name}</span>
                                                </Tooltip>
                                            </React.Fragment>
                                        ))}
                                    </div>
                                </div>
                            ))}
                    </div>
                )}
            </div>
        );
    };

    private renderInfoPanel = () => {
        switch (this.props.selectedTab) {
            // Here is only controls for save, no need to wait file info
            case FileInfoType.SAVE_IMAGE:
            case FileInfoType.SELECT_REGION:
                if (!AppStore.Instance.activeFrame) {
                    return <NonIdealState icon={"folder-open"} title={"No file loaded"} description={"Load a file using the menu"} />;
                }
                break;
            // Check if loading file
            default:
                if (this.props.isLoading) {
                    return <NonIdealState className="non-ideal-state-file" icon={<Spinner className="astLoadingSpinner" />} title="Loading file info..." />;
                } else if (this.props.errorMessage) {
                    return <NonIdealState className="non-ideal-state-file" icon="document" title="Cannot open file!" description={this.props.errorMessage + " Select another file from the folder."} />;
                } else if (!this.props.fileInfoExtended && !this.props.regionFileInfo && !this.props.catalogFileInfo) {
                    return <NonIdealState className="non-ideal-state-file" icon="document" title="No file selected." description="Select a file from the folder." />;
                }
                break;
        }
        switch (this.props.selectedTab) {
            case FileInfoType.SAVE_IMAGE:
                return <ImageSaveComponent />;
            case FileInfoType.SELECT_REGION:
                return <RegionSelectComponent />;
            case FileInfoType.IMAGE_FILE:
                return this.renderImageHeaderList(GetHeaderRows(GetComputedEntriesForDisplay(this.props.fileInfoExtended)));
            case FileInfoType.IMAGE_HEADER:
                return this.renderImageHeaderList(this.headerRows);
            case FileInfoType.REGION_FILE:
                return <Pre className="file-info-pre">{this.props.regionFileInfo}</Pre>;
            case FileInfoType.CATALOG_FILE:
                return (
                    <Pre className="file-info-pre">
                        <Text>{this.props.catalogFileInfo?.description}</Text>
                    </Pre>
                );
            case FileInfoType.CATALOG_HEADER:
                if (this.props.catalogHeaderTable) {
                    return (
                        <Pre className="file-header-table">
                            <SimpleTableComponent {...this.props.catalogHeaderTable} />
                        </Pre>
                    );
                }
                return "";
            default:
                return "";
        }
    };

    private highlightString = (index: number, row: HeaderRow) => {
        const {name, value, comment} = row;
        const text = GetHeaderRowText(row);
        if (!isFinite(index) || index < 0 || !name) {
            return null;
        }

        // A new header has no matches until componentDidUpdate searches it.
        const splitLength = this.splitLengthArray[index] ?? [];
        const nameValueLength = name.length + 3 + value.length;
        const highlightedString: React.ReactNode[] = [];
        let keyIter = 0; // add unique keys to span to avoid warning
        let highlightClassName = "";
        let typeClassName = "header-name";
        let usedLength = 0;

        const addHighlightedString = (sliceStart: number, sliceEnd: number) => {
            if (!isFinite(sliceStart) || !isFinite(sliceEnd)) {
                return;
            }
            highlightedString.push(
                <span className={typeClassName + highlightClassName} key={keyIter.toString()}>
                    {text.slice(sliceStart, sliceEnd)}
                </span>
            );
            keyIter += 1;
            return;
        };

        splitLength.forEach((arrayValue, arrayIndex) => {
            highlightClassName = "";
            for (const addLength of [arrayValue, this.searchString.length]) {
                const formerUsedLength = usedLength;
                usedLength += addLength;

                if (text === name) {
                    addHighlightedString(formerUsedLength, formerUsedLength + addLength);
                    // the string includes name, value, and comment
                } else if (comment && typeClassName === "header-name" && usedLength >= nameValueLength) {
                    addHighlightedString(formerUsedLength, name.length);
                    typeClassName = "header-value";
                    addHighlightedString(name.length, nameValueLength);
                    typeClassName = "header-comment";
                    addHighlightedString(nameValueLength, formerUsedLength + addLength);
                    // the string includes name and value
                } else if (typeClassName === "header-name" && usedLength >= name.length) {
                    addHighlightedString(formerUsedLength, name.length);
                    typeClassName = "header-value";
                    addHighlightedString(name.length, formerUsedLength + addLength);
                    // the string includes value and comment
                } else if (comment && typeClassName === "header-value" && usedLength > nameValueLength) {
                    addHighlightedString(formerUsedLength, nameValueLength);
                    typeClassName = "header-comment";
                    addHighlightedString(nameValueLength, formerUsedLength + addLength);
                } else {
                    addHighlightedString(formerUsedLength, formerUsedLength + addLength);
                }

                if (index === this.matchedIterLocation.line && arrayIndex === this.matchedIterLocation.num) {
                    highlightClassName = " info-highlight-selected";
                } else {
                    highlightClassName = " info-highlight";
                }
            }
        });
        highlightedString.pop();
        return highlightedString;
    };

    private renderImageHeaderList = (rows: HeaderRow[]) => {
        if (this.props.selectedFile !== this.selectedFile) {
            this.isSearchOpened = false;
        }
        this.selectedFile = this.props.selectedFile;

        const visibleRows = this.getVisibleRows(rows);
        const hasGroups = rows.some(row => row.group);
        const renderHeaderRow = ({index, style: listStyle}) => {
            if (index < 0 || index >= visibleRows.length) {
                return null;
            }
            const {row: header, line} = visibleRows[index];
            const isSearching = this.isSearchOpened && this.props.selectedTab === FileInfoType.IMAGE_HEADER && this.searchString !== "";
            const style = hasGroups ? {...listStyle, paddingLeft: INDENT / 2 + header.parents.length * INDENT + (header.group ? 0 : INDENT)} : listStyle;
            const group = header.group;
            if (group) {
                const isOpen = this.openGroups.has(group);
                const handleKeyDown = (ev: React.KeyboardEvent) => {
                    if (ev.key === "Enter" || ev.key === " ") {
                        ev.preventDefault();
                        this.toggleGroup(group);
                    }
                };
                return (
                    <div style={style} className="header-entry header-group" role="button" tabIndex={0} aria-expanded={isOpen} onClick={() => this.toggleGroup(group)} onKeyDown={handleKeyDown} data-testid={"header-group-" + group}>
                        <Icon icon={isOpen ? "chevron-down" : "chevron-right"} size={INDENT} />
                        {isSearching ? this.highlightString(line, header) : <span className="header-name">{header.name}</span>}
                        <span className="header-comment"> ({header.count})</span>
                    </div>
                );
            }
            const prefix = GetHeaderRowPrefix(header);
            if (isSearching) {
                return (
                    <div style={style} className="header-entry" data-header-row={prefix}>
                        {this.highlightString(line, header)}
                    </div>
                );
            } else {
                if (header.name === "END") {
                    return <div style={style} className="header-name" data-header-row={prefix}>{`${header.name}`}</div>;
                } else {
                    return (
                        <div style={style} className="header-entry" data-header-row={prefix} data-testid={"header-entry-" + line}>
                            <span className="header-name">{header.name}</span>
                            <span className="header-value"> = {`${header.value}`}</span>
                            {header.comment && <span className="header-comment"> / {header.comment} </span>}
                        </div>
                    );
                }
            }
        };

        return (
            <List
                className={classNames("header-list", Classes.CODE_BLOCK)}
                rowComponent={renderHeaderRow}
                rowCount={visibleRows.length}
                rowHeight={18}
                rowProps={{} as any}
                overscanCount={OVERSCAN_COUNT}
                onCopy={HandleHeaderCopy}
                listRef={this.listRef as any}
            />
        );
    };

    private renderHeaderToolbar = () => {
        const searchIter = (
            <ButtonGroup className="header-search">
                <span className="header-search-iter">
                    &nbsp;{this.matchedIter} of {this.matchedTotal}&nbsp;
                </span>
                <Button
                    icon="caret-left"
                    variant="minimal"
                    onMouseDown={() => this.handleClickMatched(-99)}
                    onMouseUp={() => this.handleClickMatched(0)}
                    onKeyDown={ev => this.handleClickMatched(-1, ev)}
                    disabled={this.matchedIter === 0 || this.matchedTotal === 1 ? true : false}
                />
                <Button
                    icon="caret-right"
                    variant="minimal"
                    onMouseDown={() => this.handleClickMatched(99)}
                    onMouseUp={() => this.handleClickMatched(0)}
                    onKeyDown={ev => this.handleClickMatched(1, ev)}
                    disabled={this.matchedIter === 0 || this.matchedTotal === 1 ? true : false}
                />
            </ButtonGroup>
        );

        const searchBarPopperDistance = 200;

        return !this.props.isLoading && !this.props.errorMessage && this.props.fileInfoExtended && this.props.selectedTab === FileInfoType.IMAGE_HEADER ? (
            <ButtonGroup className="header-search-button" style={{opacity: this.isMouseEntered || this.isSearchOpened ? 1 : 0}}>
                <PopoverNext
                    placement="left"
                    shouldReturnFocusOnClose={false}
                    defaultIsOpen={this.isSearchOpenedOnMount}
                    interactionKind={PopoverInteractionKind.CLICK_TARGET_ONLY}
                    usePortal={false}
                    arrow={false}
                    middleware={{
                        offset: {mainAxis: searchBarPopperDistance}
                    }}
                    onOpening={() => this.handleSearchPanelClicked(true)}
                    onClosing={() => this.handleSearchPanelClicked(false)}
                    content={
                        <InputGroup
                            className="header-search-input"
                            autoFocus={true}
                            placeholder={"Search text"}
                            value={this.searchString}
                            leftIcon="search-text"
                            rightElement={searchIter}
                            onChange={this.handleSearchStringChanged}
                            onKeyDown={ev => this.handleClickMatched(1, ev)}
                        />
                    }
                >
                    <Button icon="search-text"></Button>
                </PopoverNext>
                <Button icon="th" onClick={this.exportHeader}></Button>
            </ButtonGroup>
        ) : null;
    };

    private exportHeader = () => {
        const computedEntries = this.props.fileInfoExtended?.computedEntries;
        if (!computedEntries?.[0]?.value) {
            return;
        }
        const imageName = `${computedEntries[0].value}-Header`;
        let content = "";
        content += `# ${computedEntries[0].value}\n`;
        for (const row of this.headerRows.filter(row => !row.group)) {
            content += `${GetHeaderRowPrefix(row)}${GetHeaderRowText(row)}\n`;
        }
        exportTxtFile(imageName, content);
    };

    render() {
        const hasUnreadableImages = this.props.selectedTab === FileInfoType.IMAGE_FILE && !this.props.isLoading && !this.props.errorMessage && !!this.props.unreadableImages?.length;
        return (
            <div className={classNames("file-info", {"has-unreadable-images": hasUnreadableImages})} onMouseEnter={this.onMouseEnter} onMouseLeave={this.onMouseLeave} data-testid="file-info">
                <div className="file-info-panel-top">
                    {this.renderInfoTabs()}
                    {this.renderHDUList()}
                </div>
                {hasUnreadableImages && this.renderUnreadableImages()}
                {this.renderInfoPanel()}
                {this.renderHeaderToolbar()}
            </div>
        );
    }
}
