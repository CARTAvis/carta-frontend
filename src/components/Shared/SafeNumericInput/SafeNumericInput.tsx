import * as React from "react";
import {Classes, NumericInput, type NumericInputProps} from "@blueprintjs/core";
import classNames from "classnames";
import {observer} from "mobx-react";

import {numericInputStep} from "../numericInputStep";

export interface SafeNumericInputProps extends NumericInputProps {
    intOnly?: boolean;
    onBlur?(ev: React.FocusEvent<HTMLInputElement>): void;
    onKeyDown?(ev: React.KeyboardEvent<HTMLInputElement>): void;
}

interface SafeNumericInputState {
    valueString: string;
    prevValue: SafeNumericInputProps["value"];
    prevMin: number | undefined;
    prevMax: number | undefined;
    isFocused: boolean;
}

@observer
export class SafeNumericInput extends React.Component<SafeNumericInputProps, SafeNumericInputState> {
    private static toValueString = (value: SafeNumericInputProps["value"]): string => value?.toString() ?? "";
    private inputRef = React.createRef<HTMLInputElement>();

    state: SafeNumericInputState = {
        valueString: SafeNumericInput.toValueString(this.props.value),
        prevValue: this.props.value,
        prevMin: this.props.min,
        prevMax: this.props.max,
        isFocused: false
    };

    // Sync the text with props.value before rendering, not after. Blueprint's NumericInput clamps its value whenever min or max change,
    // and reports the clamped value through onValueChange. If the parent changes value and bounds together (e.g. a unit switch),
    // passing the old text with the new bounds would clamp and save the old number in the new unit.
    static getDerivedStateFromProps(props: SafeNumericInputProps, state: SafeNumericInputState): Partial<SafeNumericInputState> | null {
        const didBoundsChange = props.min !== state.prevMin || props.max !== state.prevMax;
        const didValueChange = !Object.is(props.value, state.prevValue);
        if (!didValueChange && !didBoundsChange) {
            return null;
        }
        // Preserve edits during ordinary value updates, but never carry them into a new unit.
        const shouldSyncValue = didValueChange && (!state.isFocused || didBoundsChange);
        return {
            prevValue: props.value,
            prevMin: props.min,
            prevMax: props.max,
            valueString: shouldSyncValue ? SafeNumericInput.toValueString(props.value) : state.valueString
        };
    }

    componentDidMount() {
        if (this.props["data-testid"]) {
            const numericInputComponent = this.inputRef.current?.parentElement?.parentElement;
            if (numericInputComponent) {
                const spinBoxButtonGroup = numericInputComponent.getElementsByClassName(classNames(Classes.BUTTON_GROUP, Classes.VERTICAL, Classes.FIXED))[0];

                const incrementButton = spinBoxButtonGroup?.firstElementChild;
                if (incrementButton) {
                    incrementButton.setAttribute("data-testid", this.props["data-testid"] + "-increment-button");
                }

                const decrementButton = spinBoxButtonGroup?.lastElementChild;
                if (decrementButton) {
                    decrementButton.setAttribute("data-testid", this.props["data-testid"] + "-decrement-button");
                }
            }
        }
    }

    handleOnFocus = () => {
        this.setState({isFocused: true});
    };

    handleOnBlur = () => {
        this.setState({isFocused: false});
    };

    safeHandleValueChanged = (valueAsNumber: number, valueAsString: string, inputElement: HTMLInputElement) => {
        if (this.props.intOnly) {
            const roundValue = Math.ceil(valueAsNumber);
            if (isFinite(roundValue)) {
                valueAsNumber = roundValue;
                valueAsString = roundValue.toString();
                inputElement.value = roundValue.toString();
            }
        }
        if (
            this.props.onValueChange &&
            isFinite(valueAsNumber) &&
            (this.props.min === undefined || !isFinite(this.props.min) || this.props.min <= valueAsNumber) &&
            (this.props.max === undefined || !isFinite(this.props.max) || this.props.max >= valueAsNumber)
        ) {
            this.props.onValueChange(valueAsNumber, valueAsString, inputElement);
            this.setState({valueString: valueAsString});
        }
    };

    render() {
        const {onBlur, intOnly: isIntOnly, ...otherProps} = this.props;

        const value = onBlur || this.props.onKeyDown ? this.props.value : this.state.valueString;
        const minorStepSize = this.props.minorStepSize || (isIntOnly ? 1 : 0.001);

        return (
            <NumericInput
                {...otherProps}
                asyncControl={true}
                minorStepSize={!isIntOnly && this.props.buttonPosition === "none" ? numericInputStep(value, minorStepSize, this.props.stepSize) : minorStepSize}
                onValueChange={this.safeHandleValueChanged}
                value={value}
                onBlur={onBlur ?? this.handleOnBlur}
                onFocus={this.handleOnFocus}
                inputRef={this.inputRef}
            />
        );
    }
}
