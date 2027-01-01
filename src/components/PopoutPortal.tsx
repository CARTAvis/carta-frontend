import * as React from "react";
import {createPortal} from "react-dom";
import {HotkeysProvider, OverlaysProvider, PortalProvider} from "@blueprintjs/core";
import {observer} from "mobx-react";

import {PopoutConnection} from "components/PopoutConnection";
import {AppStore} from "stores";
import {applyPopoutTheme} from "utilities/popout/popout";

interface PopoutPortalProps {
    popoutWindow: Window;
    title: React.ReactNode;
    children: React.ReactNode;
}

/** Shows a dialog or a settings panel in its own browser window. Its popovers and the dialogs that it opens show there too. */
export const PopoutPortal = observer(({popoutWindow, title, children}: PopoutPortalProps) => {
    const {isDarkTheme} = AppStore.Instance;
    React.useLayoutEffect(() => applyPopoutTheme(popoutWindow, isDarkTheme), [popoutWindow, isDarkTheme]);
    React.useEffect(() => {
        if (typeof title === "string") {
            popoutWindow.document.title = title;
        }
    }, [popoutWindow, title]);

    const {body} = popoutWindow.document;
    return createPortal(
        <PortalProvider portalContainer={body}>
            <OverlaysProvider>
                <HotkeysProvider>
                    <>
                        <PopoutConnection popoutWindow={popoutWindow} />
                        {children}
                    </>
                </HotkeysProvider>
            </OverlaysProvider>
        </PortalProvider>,
        body
    );
});
