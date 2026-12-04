import {AlertType} from "enums";

import {NoticeLog} from "../Scripting/NoticeLog";

import {AlertStore} from "./AlertStore";

describe("AlertStore", () => {
    const store = AlertStore.Instance;

    afterEach(() => {
        while (store.isAlertVisible) {
            store.handleInteractiveAlertClosed(false);
        }
    });

    test("shows interactive alerts in order without orphaning their promises", async () => {
        const firstResult = store.showInteractiveAlert("First");
        const secondResult = store.showRetryAlert("Second");

        expect(store.interactiveAlertText).toBe("First");
        expect(store.alertType).toBe(AlertType.Interactive);

        store.handleInteractiveAlertClosed(true);

        await expect(firstResult).resolves.toBe(true);
        expect(store.interactiveAlertText).toBe("Second");
        expect(store.alertType).toBe(AlertType.Retry);
        expect(store.isAlertVisible).toBe(true);

        store.handleInteractiveAlertClosed(false);
        await expect(secondResult).resolves.toBe(false);
    });

    test("dismisses a queued alert without replacing the active alert", async () => {
        const activeResult = store.showInteractiveAlert("Active");
        const queuedResult = store.showInteractiveAlert("Queued");

        store.dismissInteractiveAlert(queuedResult);

        await expect(queuedResult).resolves.toBe(false);
        expect(store.interactiveAlertText).toBe("Active");
        expect(store.isAlertVisible).toBe(true);

        store.handleInteractiveAlertClosed(true);
        await expect(activeResult).resolves.toBe(true);
        expect(store.isAlertVisible).toBe(false);
    });

    test("shows informational alerts after an active confirmation resolves", async () => {
        const result = store.showInteractiveAlert("Confirm");
        store.showAlert("Information");

        expect(store.alertType).toBe(AlertType.Interactive);

        store.handleInteractiveAlertClosed(true);
        await expect(result).resolves.toBe(true);
        expect(store.alertType).toBe(AlertType.Info);
        expect(store.alertText).toBe("Information");
        store.dismissAlert();
        expect(store.isAlertVisible).toBe(false);
    });

    test("dismissing the active alert reveals the next alert and Escape cancels it", async () => {
        const first = store.showInteractiveAlert("First");
        const second = store.showRetryAlert("Second");

        store.dismissInteractiveAlert(first);
        await expect(first).resolves.toBe(false);
        expect(store.interactiveAlertText).toBe("Second");

        document.dispatchEvent(new KeyboardEvent("keydown", {key: "Escape"}));
        await expect(second).resolves.toBe(false);
        expect(store.isAlertVisible).toBe(false);
    });

    test("keeps every alert for scripts, and opens no dialog when alerts are not shown", async () => {
        const log = NoticeLog.Instance;
        const before = log.lastId;
        store.showAlert("Visible alert", "error");
        expect(store.isAlertVisible).toBe(true);
        store.handleInteractiveAlertClosed(false);

        log.areAlertsShown = false;
        try {
            store.showAlert("Hidden alert");
            const isConfirmed = await store.showInteractiveAlert("Continue?");
            expect(store.isAlertVisible).toBe(false);
            expect(isConfirmed).toBe(false);
        } finally {
            log.areAlertsShown = true;
        }
        expect(log.since(before).map(notice => [notice.kind, notice.level, notice.text, notice.isShown])).toEqual([
            ["alert", "error", "Visible alert", true],
            ["alert", "error", "Hidden alert", false],
            ["alert", "warning", "Continue?", false]
        ]);
    });

    test("answers a question with its unattended answer when alerts are not shown", async () => {
        NoticeLog.Instance.areAlertsShown = false;
        try {
            await expect(store.showInteractiveAlert("Delete the regions?")).resolves.toBe(false);
            await expect(store.showInteractiveAlert("Keep waiting?", undefined, false, true)).resolves.toBe(true);
            expect(store.isAlertVisible).toBe(false);
        } finally {
            NoticeLog.Instance.areAlertsShown = true;
        }
    });
});
