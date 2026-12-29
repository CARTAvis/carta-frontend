import {AnchorButton, Classes, Dialog, Tooltip} from "@blueprintjs/core";
import classNames from "classnames";
import {observer} from "mobx-react";

import {AppStore} from "stores";

import {WorkspaceRecoveryComponent} from "./WorkspaceRecoveryComponent";

import "./WorkspaceRestoreDialogComponent.scss";

/**
 * Shows the images and catalogs that could not be restored after a reconnect, with a choice for each. It hides while the user
 * chooses a file in the file browser. Otherwise it would cover the file browser.
 */
export const SessionRecoveryDialogComponent = observer(() => {
    const appStore = AppStore.Instance;
    const recovery = appStore.sessionRestore.recovery;

    return (
        <Dialog
            portalClassName="dialog-portal"
            className={classNames("workspace-restore-dialog", {[Classes.DARK]: appStore.isDarkTheme})}
            icon="offline"
            title="Restoring the session"
            canEscapeKeyClose={false}
            canOutsideClickClose={false}
            isCloseButtonShown={false}
            isOpen={!!recovery && !appStore.fileBrowserStore.filePick}
        >
            <div className={Classes.DIALOG_BODY}>{recovery && <WorkspaceRecoveryComponent recovery={recovery} skipEffect="closes" />}</div>
            <div className={Classes.DIALOG_FOOTER}>
                <div className={Classes.DIALOG_FOOTER_ACTIONS}>
                    <Tooltip content="Close every item in the list, and what was made from it">
                        <AnchorButton onClick={recovery?.skipAll} data-testid="workspace-recovery-skip-all-button">
                            Skip all
                        </AnchorButton>
                    </Tooltip>
                    <Tooltip content={recovery?.canContinue ? "Do what you chose for each item. A skipped item is closed" : "Choose what to do with each item first"}>
                        <AnchorButton intent="primary" disabled={!recovery?.canContinue} onClick={recovery?.continue} data-testid="workspace-recovery-continue-button">
                            Continue
                        </AnchorButton>
                    </Tooltip>
                </div>
            </div>
        </Dialog>
    );
});
