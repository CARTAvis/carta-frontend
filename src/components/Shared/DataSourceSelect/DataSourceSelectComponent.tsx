import {HTMLSelect} from "@blueprintjs/core";
import {observer} from "mobx-react";

import {AppStore} from "stores";
import {type FrameStore} from "stores/Frame";

export interface DataSourceSelectComponentProps {
    frame: Pick<FrameStore, "id" | "filename" | "isPreview"> | null | undefined;
    onSelect: (frame: FrameStore) => void;
    disabled?: boolean;
    fill?: boolean;
    "data-testid"?: string;
}

export const DataSourceSelectComponent = observer((props: DataSourceSelectComponentProps) => {
    const appStore = AppStore.Instance;
    const {frame} = props;
    // PV previews are separate from the image list. Show only the current preview.
    const options = frame?.isPreview ? [{label: frame.filename, value: frame.id}, ...appStore.frameNames] : appStore.frameNames;

    return (
        <HTMLSelect
            value={frame?.id}
            options={options}
            disabled={props.disabled}
            fill={props.fill}
            data-testid={props["data-testid"]}
            onChange={ev => {
                const selectedFrame = appStore.getFrame(parseInt(ev.currentTarget.value));
                if (selectedFrame) {
                    props.onSelect(selectedFrame);
                }
            }}
        />
    );
});
