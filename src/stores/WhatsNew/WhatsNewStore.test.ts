import {rs} from "@rstest/core";
import {observable, runInAction} from "mobx";

import {CARTA_INFO} from "models/CARTAInfo/CARTAInfo";
import {type PreferenceStore} from "stores/PreferenceStore/PreferenceStore";

import {WhatsNewStore} from "./WhatsNewStore";

function createSession() {
    const preferences = observable({seenVersion: undefined as string | undefined});
    const setPreference = rs.fn((_key: string, value: string) => runInAction(() => (preferences.seenVersion = value)));
    const channel = {postMessage: rs.fn(), onmessage: null as ((event: MessageEvent) => void) | null};
    const store = new WhatsNewStore(Object.assign(preferences, {setPreference}) as unknown as PreferenceStore, channel);
    return {store, preferences, setPreference, channel};
}

describe("WhatsNewStore", () => {
    test("shows the button once for each version, after the preferences are known", () => {
        const {store, preferences, setPreference, channel} = createSession();
        expect(store.isShown).toBe(false);
        store.start();
        expect(store.isShown).toBe(true);

        store.markSeen();
        store.markSeen();
        expect(store.isShown).toBe(false);
        expect(setPreference).toHaveBeenCalledTimes(1);
        expect(setPreference).toHaveBeenCalledWith("seenVersion", CARTA_INFO.version);
        expect(channel.postMessage).toHaveBeenCalledTimes(1);

        runInAction(() => (preferences.seenVersion = "6.0.1"));
        expect(store.isShown).toBe(true);
    });

    test("hides the button when the user closes it in another window", () => {
        const {store, setPreference, channel} = createSession();
        store.start();
        channel.onmessage?.({data: "6.0.1"} as MessageEvent);
        expect(store.isShown).toBe(true);
        channel.onmessage?.({data: CARTA_INFO.version} as MessageEvent);
        expect(store.isShown).toBe(false);
        expect(setPreference).not.toHaveBeenCalled();
    });
});
