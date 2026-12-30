import {action, computed, makeObservable, observable} from "mobx";

import {AppToaster} from "components/Shared";

export interface DesktopUpdate {
    version: string;
    /** The user has closed the button for this version, now or in an earlier session. */
    isDismissed: boolean;
}

/** What the desktop app gives to the page if it can look for updates. The app itself checks, downloads and installs. */
export interface DesktopUpdateBridge {
    /** Calls the listener with each change, and at once if an update is known already. `undefined`: the update is installed. */
    onChange: (listener: (update: DesktopUpdate | undefined) => void) => void;
    /** Asks the user, and then installs the update. */
    install: () => void;
    /** Hides the button in all windows, until there is a newer version. */
    dismiss: () => void;
}

/** Offers an update of the desktop app. In a browser, there is never one. */
export class DesktopUpdateStore {
    @observable.ref private update: DesktopUpdate | undefined = undefined;

    constructor(private readonly bridge: DesktopUpdateBridge | undefined = (window as {cartaUpdates?: DesktopUpdateBridge}).cartaUpdates) {
        makeObservable(this);
        bridge?.onChange(action(update => (this.update = update)));
    }

    /** Whether the desktop app looks for updates. Then the page does not need to. */
    get isSupported(): boolean {
        return this.bridge !== undefined;
    }

    /** The version that the user can install, also after the user has closed the button */
    @computed get version(): string | undefined {
        return this.update?.version;
    }

    @computed get isButtonShown(): boolean {
        return this.update?.isDismissed === false;
    }

    install = (): void => this.bridge?.install();

    dismiss = (): void => {
        this.bridge?.dismiss();
        AppToaster.show({icon: "info-sign", message: "You can update later from the Help menu.", timeout: 5000});
    };
}
