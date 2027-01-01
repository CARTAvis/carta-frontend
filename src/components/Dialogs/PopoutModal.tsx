import {Button, Dialog, type DialogProps} from "@blueprintjs/core";
import {observer} from "mobx-react";

import {PopoutPortal} from "components/PopoutPortal";
import {type DialogId} from "enums";
import {AppStore} from "stores";

/** Keeps the normal Blueprint modal in the main window and gives it a return button in its own window. */
export const PopoutModal = observer(({dialogId, windowTitle, ...props}: DialogProps & {dialogId: DialogId; windowTitle: string}) => {
    const {dialogStore} = AppStore.Instance;
    const popoutWindow = dialogStore.popoutWindows.get(dialogId);
    if (!popoutWindow) {
        return (
            <Dialog
                {...props}
                containerRef={container => {
                    if (container) {
                        container.dataset.dialogId = dialogId;
                    }
                }}
            />
        );
    }

    return (
        <PopoutPortal popoutWindow={popoutWindow} title={windowTitle}>
            <Dialog
                {...props}
                usePortal={false}
                enforceFocus={false}
                canOutsideClickClose={false}
                title={
                    <>
                        <Button icon="pin" variant="minimal" title="Put the dialog back in the main window" onClick={() => dialogStore.putBackDialog(dialogId)} />
                        {windowTitle}
                    </>
                }
            />
        </PopoutPortal>
    );
});
