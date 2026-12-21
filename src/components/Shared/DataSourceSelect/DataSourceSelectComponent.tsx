import {HTMLSelect, type OptionProps} from "@blueprintjs/core";
import {observer} from "mobx-react";

import {AppStore} from "stores";
import {type FrameStore} from "stores/Frame";

export interface DataSourceSelectComponentProps {
    value: number | undefined;
    onSelect: (frame: FrameStore) => void;
    disabled?: boolean;
    fill?: boolean;
    extraOptions?: OptionProps[];
    "data-testid"?: string;
}

export const DataSourceSelectComponent = observer((props: DataSourceSelectComponentProps) => {
    const appStore = AppStore.Instance;
    const options = [...(props.extraOptions ?? []), ...(appStore.frameNames ?? [])];

    return (
        <HTMLSelect
            value={props.value}
            options={options}
            disabled={props.disabled}
            fill={props.fill}
            data-testid={props["data-testid"]}
            onChange={ev => {
                const frame = appStore.getFrame(parseInt(ev.currentTarget.value));
                if (frame) {
                    props.onSelect(frame);
                }
            }}
        />
    );
});
