import {observer} from "mobx-react";

import {ImageType} from "enums";
import {AppStore} from "stores";
import {type FrameStore} from "stores/Frame";

import {ImageSelect} from "../ImageSelect/ImageSelect";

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

    // While a color blended image is active, the dialogs show its base image, which is not the active image itself.
    // A native select sends no change event for the selected option, so select a hidden stand-in instead.
    // Then picking the base image from the list switches to it.
    const {activeImage} = appStore;
    const blendBaseOption = activeImage?.type === ImageType.COLOR_BLENDING && activeImage.store.baseFrame?.id === frame?.id ? options.find(option => option.value === frame?.id) : undefined;

    return (
        <ImageSelect
            value={blendBaseOption ? "" : frame?.id}
            options={options}
            shownText={blendBaseOption?.label}
            disabled={props.disabled}
            fill={props.fill}
            data-testid={props["data-testid"]}
            onChange={ev => {
                const selectedFrame = appStore.getFrame(parseInt(ev.currentTarget.value));
                if (selectedFrame) {
                    props.onSelect(selectedFrame);
                }
            }}
        >
            {blendBaseOption && (
                <option value="" disabled hidden>
                    {blendBaseOption.label}
                </option>
            )}
        </ImageSelect>
    );
});
