import * as React from "react";
import {Classes, Intent, NumericInput, type NumericInputProps} from "@blueprintjs/core";
import classNames from "classnames";
import {observer} from "mobx-react";

import {numericInputIncrement, numericInputStep} from "../numericInputStep";

export interface SafeNumericInputProps extends NumericInputProps {
    intOnly?: boolean;
    onBlur?(ev: React.FocusEvent<HTMLInputElement>): void;
    onKeyDown?(ev: React.KeyboardEvent<HTMLInputElement>): void;
    onKeyDownCapture?(ev: React.KeyboardEvent<HTMLInputElement>): void;
}

interface SafeNumericInputState {
    valueString: string;
    prevValue: SafeNumericInputProps["value"];
    prevMin: number | undefined;
    prevMax: number | undefined;
    isFocused: boolean;
}

/**
 * Runs a handler that can write another text into the input, such as the old value after one that is refused. React and Blueprint do not
 * notice such a change, and can show the refused text again. So tell them with the event of a user who types.
 */
function runAndSyncText(input: HTMLInputElement, handler: () => void): void {
    const typedText = input.value;
    handler();
    const text = input.value;
    if (text === typedText) {
        return;
    }
    // React ignores the event if it has seen the text before. It sees each text that is set on the element, but not with the setter of the class.
    input.value = typedText;
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set?.call(input, text);
    input.dispatchEvent(new Event("input", {bubbles: true}));
}

@observer
export class SafeNumericInput extends React.Component<SafeNumericInputProps, SafeNumericInputState> {
    private static toValueString = (value: SafeNumericInputProps["value"]): string => value?.toString() ?? "";
    private inputElement: HTMLInputElement | null = null;

    private setInputRef = (element: HTMLInputElement | null) => {
        this.inputElement = element;
        const externalRef = this.props.inputRef;
        if (typeof externalRef === "function") {
            externalRef(element);
        } else if (externalRef && "current" in externalRef) {
            (externalRef as React.RefObject<HTMLInputElement | null>).current = element;
        }
    };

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
            const numericInputComponent = this.inputElement?.parentElement?.parentElement;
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

    // Show the value that is used after an edit, so that text that was not accepted does not stay. Do not commit the nearest limit
    // instead: the animator uses limits outside the valid range to wrap around.
    handleOnBlur = (ev: React.FocusEvent<HTMLInputElement>) => {
        this.setState({isFocused: false});
        const text = ev.currentTarget.value;
        // An input with its own onKeyDown shows props.value and commits the text itself. A parent that marks the text as wrong does not
        // use the previous value either, such as a redshift that is out of range, so the text has to stay next to the error.
        if (this.props.onKeyDown || this.props.intent === Intent.DANGER) {
            return;
        }
        // Blueprint keeps text that it reported until the value prop takes that text, so pass the text once before the used value.
        // Use a state updater so a value just queued by clampValueOnBlur is read instead of stale state.
        let shouldRevert = false;
        let acceptedText = "";
        this.setState(
            (state, props) => {
                acceptedText = props.value == null ? state.valueString : SafeNumericInput.toValueString(props.value);
                if (text === acceptedText) {
                    return null;
                }
                shouldRevert = true;
                return {valueString: text};
            },
            () => {
                if (shouldRevert) {
                    this.setState((_state, props) => ({valueString: props.value == null ? acceptedText : SafeNumericInput.toValueString(props.value)}));
                }
            }
        );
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

    private get displayedValue() {
        return this.props.onBlur || this.props.onKeyDown ? this.props.value : this.state.valueString;
    }

    private get configuredMinorStepSize(): number {
        return this.props.minorStepSize || (this.props.intOnly ? 1 : 0.001);
    }

    // Blueprint uses the minor step both as the Alt+Arrow step and to round the value, so a field without step buttons gets a finer
    // minor step when the configured one would round away digits of the value.
    private get effectiveMinorStepSize(): number {
        const minorStepSize = this.configuredMinorStepSize;
        return !this.props.intOnly && this.props.buttonPosition === "none" ? numericInputStep(this.displayedValue, minorStepSize, this.props.stepSize) : minorStepSize;
    }

    // Blueprint handles arrow keys before calling onKeyDown, so step Alt+Arrow in the capture phase. Only when the minor step was made
    // finer: Alt+Arrow then steps by the configured minor step, keeping the digits of the value.
    handleKeyDownCapture = (ev: React.KeyboardEvent<HTMLInputElement>) => {
        this.props.onKeyDownCapture?.(ev);
        const direction = ev.key === "ArrowUp" ? 1 : ev.key === "ArrowDown" ? -1 : 0;
        if (!direction || !ev.altKey || ev.shiftKey || ev.isPropagationStopped() || this.props.disabled || this.props.readOnly) {
            return;
        }
        const stepSize = this.props.stepSize;
        const configuredStep = stepSize !== undefined && stepSize > 0 ? Math.min(this.configuredMinorStepSize, stepSize) : this.configuredMinorStepSize;
        const effectiveStep = this.effectiveMinorStepSize;
        if (!(effectiveStep < configuredStep)) {
            return;
        }
        ev.preventDefault();
        ev.stopPropagation();
        const nextValue = numericInputIncrement(this.displayedValue, direction * configuredStep, effectiveStep, this.props.min, this.props.max);
        if (nextValue !== undefined) {
            this.safeHandleValueChanged(nextValue, nextValue.toString(), ev.currentTarget);
        }
        this.props.onKeyDown?.(ev);
    };

    render() {
        const {onBlur, onKeyDown, ...otherProps} = this.props;
        delete otherProps.intOnly;

        return (
            <NumericInput
                {...otherProps}
                asyncControl={true}
                minorStepSize={this.effectiveMinorStepSize}
                onKeyDownCapture={this.handleKeyDownCapture}
                onValueChange={this.safeHandleValueChanged}
                value={this.displayedValue}
                onBlur={onBlur ? ev => runAndSyncText(ev.currentTarget, () => onBlur(ev)) : this.handleOnBlur}
                onKeyDown={onKeyDown && (ev => runAndSyncText(ev.currentTarget, () => onKeyDown(ev)))}
                onFocus={this.handleOnFocus}
                inputRef={this.setInputRef}
            />
        );
    }
}
