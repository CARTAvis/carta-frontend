import * as React from "react";
import {AnchorButton, FormGroup, NumericInput, type NumericInputProps, type Placement, Tooltip} from "@blueprintjs/core";
import {action, makeObservable, observable} from "mobx";
import {observer} from "mobx-react";

import {toExponential} from "utilities";

import {numericInputStep} from "../numericInputStep";

export interface ClearableNumericInputProps extends NumericInputProps {
    label: string;
    labelInfo?: string | React.ReactNode;
    value: number;
    min?: number;
    max?: number;
    integerOnly?: boolean;
    onValueChanged: (val: number) => void;
    onValueCleared: () => void;
    displayExponential?: boolean;
    /**
     * Commits only text that the user edited, for an input that shows an automatic value. The edited
     * text stays until it is committed, even when the value changes in the meantime.
     */
    commitOnlyOnEdit?: boolean;
    resetDisabled?: boolean;
    showTooltip?: boolean;
    tooltipContent?: string;
    tooltipPlacement?: Placement;
    inline?: boolean; // default true
    focused?: boolean;
    additionalFormContent?: React.ReactNode;
}

@observer
export class ClearableNumericInputComponent extends React.Component<ClearableNumericInputProps> {
    componentDidMount() {
        if (this.props.focused) {
            this.inputRef?.current?.setSelectionRange(0, 0);
            this.inputRef?.current?.focus();
            this.inputRef?.current?.select();
        }
    }

    componentDidUpdate() {
        if (this.props.focused) {
            this.inputRef?.current?.setSelectionRange(0, 0);
            this.inputRef?.current?.focus();
            this.inputRef?.current?.select();
        }
    }

    private inputRef = React.createRef<any>();

    @observable private isFocused: boolean = false;
    /** The edited text that is not committed yet. Used only with commitOnlyOnEdit. */
    @observable private editedText: string | undefined = undefined;

    constructor(props: ClearableNumericInputProps) {
        super(props);
        makeObservable(this);
    }

    @action setFocused(isFocused: boolean) {
        this.isFocused = isFocused;
    }

    @action private setEditedText(text: string | undefined) {
        this.editedText = text;
    }

    handleChange = ev => {
        if (ev.type === "keydown" && ev.key !== "Enter") {
            return;
        }
        if (this.props.commitOnlyOnEdit && this.editedText === undefined) {
            return;
        }
        const val = parseFloat(this.validation(ev.currentTarget.value));
        this.setEditedText(undefined);
        this.props.onValueChanged(val);
    };

    handleOnFocus = () => {
        if (this.props.displayExponential) {
            this.setFocused(true);
        }
    };

    handleOnBlur = (ev: React.FocusEvent<HTMLInputElement>) => {
        this.handleChange(ev);
        if (this.props.displayExponential) {
            this.setFocused(false);
        }
    };

    private validation = (value: string): string => {
        const valueAsNumber = parseFloat(value);
        let valueAsString = value;
        if (this.props.integerOnly) {
            const roundValue = Math.round(valueAsNumber);
            if (isFinite(roundValue)) {
                valueAsString = roundValue.toString();
            }
        }

        if (this.props.min !== undefined && valueAsNumber < this.props.min) {
            valueAsString = this.props.min.toString();
        }

        if (this.props.max !== undefined && valueAsNumber > this.props.max) {
            valueAsString = this.props.max.toString();
        }
        return valueAsString;
    };

    render() {
        let value: number | string = this.props.value;
        if (this.editedText !== undefined) {
            value = this.editedText;
        } else if (value !== undefined) {
            value = this.props.displayExponential && !this.isFocused ? toExponential(Number(this.props.value), 3) : this.props.value;
        }
        return (
            <FormGroup className={this.props.className} label={this.props.label} labelInfo={this.props.labelInfo} inline={this.props.inline === undefined || this.props.inline} disabled={this.props.disabled}>
                <NumericInput
                    inputRef={this.inputRef}
                    asyncControl={true}
                    stepSize={this.props.stepSize}
                    value={value}
                    minorStepSize={numericInputStep(value, this.props.minorStepSize ?? undefined, this.props.stepSize)}
                    onValueChange={this.props.commitOnlyOnEdit ? (_value, text) => this.setEditedText(text) : undefined}
                    onFocus={this.handleOnFocus}
                    onBlur={this.handleOnBlur}
                    onKeyDown={this.handleChange}
                    buttonPosition="none"
                    disabled={this.props.disabled}
                    rightElement={
                        <Tooltip content={this.props.tooltipContent ?? "Reset value to default"} disabled={!this.props.showTooltip || this.props.disabled || this.props.resetDisabled} placement={this.props.tooltipPlacement ?? "auto"}>
                            <AnchorButton icon="refresh" variant="minimal" onClick={this.props.onValueCleared} disabled={this.props.disabled || this.props.resetDisabled} />
                        </Tooltip>
                    }
                    placeholder={this.props.placeholder}
                    data-testid={this.props["data-testid"]}
                />
                {this.props.additionalFormContent}
            </FormGroup>
        );
    }
}
