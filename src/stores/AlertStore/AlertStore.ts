import type React from "react";
import type {MaybeElement} from "@blueprintjs/core";
import type {IconName} from "@blueprintjs/icons";
import {action, makeObservable, observable} from "mobx";

import {AlertType} from "enums";
import {Deferred} from "services";

import {type NoticeLevel, NoticeLog} from "../Scripting/NoticeLog";

interface QueuedAlert {
    text: string | React.ReactNode;
    icon?: IconName | MaybeElement;
    shouldShowDashboard: boolean;
    alertType: AlertType;
    deferred?: Deferred<boolean>;
    /** The answer to a question when alerts are not shown. */
    isYesWhenUnattended?: boolean;
}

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
    private interactionPromise: Deferred<boolean> | null = null;
    private alertQueue: QueuedAlert[] = [];

    private keyDownHandler = (ev: KeyboardEvent) => {
        const hasNoModifier = !ev.shiftKey && !ev.altKey && !ev.metaKey && !ev.ctrlKey;
        // Only intercept Enter when interactive or retry alert is visible
        if (this.isAlertVisible && (this.alertType === AlertType.Interactive || this.alertType === AlertType.Retry) && ev.key === "Enter" && hasNoModifier) {
            ev.preventDefault();
            ev.stopPropagation();
            this.handleInteractiveAlertClosed(true);
        }
        // ESC key dismisses all alerts
        if (this.isAlertVisible && ev.key === "Escape" && hasNoModifier) {
            ev.preventDefault();
            ev.stopPropagation();
            this.handleInteractiveAlertClosed(false);
        }
    };

    @action showAlert = (text: string | React.ReactNode, icon?: IconName | MaybeElement, shouldShowDashboard = false) => {
        this.queueAlert({text, icon, shouldShowDashboard, alertType: AlertType.Info});
    };

    @action dismissAlert = () => this.handleInteractiveAlertClosed(false);

    /**
     * Asks a question. Resolves to whether the user answered OK.
     *
     * @param isYesWhenUnattended - whether the answer is Yes when alerts are not shown. Pass true when No would undo
     * what a script asked for, such as a question whether to keep waiting.
     */
    @action showInteractiveAlert = (text: string | React.ReactNode, icon?: IconName | MaybeElement, shouldShowDashboard = false, isYesWhenUnattended = false) => {
        return this.queueInteractiveAlert(text, icon, shouldShowDashboard, AlertType.Interactive, isYesWhenUnattended);
    };

    @action showRetryAlert = (text: string | React.ReactNode, icon?: IconName | MaybeElement, shouldShowDashboard = false) => {
        return this.queueInteractiveAlert(text, icon, shouldShowDashboard, AlertType.Retry);
    };

    private queueInteractiveAlert(text: string | React.ReactNode, icon: IconName | MaybeElement, shouldShowDashboard: boolean, alertType: AlertType, isYesWhenUnattended = false) {
        const deferred = new Deferred<boolean>();
        this.queueAlert({text, icon, shouldShowDashboard, alertType, deferred, isYesWhenUnattended});
        return deferred.promise;
    }

    private queueAlert(alert: QueuedAlert) {
        // Keep the alert, so that a script can read it. When alerts are not shown, for example in a
        // headless browser that a script drives, do not open a dialog that nobody closes. Answer a
        // question with No, unless the caller asks for Yes.
        const log = NoticeLog.Instance;
        // An alert that only tells reports a failure or a refusal, such as a file that cannot be
        // loaded. An alert that asks a question warns about what an action changes.
        const level: NoticeLevel = alert.deferred ? "warning" : "error";
        log.add("alert", level, alert.text, log.areAlertsShown);
        if (!log.areAlertsShown) {
            alert.deferred?.resolve(alert.isYesWhenUnattended ?? false);
            return;
        }
        if (this.isAlertVisible) {
            this.alertQueue.push(alert);
        } else {
            this.showNextAlert(alert);
        }
    }

    private showNextAlert(alert: QueuedAlert) {
        if (alert.deferred) {
            this.interactiveAlertText = alert.text;
        } else {
            this.alertText = alert.text;
        }
        this.alertIcon = alert.icon;
        this.alertType = alert.alertType;
        this.isAlertVisible = true;
        this.shouldShowDashboardLink = alert.shouldShowDashboard;
        this.interactionPromise = alert.deferred ?? null;
        document.addEventListener("keydown", this.keyDownHandler, true);
    }

    @action handleInteractiveAlertClosed = (isConfirmed: boolean) => {
        this.interactionPromise?.resolve(isConfirmed);
        this.interactionPromise = null;
        const nextAlert = this.alertQueue.shift();
        if (nextAlert) {
            this.showNextAlert(nextAlert);
        } else {
            this.isAlertVisible = false;
            document.removeEventListener("keydown", this.keyDownHandler, true);
        }
    };

    @action dismissInteractiveAlert = (promise: Promise<boolean>) => {
        if (this.interactionPromise?.promise === promise) {
            this.handleInteractiveAlertClosed(false);
        } else {
            const alertIndex = this.alertQueue.findIndex(alert => alert.deferred?.promise === promise);
            if (alertIndex >= 0) {
                this.alertQueue.splice(alertIndex, 1)[0].deferred?.resolve(false);
            }
        }
    };

    private constructor() {
        makeObservable(this);
    }
}
