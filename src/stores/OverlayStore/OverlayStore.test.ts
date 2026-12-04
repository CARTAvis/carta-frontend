import {AppStore} from "stores";

import {OverlaySettings} from "./OverlayStore";

describe("OverlaySettings toggleLabels", () => {
    let overlay: OverlaySettings;

    beforeEach(() => {
        // AppStore must exist before the overlay settings read the preferences
        expect(AppStore.Instance).toBeDefined();
        overlay = new OverlaySettings();
        overlay.title.setVisible(false);
        overlay.labels.setVisible(true);
        overlay.numbers.setVisible(true);
    });

    test("hiding labels turns off the visible settings of labels and numbers", () => {
        overlay.toggleLabels();

        expect(overlay.isLabelsHidden).toBe(true);
        expect(overlay.labels.isVisible).toBe(false);
        expect(overlay.numbers.isVisible).toBe(false);
        expect(overlay.title.isVisible).toBe(false);
    });

    test("showing labels again restores the previous visible settings", () => {
        overlay.title.setVisible(true);
        overlay.numbers.setVisible(false);

        overlay.toggleLabels();
        overlay.toggleLabels();

        expect(overlay.isLabelsHidden).toBe(false);
        expect(overlay.title.isVisible).toBe(true);
        expect(overlay.labels.isVisible).toBe(true);
        expect(overlay.numbers.isVisible).toBe(false);
    });

    test("the toggle reports hidden when labels, numbers and title are turned off in the settings", () => {
        overlay.labels.setVisible(false);
        overlay.numbers.setVisible(false);

        expect(overlay.isLabelsHidden).toBe(true);

        overlay.toggleLabels();

        expect(overlay.labels.isVisible).toBe(true);
        expect(overlay.numbers.isVisible).toBe(true);
    });

    test("turning labels on in the settings after hiding them shows them", () => {
        overlay.toggleLabels();
        overlay.labels.setVisible(true);

        expect(overlay.isLabelsHidden).toBe(false);
        expect(overlay.labels.isShown).toBe(true);
    });
});
