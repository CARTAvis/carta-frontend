import {HTMLSelect} from "@blueprintjs/core";
import {observer} from "mobx-react";

import {SystemType} from "enums";
import {AppStore} from "stores";

interface SystemSelectProps {
    isDisabled?: boolean;
    "data-testid"?: string;
}

/** Selects the coordinate system of the images. It shows the system of the active image. */
export const SystemSelect = observer(({isDisabled, "data-testid": testId}: SystemSelectProps) => {
    const {activeFrame, overlaySettings} = AppStore.Instance;
    const {global} = overlaySettings;
    return (
        <HTMLSelect
            data-testid={testId}
            options={Object.keys(SystemType).map(key => ({label: key, value: SystemType[key], disabled: !global.canChooseSystem(SystemType[key], activeFrame)}))}
            value={global.getShownSystem(activeFrame)}
            disabled={isDisabled}
            onChange={ev => global.chooseSystem(ev.currentTarget.value as SystemType, activeFrame)}
        />
    );
});
