import {type ReactNode, useEffect, useState} from "react";
import {AnchorButton, Checkbox, Classes, Dialog, type DialogProps, InputGroup, Intent, Tooltip} from "@blueprintjs/core";
import classNames from "classnames";
import {observer} from "mobx-react";

import {DialogId} from "enums";
import {AppStore} from "stores";

import {AppToaster, copyToClipboardWithToast, WarningToast} from "../../Shared";

import "./ShareWorkspaceDialogComponent.scss";

export const ShareWorkspaceDialogComponent = observer(() => {
    const [shareKey, setShareKey] = useState<string>("");
    const [isGeneratingLink, setIsGeneratingLink] = useState<boolean>(false);
    const [shouldSaveBeforeShare, setSaveBeforeShare] = useState<boolean>(false);
    const appStore = AppStore.Instance;

    // Reset the dialog when the active workspace changes
    const isShareWorkspaceDialogVisible = appStore.dialogStore.dialogVisible.get(DialogId.ShareWorkspace);
    useEffect(() => {
        setShareKey("");
        setIsGeneratingLink(false);
        setSaveBeforeShare(false);
    }, [appStore.activeWorkspace, isShareWorkspaceDialogVisible]);

    const {activeWorkspace} = appStore;
    const className = classNames("share-workspace-dialog", {[Classes.DARK]: appStore.isDarkTheme});

    const dialogProps: DialogProps = {
        icon: "share",
        className: className,
        canOutsideClickClose: true,
        lazy: true,
        canEscapeKeyClose: true,
        isOpen: isShareWorkspaceDialogVisible ?? false,
        onClose: () => appStore.dialogStore.hideDialog(DialogId.ShareWorkspace),
        title: `Share Workspace: ${activeWorkspace?.name ?? ""}`
    };

    const handleGenerateClicked = async () => {
        if (!activeWorkspace?.id) {
            return;
        }

        setIsGeneratingLink(true);

        try {
            if (activeWorkspace.name && shouldSaveBeforeShare && !appStore.isWorkspaceStorageReadOnly) {
                const stored = await appStore.apiService.getStoredWorkspace(activeWorkspace.name);
                const question = `The workspace "${activeWorkspace.name}" has been saved by another window since. Replace it?`;
                if (stored && stored.date !== activeWorkspace.date && !(await appStore.alertStore.showInteractiveAlert(question))) {
                    return;
                }
                await appStore.saveWorkspace(activeWorkspace.name, {canOverwrite: true});
            }
            const shareKey = await appStore.apiService.getSharedWorkspaceKey(activeWorkspace.id);
            if (!shareKey) {
                throw new Error("The server returned no key");
            }
            setShareKey(shareKey);
        } catch (err) {
            console.error(err);
            AppToaster.show(WarningToast("Could not generate a sharing link."));
        } finally {
            setIsGeneratingLink(false);
        }
    };

    let footer: ReactNode;

    if (shareKey) {
        const baseUrl = window.location.href.split("?")[0];
        const link = `${baseUrl}?key=${shareKey}`;
        const copyButton = (
            <AnchorButton
                intent={Intent.SUCCESS}
                variant="minimal"
                icon="clipboard"
                onClick={async () => {
                    await copyToClipboardWithToast(link);
                }}
            />
        );
        footer = <InputGroup fill={true} intent={Intent.SUCCESS} readOnly={true} defaultValue={link} rightElement={copyButton} />;
    } else {
        const isReadOnly = appStore.isWorkspaceStorageReadOnly || !activeWorkspace?.editable || !activeWorkspace.name;
        const saveCheckbox = <Checkbox label="Save workspace before sharing" disabled={isReadOnly} checked={shouldSaveBeforeShare && !isReadOnly} onChange={() => setSaveBeforeShare(!shouldSaveBeforeShare)} />;
        const readOnlyTooltip = appStore.isWorkspaceStorageReadOnly ? (
            "Not allowed in read-only mode"
        ) : (
            <span>
                Workspace is not editable
                <br />
                <i>
                    <small>You will need to save as a new workspace before sharing to preserve changes</small>
                </i>
            </span>
        );
        footer = (
            <>
                {isReadOnly ? (
                    <Tooltip usePortal={false} content={readOnlyTooltip}>
                        {saveCheckbox}
                    </Tooltip>
                ) : (
                    saveCheckbox
                )}
                <AnchorButton disabled={isGeneratingLink} intent={Intent.PRIMARY} text="Generate link" onClick={handleGenerateClicked} />
            </>
        );
    }

    return (
        <Dialog {...dialogProps}>
            <div className={Classes.DIALOG_BODY}>
                <p>
                    This workspace will be marked as shared, and a shareable link will be generated. Please note that this does not automatically grant other users access to files in the workplace. Please contact your system administrator
                    to adjust file permissions.
                </p>
            </div>
            <div className={Classes.DIALOG_FOOTER}>
                <div className={Classes.DIALOG_FOOTER_ACTIONS}>{footer}</div>
            </div>
        </Dialog>
    );
});
