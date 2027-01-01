import * as React from "react";
import {Circle, Layer, Rect, Stage} from "react-konva";
import {Button, Colors, FormGroup} from "@blueprintjs/core";
import type Konva from "konva";
import {observer} from "mobx-react";

import {SafeNumericInput} from "components/Shared";
import {clamp, PendingElementFrame} from "utilities";
import {setupKonvaPopoutDragListeners} from "utilities/konva/popoutDrag";

const DOUBLE_CLICK_THRESHOLD = 300;

interface BiasContrastSelectComponentProps {
    bias: number;
    contrast: number;
    setBias: (bias: number) => void;
    setContrast: (contrast: number) => void;
    setBiasContrast: (bias: number, contrast: number) => void;
    resetBias: () => void;
    resetContrast: () => void;
    boardWidth: number;
    boardHeight: number;
    biasMin: number;
    biasMax: number;
    contrastMin: number;
    contrastMax: number;
}

@observer
export class BiasContrastSelectComponent extends React.Component<BiasContrastSelectComponentProps> {
    private updateValuesTimer: ReturnType<typeof setTimeout> | undefined;
    private readonly updateValuesFrame = new PendingElementFrame();
    private pendingValuesPoint: {x: number; y: number} | undefined;
    private stageRef: Konva.Stage | null = null;
    private popoutDragCleanup: (() => void) | null = null;

    private setValuesFromPoint = (x: number, y: number): void => {
        const bias = (clamp(x, 0, this.props.boardWidth) / this.props.boardWidth) * (this.props.biasMax - this.props.biasMin) + this.props.biasMin;
        const contrast = this.props.contrastMax - (clamp(y, 0, this.props.boardHeight) / this.props.boardHeight) * (this.props.contrastMax - this.props.contrastMin);
        this.props.setBiasContrast(bias, contrast);
    };

    private cancelClickUpdate = (): void => {
        clearTimeout(this.updateValuesTimer);
        this.updateValuesTimer = undefined;
    };

    private cancelDragUpdate = (): void => {
        this.updateValuesFrame.cancel();
        this.pendingValuesPoint = undefined;
    };

    private scheduleClickValues = (x: number, y: number): void => {
        this.cancelClickUpdate();
        this.updateValuesTimer = setTimeout(() => {
            this.updateValuesTimer = undefined;
            this.setValuesFromPoint(x, y);
        }, DOUBLE_CLICK_THRESHOLD);
    };

    private scheduleDragValues = (x: number, y: number): void => {
        this.pendingValuesPoint = {x, y};
        this.updateValuesFrame.request(this.stageRef?.container(), () => {
            const point = this.pendingValuesPoint;
            this.pendingValuesPoint = undefined;
            if (point) {
                this.setValuesFromPoint(point.x, point.y);
            }
        });
    };

    private handleDoubleClick = () => {
        this.cancelClickUpdate();
        this.cancelDragUpdate();
        this.props.resetBias();
        this.props.resetContrast();
    };

    private handleClick = (event: Konva.KonvaEventObject<MouseEvent>) => {
        const stage = event.target.getStage();
        const point = stage?.getPointerPosition();
        if (point) {
            this.scheduleClickValues(point.x, point.y);
        }
    };

    private handleDragMove = (event: Konva.KonvaEventObject<DragEvent>) => {
        const point = event.target.getPosition();
        this.scheduleDragValues(point.x, point.y);
    };

    private resetButton = handleClick => {
        return <Button icon={"refresh"} variant="minimal" size="small" onClick={handleClick} />;
    };

    componentDidUpdate() {
        this.setupPopoutDragListeners();
    }

    componentWillUnmount() {
        this.cancelClickUpdate();
        this.cancelDragUpdate();
        this.cleanupPopoutDragListeners();
    }

    /**
     * Popping out a widget moves this component to the popout window without updating it. So this also runs when a
     * press starts, before a drag can.
     */
    private setupPopoutDragListeners = () => {
        this.cleanupPopoutDragListeners();
        this.popoutDragCleanup = setupKonvaPopoutDragListeners(this.stageRef);
    };

    private cleanupPopoutDragListeners() {
        if (this.popoutDragCleanup) {
            this.popoutDragCleanup();
            this.popoutDragCleanup = null;
        }
    }

    render() {
        const twoDimensionBoard = (
            <React.Fragment>
                <Rect x={0} y={0} width={this.props.boardWidth} height={this.props.boardHeight} stroke={Colors.LIGHT_GRAY1} strokeWidth={4} onClick={this.handleClick} onDblClick={this.handleDoubleClick} />
                <Circle
                    x={((this.props.bias - this.props.biasMin) * this.props.boardWidth) / (this.props.biasMax - this.props.biasMin)}
                    y={((this.props.contrastMax - this.props.contrast) * this.props.boardHeight) / (this.props.contrastMax - this.props.contrastMin)}
                    radius={5}
                    fill={Colors.GRAY3}
                    draggable={true}
                    dragBoundFunc={pos => ({x: clamp(pos.x, 0, this.props.boardWidth), y: clamp(pos.y, 0, this.props.boardHeight)})}
                    onDragMove={this.handleDragMove}
                    onDblClick={this.handleDoubleClick}
                />
            </React.Fragment>
        );

        return (
            <React.Fragment>
                <Stage
                    className={"bias-contrast-stage"}
                    ref={ref => {
                        this.stageRef = ref;
                    }}
                    width={this.props.boardWidth}
                    height={this.props.boardHeight}
                    style={{paddingBottom: 10}}
                    onMouseDown={this.setupPopoutDragListeners}
                    onTouchStart={this.setupPopoutDragListeners}
                >
                    <Layer>{twoDimensionBoard}</Layer>
                </Stage>
                <FormGroup label={"Bias"} inline={true}>
                    <SafeNumericInput
                        className={"step-input"}
                        min={this.props.biasMin}
                        max={this.props.biasMax}
                        stepSize={0.1}
                        majorStepSize={0.5}
                        value={this.props.bias}
                        onValueChange={this.props.setBias}
                        rightElement={this.resetButton(this.props.resetBias)}
                    />
                </FormGroup>
                <FormGroup label={"Contrast"} inline={true}>
                    <SafeNumericInput
                        className={"step-input"}
                        min={this.props.contrastMin}
                        max={this.props.contrastMax}
                        stepSize={0.1}
                        majorStepSize={0.5}
                        value={this.props.contrast}
                        onValueChange={this.props.setContrast}
                        rightElement={this.resetButton(this.props.resetContrast)}
                    />
                </FormGroup>
            </React.Fragment>
        );
    }
}
