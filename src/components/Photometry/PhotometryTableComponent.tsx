import * as React from "react";
import {List, type RowComponentProps} from "react-window";
import {Classes, Icon} from "@blueprintjs/core";
import classNames from "classnames";
import {observer} from "mobx-react";

import {AppStore} from "stores";

import "./PhotometryTableComponent.scss";

const ROW_HEIGHT = 26;
/** At both sides of a cell together */
const CELL_PADDING = 12;
/** An icon beside a text */
const ICON_WIDTH = 18;

/** A column of the table. Those without anything to show are left out by the caller. */
export interface PhotometryColumn {
    id: string;
    header: string;
    /** The texts of the rows. They give the width. */
    texts: readonly string[];
    /** Draws a cell with more than its text */
    render?: (row: number) => React.ReactNode;
    /** The width in pixels of a column whose texts do not give it */
    width?: number;
    /** Whether a cell has an input, so that a click in it does not choose the row */
    isInput?: boolean;
    /** The order of the rows by this column, if they are in it. Left out if the table cannot be sorted by it */
    order?: "ascending" | "descending" | "none";
}

interface PhotometryTableProps {
    columns: readonly PhotometryColumn[];
    rowCount: number;
    /** The rows that are chosen, or on the screen */
    isCurrent: (row: number) => boolean;
    /** Whether a row is pale */
    isPale?: (row: number) => boolean;
    onRowClick: (row: number) => void;
    onSort?: (id: string) => void;
    testId: string;
}

type RowProps = {table: PhotometryTableProps};

/** Returns the width of a column with its longest text. */
function widthOf({header, texts, width}: PhotometryColumn): string {
    const longest = texts.reduce((max, {length}) => Math.max(max, length), header.length);
    return width === undefined ? `calc(${longest}ch + ${ICON_WIDTH + CELL_PADDING}px)` : `${width}px`;
}

const Row = observer(({index, style, table}: RowComponentProps<RowProps>) => {
    const {columns, isCurrent, isPale, onRowClick, testId} = table;
    return (
        <div className={classNames("photometry-row", {current: isCurrent(index), "is-pale": isPale?.(index)})} style={style} onClick={() => onRowClick(index)} data-testid={`${testId}-row`}>
            {columns.map(({id, texts, render, isInput}) => (
                <div key={id} className={classNames("cell", id, {"is-input": isInput})} style={{width: `var(--${id}-width)`}} onClick={isInput ? ev => ev.stopPropagation() : undefined}>
                    {render ? render(index) : <span className="text">{texts[index]}</span>}
                </div>
            ))}
        </div>
    );
});

/** A table whose rows the user chooses. It draws only the rows on the screen, because a cube can have many times. */
export const PhotometryTableComponent = observer((props: PhotometryTableProps) => {
    const {columns, rowCount, onSort, testId} = props;
    // The rows scroll in both directions, and the header follows them to the sides.
    const headerRef = React.useRef<HTMLDivElement>(null);
    const handleScroll = (ev: React.UIEvent<HTMLDivElement>) => {
        if (headerRef.current) {
            headerRef.current.scrollLeft = ev.currentTarget.scrollLeft;
        }
    };
    const widths = Object.fromEntries(columns.map(column => [`--${column.id}-width`, widthOf(column)])) as React.CSSProperties;
    return (
        <div className={classNames("photometry-table", {[Classes.DARK]: AppStore.Instance.isDarkTheme})} style={widths}>
            <div className="photometry-table-header" ref={headerRef} data-testid={`${testId}-header`}>
                {columns.map(({id, header, order}) =>
                    order && onSort ? (
                        <button key={id} type="button" className={`cell ${id}`} style={{width: `var(--${id}-width)`}} onClick={() => onSort(id)}>
                            <b>{header}</b>
                            {order !== "none" && <Icon icon={order === "descending" ? "chevron-down" : "chevron-up"} size={12} />}
                        </button>
                    ) : (
                        <div key={id} className={`cell ${id}`} style={{width: `var(--${id}-width)`}}>
                            <b>{header}</b>
                        </div>
                    )
                )}
            </div>
            <List className="photometry-table-rows" onScroll={handleScroll} rowComponent={Row} rowCount={rowCount} rowHeight={ROW_HEIGHT} rowProps={{table: props}} />
        </div>
    );
});
