import {HTMLSelect, type HTMLSelectProps} from "@blueprintjs/core";
import classNames from "classnames";

import {ShortName} from "../ShortName/ShortName";

import "./ImageSelect.scss";

interface ImageSelectProps extends HTMLSelectProps {
    /** The text of the closed list. The default is the label of the selected option. */
    shownText?: string;
}

/** A list of images. The closed list shortens the name to its place, and keeps the parts that tell it from the other names. The open list has the whole names. */
export const ImageSelect = ({shownText, className, fill: isFilled, ...props}: ImageSelectProps) => {
    const options = (props.options ?? []).map(option => (typeof option === "object" ? {value: String(option.value), label: option.label ?? String(option.value)} : {value: String(option), label: String(option)}));
    const text = shownText ?? options.find(({value}) => value === String(props.value))?.label ?? "";
    return (
        <div className={classNames("image-select", className, {fill: isFilled, disabled: props.disabled})} title={text}>
            <HTMLSelect {...props} fill={true} />
            <div className="image-select-text" aria-hidden={true}>
                <ShortName name={text} others={options.map(({label}) => label)} />
            </div>
        </div>
    );
};
