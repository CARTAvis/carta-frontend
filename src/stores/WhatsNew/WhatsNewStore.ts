import {action, computed, makeObservable, observable} from "mobx";

import {PreferenceKeys} from "enums";
import {CARTA_INFO} from "models/CARTAInfo/CARTAInfo";
import {type PreferenceStore} from "stores/PreferenceStore/PreferenceStore";

type Channel = Pick<BroadcastChannel, "postMessage" | "onmessage">;

/** The page that introduces the new functions */
export const WHATS_NEW_URL = "https://cartavis.org";

/** Shows the user once that this version of CARTA is new, until the user opens the page or closes the button. */
export class WhatsNewStore {
    /** The stored preferences are known. Before that, the button would appear for a moment also for a user who has closed it. */
    @observable private isStarted = false;
    @observable private isSeenInOtherWindow = false;

    constructor(
        private readonly preferenceStore: PreferenceStore,
        private readonly channel: Channel | undefined = typeof BroadcastChannel === "undefined" ? undefined : new BroadcastChannel("carta-whats-new")
    ) {
        makeObservable(this);
        if (channel) {
            channel.onmessage = action(({data}: MessageEvent<string>) => {
                this.isSeenInOtherWindow ||= data === CARTA_INFO.version;
            });
        }
    }

    @computed get isShown(): boolean {
        return this.isStarted && !this.isSeenInOtherWindow && this.preferenceStore.seenVersion !== CARTA_INFO.version;
    }

    @action start = (): void => {
        this.isStarted = true;
    };

    /** The user has opened the page or closed the button. The other windows do not show it any more either. */
    markSeen = (): void => {
        if (this.preferenceStore.seenVersion !== CARTA_INFO.version) {
            this.preferenceStore.setPreference(PreferenceKeys.SEEN_VERSION, CARTA_INFO.version);
            this.channel?.postMessage(CARTA_INFO.version);
        }
    };
}
