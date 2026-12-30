import {comparer, reaction} from "mobx";

import {ConnectionStatus} from "enums";
import {type AppStore} from "stores";
import {type FrameStore} from "stores/Frame";

import {type ScriptingErrorCode, type ScriptingJob} from "./ScriptingJob";

/**
 * Fails a job when the connection is lost, when a workspace loads, or when the image of the job
 * closes. It checks at once too, because a job that starts without a connection would otherwise
 * never end.
 *
 * @param frame - the image of the job, or undefined for a job that has no image.
 * @param extraFailure - returns a reason and a code when the job must fail for a reason of its kind.
 * @returns a function that ends the watch.
 */
export function watchJobImage(job: ScriptingJob, appStore: AppStore, frame: FrameStore | undefined, extraFailure?: () => [string, ScriptingErrorCode] | undefined): () => void {
    return reaction(
        () => ({
            isOpen: !frame || appStore.frames.includes(frame),
            isLoadingWorkspace: appStore.isLoadingWorkspace,
            isConnected: appStore.backendService.connectionStatus === ConnectionStatus.ACTIVE,
            extra: extraFailure?.()
        }),
        ({isOpen, isLoadingWorkspace, isConnected, extra}) => {
            if (!isConnected) {
                job.end("failed", "the connection to the backend was lost", "connection_lost");
            } else if (isLoadingWorkspace) {
                job.end("failed", "a workspace was loaded", "workspace_loaded");
            } else if (!isOpen) {
                job.end("failed", "the image was closed", "image_closed");
            } else if (extra) {
                job.end("failed", extra[0], extra[1]);
            }
        },
        {equals: comparer.structural, fireImmediately: true}
    );
}
