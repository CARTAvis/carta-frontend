import type React from "react";
import {Classes, type MaybeElement} from "@blueprintjs/core";
import type {IconName} from "@blueprintjs/icons";
import {action, makeObservable, observable} from "mobx";

import {AlertType} from "enums";
import {Deferred} from "services";

import {type NoticeLevel, NoticeLog} from "../Scripting/NoticeLog";

export class AlertStore {
    private static staticInstance: AlertStore;

    public static get Instance() {
        if (!AlertStore.staticInstance) {
            AlertStore.staticInstance = new AlertStore();
        }
        return AlertStore.staticInstance;
    }

    @observable isAlertVisible: boolean = false;
    @observable alertText: string | React.ReactNode = "";
    @observable alertIcon: IconName | MaybeElement = undefined;
    @observable alertType: AlertType = AlertType.Info;
    @observable interactiveAlertText: string | React.ReactNode = "";
    @observable shouldShowDashboardLink: boolean = false;
    private interactionPromise: Deferred<boolean> | null;

    private keyDownHandler = (ev: KeyboardEvent) => {
        const hasNoModifier = !ev.shiftKey && !ev.altKey && !ev.metaKey && !ev.ctrlKey;
        // Only intercept Enter when interactive or retry alert is visible. A focused button of the alert
        // handles Enter itself, so that Enter on Cancel cancels.
        const isButtonFocused = !!(ev.target as Element | null)?.closest?.(`.${Classes.ALERT} button`);
        if (this.isAlertVisible && (this.alertType === AlertType.Interactive || this.alertType === AlertType.Retry) && ev.key === "Enter" && hasNoModifier && !isButtonFocused) {
            ev.preventDefault();
            ev.stopPropagation();
            this.handleInteractiveAlertClosed(true);
        }
        // ESC key dismisses all alerts
        if (this.isAlertVisible && ev.key === "Escape" && hasNoModifier) {
            ev.preventDefault();
            ev.stopPropagation();
            if (this.alertType === AlertType.Interactive || this.alertType === AlertType.Retry) {
                this.handleInteractiveAlertClosed(false);
            } else {
                this.dismissAlert();
            }
        }
    };

    /** Keeps an alert, so that a script can read it. Returns whether the alert opens as a dialog. */
    private isShown(level: NoticeLevel, text: string | React.ReactNode): boolean {
        const log = NoticeLog.Instance;
        log.add("alert", level, text, log.areAlertsShown);
        return log.areAlertsShown;
    }

    @action showAlert = (text: string | React.ReactNode, icon?: IconName | MaybeElement, shouldShowDashboard = false) => {
        // An alert that only tells reports a failure or a refusal, such as a file that cannot be loaded.
        if (!this.isShown("error", text)) {
            return;
        }
        // Requests that fail with the connection show their errors after the question whether to reconnect. Keep the question.
        if (this.isAlertVisible && this.alertType === AlertType.Retry) {
            console.warn(text);
            return;
        }
        this.alertText = text;
        this.alertIcon = icon;
        this.alertType = AlertType.Info;
        this.shouldShowDashboardLink = shouldShowDashboard;
        this.isAlertVisible = true;

        document.addEventListener("keydown", this.keyDownHandler, true);
    };

    @action dismissAlert = () => {
        this.isAlertVisible = false;

        document.removeEventListener("keydown", this.keyDownHandler, true);
    };

    /** Asks a question. Resolves to whether the user answered OK. The answer is No when alerts are not shown, because nobody could close the dialog. */
    @action showInteractiveAlert = (text: string | React.ReactNode, icon?: IconName | MaybeElement, shouldShowDashboard = false) => {
        if (!this.isShown("warning", text)) {
            return Promise.resolve(false);
        }
        this.interactiveAlertText = text;
        this.alertIcon = icon;
        this.alertType = AlertType.Interactive;
        this.isAlertVisible = true;
        this.shouldShowDashboardLink = shouldShowDashboard;
        this.interactionPromise = new Deferred<boolean>();

        document.addEventListener("keydown", this.keyDownHandler, true);

        return this.interactionPromise.promise;
    };

    /** Asks whether to try again. Resolves when the user closes the alert, or to null at once when alerts are not shown, because then nobody is asked. */
    @action showRetryAlert = (text: string | React.ReactNode, icon?: IconName | MaybeElement, shouldShowDashboard = false): Promise<boolean | null> => {
        if (!this.isShown("warning", text)) {
            return Promise.resolve(null);
        }
        this.interactiveAlertText = text;
        this.alertIcon = icon;
        this.alertType = AlertType.Retry;
        this.isAlertVisible = true;
        this.shouldShowDashboardLink = shouldShowDashboard;
        this.interactionPromise = new Deferred<boolean>();

        document.addEventListener("keydown", this.keyDownHandler, true);

        return this.interactionPromise.promise;
    };

    @action handleInteractiveAlertClosed = (isConfirmed: boolean) => {
        this.isAlertVisible = false;

        document.removeEventListener("keydown", this.keyDownHandler, true);

        if (this.interactionPromise) {
            this.interactionPromise.resolve(isConfirmed);
            this.interactionPromise = null;
        }
    };

    private constructor() {
        makeObservable(this);
    }
}
