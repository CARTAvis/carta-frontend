import {Button, ButtonGroup, Icon, Intent, MenuItem} from "@blueprintjs/core";
import {Select} from "@blueprintjs/select";
import {observer} from "mobx-react";

import {type CatalogDatabase} from "enums";
import {AppStore, MirrorSiteStore, WorkspaceRecoveryAction, type WorkspaceRecoveryStore} from "stores";

import {FileName, FileNameText, ItemIcon} from "../WorkspaceRestoreReportDialog/FileNameText";

/** Returns the host of a mirror URL, such as simbad.cds.unistra.fr, or the whole URL when it cannot be parsed. */
function mirrorLabel(url: string): string {
    try {
        return new URL(url).host;
    } catch {
        return url;
    }
}

/**
 * Names the mirror that a retry sends the query to. When more than one mirror is available, the
 * name is a button that opens a menu, and the user can choose another mirror. The Online Data Query
 * dialog uses the same choice, in the same style. The menu does not offer a mirror that the user
 * turned off in that dialog, or that this page cannot reach.
 */
const MirrorChoice = observer(({database}: {database: CatalogDatabase}) => {
    const mirrorSiteStore = MirrorSiteStore.Instance;
    const mirrors = mirrorSiteStore.getMirrorSites(database).filter(url => !mirrorSiteStore.isMirrorUnavailable(database, url));
    const activeMirror = mirrorSiteStore.getActiveMirror(database);
    if (mirrors.length < 2) {
        return activeMirror ? <FileName text={mirrorLabel(activeMirror)} /> : null;
    }
    return (
        <Select<string>
            items={mirrors}
            activeItem={activeMirror ?? null}
            filterable={false}
            // Show the menu in a layer above the dialog, as the dialog shows itself above the app.
            popoverProps={{minimal: true, portalClassName: "dialog-portal"}}
            onItemSelect={url => mirrorSiteStore.setActiveMirror(database, url)}
            itemRenderer={(url, {handleClick, handleFocus, modifiers}) => (
                <MenuItem key={url} text={mirrorLabel(url)} roleStructure="listoption" selected={url === activeMirror} active={modifiers.active} onClick={handleClick} onFocus={handleFocus} data-testid="workspace-recovery-mirror-option" />
            )}
        >
            <Button size="small" className="recovery-mirror-button" text={activeMirror ? mirrorLabel(activeMirror) : "Choose a mirror"} endIcon="double-caret-vertical" data-testid="workspace-recovery-mirror-select" />
        </Select>
    );
});

/**
 * Lists the items of a restore stage that failed. For each item, the user chooses to open it from
 * another file, to open it again as it is saved, or to skip it. Skipping an item names what goes
 * with it.
 *
 * @param skipEffect - what skipping an item does to the items that depend on it.
 */
export const WorkspaceRecoveryComponent = observer(({recovery, skipEffect = "leaves out"}: {recovery: WorkspaceRecoveryStore; skipEffect?: string}) => {
    const fileBrowserStore = AppStore.Instance.fileBrowserStore;

    const chooseFile = async (index: number, kind: "image" | "catalog") => {
        const location = await fileBrowserStore.pickFile(kind);
        if (location) {
            recovery.setChoice(index, {action: WorkspaceRecoveryAction.Repoint, location});
        }
    };

    return (
        <div className="workspace-recovery" data-testid="workspace-recovery">
            <div className="restore-stage">{recovery.stage}</div>
            <ul role="list">
                {recovery.items.map((item, index) => {
                    const choice = recovery.choiceOf(index);
                    const isChosen = (action: WorkspaceRecoveryAction) => choice?.action === action;
                    return (
                        <li key={index} className="recovery-item" data-testid="workspace-recovery-item">
                            <div className="recovery-text">
                                <div className="recovery-label">
                                    <ItemIcon kind={item.kind} />
                                    <FileNameText text={item.label && item.reason ? item.label : item.message} subject={item.subject} label={item.label} />
                                </div>
                                {item.label && item.reason && (
                                    <div className="recovery-reason">
                                        <FileNameText text={item.reason} subject={item.subject} label={item.label} />
                                    </div>
                                )}
                            </div>
                            <div className="recovery-actions">
                                <ButtonGroup>
                                    {item.repointKind && (
                                        <Button
                                            size="small"
                                            icon="folder-open"
                                            active={isChosen(WorkspaceRecoveryAction.Repoint)}
                                            intent={isChosen(WorkspaceRecoveryAction.Repoint) ? Intent.PRIMARY : Intent.NONE}
                                            onClick={() => chooseFile(index, item.repointKind!)}
                                            data-testid="workspace-recovery-repoint-button"
                                        >
                                            Choose file…
                                        </Button>
                                    )}
                                    {item.canRetry && (
                                        <Button
                                            size="small"
                                            icon="refresh"
                                            active={isChosen(WorkspaceRecoveryAction.Retry)}
                                            intent={isChosen(WorkspaceRecoveryAction.Retry) ? Intent.PRIMARY : Intent.NONE}
                                            onClick={() => recovery.setChoice(index, {action: WorkspaceRecoveryAction.Retry})}
                                            data-testid="workspace-recovery-retry-button"
                                        >
                                            Retry
                                        </Button>
                                    )}
                                    <Button
                                        size="small"
                                        icon="step-forward"
                                        active={isChosen(WorkspaceRecoveryAction.Skip)}
                                        intent={isChosen(WorkspaceRecoveryAction.Skip) ? Intent.PRIMARY : Intent.NONE}
                                        onClick={() => recovery.setChoice(index, {action: WorkspaceRecoveryAction.Skip})}
                                        data-testid="workspace-recovery-skip-button"
                                    >
                                        Skip
                                    </Button>
                                </ButtonGroup>
                            </div>
                            {choice?.action === WorkspaceRecoveryAction.Retry && item.database && (
                                <div className="recovery-note recovery-location recovery-mirror" data-testid="workspace-recovery-mirror">
                                    <Icon icon="arrow-right" size={12} />
                                    <span>Retries on</span>
                                    <MirrorChoice database={item.database} />
                                </div>
                            )}
                            {choice?.action === WorkspaceRecoveryAction.Repoint && (
                                <div className="recovery-note recovery-location" data-testid="workspace-recovery-location">
                                    <Icon icon="arrow-right" size={12} />
                                    <span>
                                        Opens <FileName text={choice.location.filename} />
                                        {choice.location.hdu ? ` (HDU ${choice.location.hdu})` : ""}
                                        {choice.location.directory ? (
                                            <>
                                                {" "}
                                                in <FileName text={choice.location.directory} />
                                            </>
                                        ) : (
                                            " in the top-level folder"
                                        )}
                                    </span>
                                </div>
                            )}
                            {choice?.action === WorkspaceRecoveryAction.Skip && item.dependents.length > 0 && (
                                <div className="recovery-note" data-testid="workspace-recovery-dependents">
                                    Skipping it also {skipEffect} {item.dependents.join(", ")}.
                                </div>
                            )}
                        </li>
                    );
                })}
            </ul>
        </div>
    );
});
