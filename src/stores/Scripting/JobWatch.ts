import {comparer, reaction} from "mobx";

import {ConnectionStatus} from "enums";
import {type AppStore} from "stores";
import {type FrameStore} from "stores/Frame";

import {type ScriptingErrorReason} from "./ScriptingJob";

type OnLost = (reason: ScriptingErrorReason, message: string) => void;

/**
 * Follows the connection, for work that nothing else ends. No answer comes after the connection is lost.
 *
 * @returns a function that stops following.
 */
export function watchConnection(appStore: AppStore, onLost: OnLost): () => void {
    return reaction(
        () => appStore.backendService.connectionStatus === ConnectionStatus.ACTIVE,
        isConnected => !isConnected && onLost("connection_lost", "the connection to the backend was lost")
    );
}

/**
 * Follows what makes the work on one or more images useless: a lost connection, a workspace that loads, or the end of an image.
 *
 * @returns a function that stops following.
 */
export function watchImage(appStore: AppStore, images: FrameStore | readonly FrameStore[], onLost: OnLost): () => void {
    const frames = Array.from(new Set([images].flat()));
    return reaction(
        () => ({
            isOpen: frames.every(frame => appStore.frames.includes(frame)),
            isLoadingWorkspace: appStore.isLoadingWorkspace,
            isConnected: appStore.backendService.connectionStatus === ConnectionStatus.ACTIVE
        }),
        ({isOpen, isLoadingWorkspace, isConnected}) => {
            if (!isConnected) {
                onLost("connection_lost", "the connection to the backend was lost");
            } else if (isLoadingWorkspace) {
                onLost("workspace_loaded", "a workspace was loaded");
            } else if (!isOpen) {
                onLost("image_closed", "the image was closed");
            }
        },
        {equals: comparer.structural}
    );
}
