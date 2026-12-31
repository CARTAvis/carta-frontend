import {Alert} from "@blueprintjs/core";
import {fireEvent, render, screen} from "@testing-library/react";

import {NoticeLog} from "../Scripting/NoticeLog";

import {AlertStore} from "./AlertStore";

describe("AlertStore keyboard", () => {
    const alertStore = AlertStore.Instance;

    /** Shows the alert as `App` does, and returns what the prompt resolves to. */
    function showPrompt() {
        const answer = alertStore.showInteractiveAlert("Delete it?");
        render(
            <Alert isOpen={true} confirmButtonText="OK" cancelButtonText="Cancel" onClose={alertStore.handleInteractiveAlertClosed}>
                Delete it?
            </Alert>
        );
        return answer;
    }

    /** Presses and releases Enter. A Blueprint button is clicked on the release. */
    function pressEnter(element: Element) {
        fireEvent.keyDown(element, {key: "Enter"});
        fireEvent.keyUp(element, {key: "Enter"});
    }

    test.each([
        ["Cancel", false],
        ["OK", true]
    ])("Enter on the focused %s button resolves the prompt as %s", async (label, isConfirmed) => {
        const answer = showPrompt();
        pressEnter(screen.getByText(label).closest("button")!);

        await expect(answer).resolves.toBe(isConfirmed);
    });

    test("Enter confirms the prompt when no button has focus", async () => {
        const answer = showPrompt();
        pressEnter(document.body);

        await expect(answer).resolves.toBe(true);
    });
});

describe("AlertStore for scripts", () => {
    const store = AlertStore.Instance;

    test("keeps every alert, and opens no dialog when alerts are not shown", async () => {
        const log = NoticeLog.Instance;
        const before = log.lastId;
        store.showAlert("Visible alert", "error");
        expect(store.isAlertVisible).toBe(true);
        store.dismissAlert();

        log.areAlertsShown = false;
        try {
            store.showAlert("Hidden alert");
            const answers = [await store.showInteractiveAlert("Continue?"), await store.showRetryAlert("Reconnect?")];
            expect(store.isAlertVisible).toBe(false);
            expect(answers).toEqual([false, false]);
        } finally {
            log.areAlertsShown = true;
        }
        expect(log.since(before).map(notice => [notice.kind, notice.level, notice.text, notice.isShown])).toEqual([
            ["alert", "error", "Visible alert", true],
            ["alert", "error", "Hidden alert", false],
            ["alert", "warning", "Continue?", false],
            ["alert", "warning", "Reconnect?", false]
        ]);
    });
});
