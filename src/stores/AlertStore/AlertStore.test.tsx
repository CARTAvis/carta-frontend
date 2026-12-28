import {Alert} from "@blueprintjs/core";
import {fireEvent, render, screen} from "@testing-library/react";

import {AlertType} from "enums";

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

describe("AlertStore during a question whether to reconnect", () => {
    test("keeps the question when a request fails with the connection", async () => {
        const alertStore = AlertStore.Instance;
        rs.spyOn(console, "warn").mockImplementation(() => {});
        const answer = alertStore.showRetryAlert("Reconnect?");
        alertStore.showAlert("Error loading file");

        expect(alertStore.alertType).toBe(AlertType.Retry);
        alertStore.handleInteractiveAlertClosed(true);
        await expect(answer).resolves.toBe(true);

        alertStore.showAlert("Error loading file");
        expect([alertStore.alertType, alertStore.alertText]).toEqual([AlertType.Info, "Error loading file"]);
        alertStore.dismissAlert();
    });
});
