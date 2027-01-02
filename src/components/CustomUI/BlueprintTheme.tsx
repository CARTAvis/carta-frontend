import * as React from "react";
import {Button, Classes, FormGroup, H5, HTMLSelect, InputGroup, NumericInput, Switch, TextArea} from "@blueprintjs/core";
import {type ThemeProps, withTheme} from "@rjsf/core";
import {
    ADDITIONAL_PROPERTY_FLAG,
    type BaseInputTemplateProps,
    canExpand,
    deepEquals,
    type FieldTemplateProps,
    getInputProps,
    getSubmitButtonOptions,
    getTemplate,
    type IconButtonProps,
    type ObjectFieldTemplateProps,
    type SubmitButtonProps,
    TranslatableString,
    type WidgetProps
} from "@rjsf/utils";
import validator from "@rjsf/validator-ajv8";

import {PlotField} from "./PlotField";

export const ajv8Validator = validator;

/** The number that the text stands for, or undefined while the text is empty or not finished, such as "-" */
function parseNumber(text: string): number | undefined {
    return text.trim() === "" || Number.isNaN(Number(text)) ? undefined : Number(text);
}

function countDecimals(value: number): number {
    const [mantissa, exponent = "0"] = String(value).split("e");
    return Math.max(0, (mantissa.split(".")[1]?.length ?? 0) - Number(exponent));
}

/** Shows a value outside the limits as it is. Blueprint shows the limit when it opens, while the form keeps the value. */
class UnclampedNumericInput extends NumericInput {
    static getDerivedStateFromProps(...args: Parameters<typeof NumericInput.getDerivedStateFromProps>) {
        return {...NumericInput.getDerivedStateFromProps(...args), value: String(args[0].value ?? "")};
    }

    /** Hides a change of the limits. Blueprint would report the new value as typed by the user, and an empty one as 0. */
    componentDidUpdate(...[prevProps, prevState]: Parameters<NumericInput["componentDidUpdate"]>) {
        super.componentDidUpdate({...prevProps, min: this.props.min, max: this.props.max}, prevState);
    }
}

function NumberInput({id, value, onChange, disabled, readonly, placeholder, schema, type, options}: BaseInputTemplateProps) {
    // Keep the text as typed, because "0." and "0.0" are both the number 0
    const [text, setText] = React.useState("");
    const {min, max, step} = getInputProps(schema, type, options);
    const stepSize = typeof step === "number" ? step : 1;
    return (
        <UnclampedNumericInput
            id={id}
            fill={true}
            value={parseNumber(text) === (value ?? undefined) ? text : String(value ?? "")}
            disabled={disabled || readonly}
            placeholder={placeholder}
            min={min}
            max={max}
            stepSize={stepSize}
            majorStepSize={10 * stepSize}
            // The arrows round to the decimals of this step. Blueprint can't count more than 22 of them reliably.
            minorStepSize={Number(`1e-${Math.min(22, Math.max(countDecimals(stepSize), countDecimals(Number(value ?? 0))))}`)}
            onValueChange={(_value, newText) => {
                setText(newText);
                onChange(parseNumber(newText));
            }}
        />
    );
}

function BaseInputTemplate(props: BaseInputTemplateProps) {
    const {id, value, onChange, onChangeOverride, onBlur, onFocus, schema, type, options, disabled, readonly, placeholder, accept} = props;
    // The type of the field, such as password or date, and the limits that the schema gives it
    const typeProps = getInputProps(schema, type, options);
    if (typeProps.type === "number") {
        return <NumberInput {...props} />;
    }
    const inputProps = {
        ...typeProps,
        id,
        accept,
        value: value ?? "",
        disabled: disabled || readonly,
        placeholder,
        onChange: onChangeOverride ?? ((e: React.ChangeEvent<HTMLInputElement>) => onChange(e.target.value === "" ? undefined : e.target.value)),
        onBlur: (e: React.FocusEvent<HTMLInputElement>) => onBlur(id, e.target.value),
        onFocus: (e: React.FocusEvent<HTMLInputElement>) => onFocus(id, e.target.value)
    };
    // These draw a control of the browser, and not a text box
    if (["color", "file", "range"].includes(typeProps.type)) {
        return <input {...inputProps} />;
    }
    return <InputGroup {...inputProps} fill={true} />;
}

function CheckboxWidget(props: WidgetProps) {
    const {id, value, onChange, disabled, readonly, label} = props;
    return <Switch id={id} checked={!!value} disabled={disabled || readonly} label={label} onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange(e.currentTarget.checked)} />;
}

/** The value of the option for a choice. An object as text would be the same for each choice. */
function toOptionValue(choice: unknown): string {
    return typeof choice === "object" ? JSON.stringify(choice) : String(choice);
}

function SelectWidget(props: WidgetProps) {
    const {id, value, onChange, options, disabled, readonly, placeholder, multiple, schema} = props;
    const enumOptions = (options.enumOptions ?? []) as {value: any; label: string}[];
    // The data can have the fields of an object in another order than the schema
    const findOption = (choice: unknown) => enumOptions.find(opt => (typeof opt.value === "object" ? deepEquals(opt.value, choice) : String(opt.value) === String(choice)));
    const optionElements = enumOptions.map(opt => (
        <option key={toOptionValue(opt.value)} value={toOptionValue(opt.value)}>
            {opt.label}
        </option>
    ));

    // The Blueprint select always takes a single choice
    if (multiple) {
        return (
            <select
                id={id}
                className={`${Classes.INPUT} ${Classes.FILL}`}
                style={{height: "auto", overflowY: "auto"}}
                multiple={true}
                value={(value ?? []).map((choice: unknown) => toOptionValue(findOption(choice)?.value))}
                disabled={disabled || readonly}
                onChange={e => {
                    const optionList = e.currentTarget.options;
                    onChange(enumOptions.filter((_, index) => optionList[index].selected).map(opt => opt.value));
                }}
            >
                {optionElements}
            </select>
        );
    }

    // Without an empty option, the browser shows the first option for a value that is not set
    const chosenOption = findOption(value);
    const hasEmptyOption = !chosenOption || schema.default === undefined;
    return (
        <HTMLSelect
            id={id}
            fill={true}
            value={chosenOption ? toOptionValue(chosenOption.value) : ""}
            disabled={disabled || readonly}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) => onChange(enumOptions[e.currentTarget.selectedIndex - (hasEmptyOption ? 1 : 0)]?.value)}
        >
            {hasEmptyOption && <option value="">{placeholder}</option>}
            {optionElements}
        </HTMLSelect>
    );
}

function TextareaWidget(props: WidgetProps) {
    const {id, value, onChange, disabled, readonly, placeholder} = props;
    return (
        <TextArea id={id} fill={true} value={value ?? ""} disabled={disabled || readonly} placeholder={placeholder} onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => onChange(e.target.value === "" ? undefined : e.target.value)} />
    );
}

function FieldTemplate(props: FieldTemplateProps) {
    const {id, label, required, children, displayLabel, rawDescription, errors, help, hidden, schema} = props;
    if (hidden) {
        return <div hidden={true}>{children}</div>;
    }
    // A switch shows its own label, but not its description. Objects and arrays show both themselves.
    const hasDescription = displayLabel || schema.type === "boolean";
    // The user names this property, so its name is a field too
    if (ADDITIONAL_PROPERTY_FLAG in schema) {
        const WrapIfAdditionalTemplate = getTemplate("WrapIfAdditionalTemplate", props.registry);
        return (
            <WrapIfAdditionalTemplate {...props}>
                {children}
                {errors}
                {help}
            </WrapIfAdditionalTemplate>
        );
    }
    return (
        <FormGroup label={displayLabel ? label : undefined} labelFor={id} labelInfo={required ? "(required)" : undefined} helperText={hasDescription ? rawDescription : undefined}>
            {children}
            {errors}
            {help}
        </FormGroup>
    );
}

const makeIconButton = (icon: "arrow-down" | "arrow-up" | "cross" | "duplicate" | "plus", title: TranslatableString) => {
    const IconButton = ({registry, disabled, onClick}: IconButtonProps) => <Button icon={icon} title={registry.translateString(title)} aria-label={registry.translateString(title)} disabled={disabled} onClick={onClick} />;
    return IconButton;
};

function SubmitButton({uiSchema}: SubmitButtonProps) {
    const {submitText, norender, props} = getSubmitButtonOptions(uiSchema);
    return norender ? null : <Button {...props} type="submit" intent="primary" text={submitText} />;
}

const ButtonTemplates = {
    AddButton: makeIconButton("plus", TranslatableString.AddButton),
    CopyButton: makeIconButton("duplicate", TranslatableString.CopyButton),
    MoveDownButton: makeIconButton("arrow-down", TranslatableString.MoveDownButton),
    MoveUpButton: makeIconButton("arrow-up", TranslatableString.MoveUpButton),
    RemoveButton: makeIconButton("cross", TranslatableString.RemoveButton),
    SubmitButton
};

function ObjectFieldTemplate(props: ObjectFieldTemplateProps) {
    const {schema, uiSchema, formData, registry, onAddClick, disabled, readonly} = props;
    const {AddButton} = registry.templates.ButtonTemplates;
    return (
        <div className="custom-ui-object">
            {props.title ? <H5>{props.title}</H5> : null}
            {props.description}
            {props.properties.map(element => (
                <div key={element.name} className="custom-ui-object-field">
                    {element.content}
                </div>
            ))}
            {canExpand(schema, uiSchema, formData) && <AddButton registry={registry} uiSchema={uiSchema} disabled={disabled || readonly} onClick={onAddClick(schema)} />}
        </div>
    );
}

const blueprintTheme: ThemeProps = {
    widgets: {CheckboxWidget, SelectWidget, TextareaWidget},
    fields: {plot: PlotField},
    templates: {BaseInputTemplate, ButtonTemplates, FieldTemplate, ObjectFieldTemplate}
};

export const BlueprintForm = withTheme(blueprintTheme);
