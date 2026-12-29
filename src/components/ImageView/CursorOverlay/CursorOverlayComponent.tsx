import type {CSSProperties} from "react";
import * as React from "react";
import classNames from "classnames";
import {observer} from "mobx-react";
import type {CursorInfo, SpectralInfo} from "models";

import {formatNumber, getNumberFormat, isAstBadPoint, toFixed, withUnit} from "utilities";

import "./CursorOverlayComponent.scss";

class CursorOverlayProps {
    cursorInfo?: CursorInfo;
    cursorValue: number;
    /** The number of decimals of the value in exponential form */
    decimals: number;
    isValueCurrent: boolean;
    spectralInfo: SpectralInfo;
    isDocked: boolean;
    width: number;
    top?: number;
    bottom?: number;
    left?: number;
    right?: number;
    height?: number;
    unit?: string;
    currentStokes?: string;
    hasCursorValueToPercentage?: boolean;
    isPreview?: boolean;
    isVisible?: boolean;
    /** Called with the size of the shown information when it changes, and with 0 when it is hidden or removed. */
    onSizeChanged?: (width: number, height: number) => void;
}

@observer
export class CursorOverlayComponent extends React.Component<CursorOverlayProps> {
    private readonly divRef = React.createRef<HTMLDivElement>();
    private resizeObserver: ResizeObserver | undefined;

    componentDidMount() {
        this.reportSize();
        if (this.divRef.current && typeof ResizeObserver !== "undefined") {
            this.resizeObserver = new ResizeObserver(this.reportSize);
            this.resizeObserver.observe(this.divRef.current);
        }
    }

    componentDidUpdate(prevProps: CursorOverlayProps) {
        if (prevProps.isVisible !== this.props.isVisible) {
            this.reportSize();
        }
    }

    componentWillUnmount() {
        this.resizeObserver?.disconnect();
        this.props.onSizeChanged?.(0, 0);
    }

    private reportSize = () => {
        const div = this.divRef.current;
        const isShown = div && this.props.isVisible !== false;
        this.props.onSizeChanged?.(isShown ? div.offsetWidth : 0, isShown ? div.offsetHeight : 0);
    };

    render() {
        const cursorInfo = this.props.cursorInfo;
        const posImageSpace = cursorInfo?.posImageSpace;
        const infoStrings: string[] = [];
        if (cursorInfo) {
            if (cursorInfo.infoWCS) {
                infoStrings.push(`WCS: (${cursorInfo.infoWCS.x}, ${cursorInfo.infoWCS.y})`);
            }
            if (posImageSpace && !isAstBadPoint(posImageSpace)) {
                const {extraCoordinateDigits} = getNumberFormat();
                infoStrings.push(`Image: (${toFixed(posImageSpace.x, extraCoordinateDigits)}, ${toFixed(posImageSpace.y, extraCoordinateDigits)})`);
            }
        }
        if (this.props.cursorValue !== undefined) {
            const {cursorValue, decimals, unit, hasCursorValueToPercentage} = this.props;
            // The space keeps the place of a minus sign.
            const number = `${cursorValue >= 0 ? " " : ""}${formatNumber(cursorValue, decimals + 1)}`;
            let valueString = `Value: ${hasCursorValueToPercentage ? `${toFixed(cursorValue, 1)} %` : withUnit(number, unit)}`;
            if (isNaN(this.props.cursorValue)) {
                valueString = "NaN";
            }
            if (!this.props.isValueCurrent) {
                valueString += "*";
            } else if (this.props.isPreview) {
                valueString += "~";
            } else {
                valueString += " ";
            }
            infoStrings.push(valueString);
        }
        if (this.props.spectralInfo.spectralString) {
            infoStrings.push(this.props.spectralInfo.spectralString);
            if (this.props.spectralInfo.freqString) {
                infoStrings.push(this.props.spectralInfo.freqString);
            }
            if (this.props.spectralInfo.velocityString) {
                infoStrings.push(this.props.spectralInfo.velocityString);
            }
        }
        if (this.props.currentStokes) {
            infoStrings.push(`Polarization: ${this.props.currentStokes}`);
        }

        const height = this.props.height !== undefined && this.props.height >= 0 ? this.props.height : 20;

        const styleProps: CSSProperties = {
            lineHeight: height + "px"
        };

        if (this.props.left !== undefined && this.props.right !== undefined && (this.props.left > 0 || this.props.right > 0)) {
            styleProps.width = this.props.width - this.props.left - this.props.right;
        }

        if (this.props.top !== undefined) {
            styleProps.top = this.props.top;
        } else if (this.props.bottom !== undefined) {
            styleProps.bottom = this.props.bottom;
        }

        if (this.props.left !== undefined) {
            styleProps.left = this.props.left;
        }

        const className = classNames("cursor-overlay-div", {docked: this.props.isDocked});
        const infoContent =
            infoStrings.length > 0 ? (
                infoStrings.map((info, index) => (
                    <span key={index} className="cursor-info-item">
                        {info}
                        {index < infoStrings.length - 1 && ";\u00a0"}
                    </span>
                ))
            ) : (
                <span>{"\u00a0"}</span>
            );

        return (
            <div ref={this.divRef} className={className} style={{...styleProps, visibility: this.props.isVisible === false ? "hidden" : "visible"}} data-testid="viewer-cursor-info-bar">
                {infoContent}
            </div>
        );
    }
}
