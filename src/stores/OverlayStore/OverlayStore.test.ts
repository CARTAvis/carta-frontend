import {runInAction} from "mobx";

import {PreferenceKeys} from "enums";
import {AppStore, PreferenceStore} from "stores";

import {type OverlaySettings} from "./OverlayStore";

describe("OverlaySettings toggleLabels", () => {
    let overlay: OverlaySettings;

    function resetVisibility() {
        overlay.title.setVisible(false);
        overlay.labels.setVisible(true);
        overlay.numbers.setVisible(true);
    }

    beforeEach(() => {
        overlay = AppStore.Instance.overlaySettings;
        resetVisibility();
    });

    afterEach(resetVisibility);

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

    test("hiding and showing preserves title-only visibility", () => {
        overlay.title.setVisible(true);
        overlay.labels.setVisible(false);
        overlay.numbers.setVisible(false);

        expect(overlay.isLabelsHidden).toBe(false);

        overlay.toggleLabels();
        expect(overlay.isLabelsHidden).toBe(true);
        expect(overlay.title.isVisible).toBe(false);

        overlay.toggleLabels();
        expect(overlay.isLabelsHidden).toBe(false);
        expect(overlay.title.isVisible).toBe(true);
        expect(overlay.labels.isVisible).toBe(false);
        expect(overlay.numbers.isVisible).toBe(false);
    });

    test("turning a setting on and back off clears the previous toggle snapshot", () => {
        overlay.title.setVisible(true);
        overlay.labels.setVisible(false);
        overlay.numbers.setVisible(false);

        overlay.toggleLabels();
        overlay.labels.setVisible(true);
        overlay.labels.setVisible(false);

        expect(overlay.isLabelsHidden).toBe(true);

        overlay.toggleLabels();
        expect(overlay.title.isVisible).toBe(false);
        expect(overlay.labels.isVisible).toBe(true);
        expect(overlay.numbers.isVisible).toBe(true);
    });

    describe("label visibility preference", () => {
        const preferenceKey = PreferenceKeys.WCS_OVERLAY_AST_LABELS_VISIBLE;

        function setLabelPreference(isVisible: boolean) {
            runInAction(() => PreferenceStore.Instance.preferences.set(preferenceKey, isVisible));
        }

        afterEach(() => {
            runInAction(() => PreferenceStore.Instance.preferences.delete(preferenceKey));
        });

        test("a preference change waits for the preference to be applied, as when a frame is created", () => {
            setLabelPreference(false);

            expect(overlay.labels.isShown).toBe(true);

            overlay.applyLabelsPreference();

            expect(overlay.labels.isShown).toBe(false);
            expect(overlay.numbers.isShown).toBe(true);

            setLabelPreference(true);
            overlay.applyLabelsPreference();

            expect(overlay.labels.isShown).toBe(true);
        });

        test("shows tick numbers if the preference hides the only overlay saved by the toolbar", () => {
            overlay.numbers.setVisible(false);
            overlay.toggleLabels();
            setLabelPreference(false);
            overlay.applyLabelsPreference();

            expect(overlay.isLabelsHidden).toBe(true);
            overlay.toggleLabels();

            expect(overlay.labels.isShown).toBe(false);
            expect(overlay.numbers.isShown).toBe(true);
        });

        test("restores newly enabled labels when showing toolbar-hidden overlays", () => {
            setLabelPreference(false);
            overlay.applyLabelsPreference();
            expect(overlay.labels.isShown).toBe(false);
            overlay.toggleLabels();
            setLabelPreference(true);
            overlay.applyLabelsPreference();

            expect(overlay.isLabelsHidden).toBe(true);
            overlay.toggleLabels();

            expect(overlay.labels.isShown).toBe(true);
            expect(overlay.numbers.isShown).toBe(true);
        });
    });
});
