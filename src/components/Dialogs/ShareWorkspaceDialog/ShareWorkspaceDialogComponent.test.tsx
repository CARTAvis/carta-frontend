import {rs} from "@rstest/core";
import {act, fireEvent, render, screen} from "@testing-library/react";
import {observable, runInAction} from "mobx";

import {DialogId} from "enums";

const MOCK_APP_STORE = observable(
    {
        dialogStore: {dialogVisible: new Map([[DialogId.ShareWorkspace, true]]), hideDialog: rs.fn()},
        apiService: {getSharedWorkspaceKey: rs.fn((_id: string) => Promise.resolve("key")), getStoredWorkspace: rs.fn((_name: string) => Promise.resolve({date: 1}))},
        alertStore: {showInteractiveAlert: rs.fn((_question: string) => Promise.resolve(false))},
        activeWorkspace: {id: "w1", name: "survey", editable: true, date: 1},
        // The controller reports that it does not accept changes to workspaces. The backend writes files.
        isWorkspaceStorageReadOnly: true,
        isReadOnly: false,
        saveWorkspace: rs.fn((_name: string) => Promise.resolve(true)),
        isDarkTheme: false
    },
    {saveWorkspace: false, apiService: false, alertStore: false, activeWorkspace: observable.ref}
);

rs.mock("stores", () => ({
    // Read the store through a getter. The mock is made before this file's constants exist.
    AppStore: {
        // eslint-disable-next-line @typescript-eslint/naming-convention
        get Instance() {
            return MOCK_APP_STORE;
        }
    }
}));
rs.mock("../../Shared", () => ({AppToaster: {show: rs.fn()}, copyToClipboardWithToast: rs.fn(), WarningToast: rs.fn()}));

import {AppToaster} from "../../Shared";

import {ShareWorkspaceDialogComponent} from "./ShareWorkspaceDialogComponent";

describe("ShareWorkspaceDialogComponent", () => {
    beforeEach(() => {
        rs.clearAllMocks();
        runInAction(() => {
            MOCK_APP_STORE.isWorkspaceStorageReadOnly = true;
            MOCK_APP_STORE.isReadOnly = false;
        });
    });

    test("does not save before sharing when the server does not accept changes to workspaces, although the backend writes files", async () => {
        render(<ShareWorkspaceDialogComponent />);
        const checkbox = screen.getByLabelText("Save workspace before sharing") as HTMLInputElement;
        expect(checkbox.disabled).toBe(true);
        fireEvent.click(checkbox);

        await act(async () => {
            fireEvent.click(screen.getByText("Generate link"));
        });

        expect(MOCK_APP_STORE.saveWorkspace).not.toHaveBeenCalled();
        expect(MOCK_APP_STORE.apiService.getSharedWorkspaceKey).toHaveBeenCalledWith("w1");
    });

    test("saves before sharing when the server accepts changes to workspaces, although the backend does not write files", async () => {
        runInAction(() => {
            MOCK_APP_STORE.isWorkspaceStorageReadOnly = false;
            MOCK_APP_STORE.isReadOnly = true;
        });
        render(<ShareWorkspaceDialogComponent />);
        const checkbox = screen.getByLabelText("Save workspace before sharing") as HTMLInputElement;
        expect(checkbox.disabled).toBe(false);
        fireEvent.click(checkbox);

        await act(async () => {
            fireEvent.click(screen.getByText("Generate link"));
        });

        expect(MOCK_APP_STORE.saveWorkspace).toHaveBeenCalledWith("survey", {canOverwrite: true});
    });

    test.each([true, false])("asks before it replaces a workspace that another window has saved since (%s)", async isConfirmed => {
        runInAction(() => (MOCK_APP_STORE.isWorkspaceStorageReadOnly = false));
        MOCK_APP_STORE.apiService.getStoredWorkspace.mockResolvedValueOnce({date: 2});
        MOCK_APP_STORE.alertStore.showInteractiveAlert.mockResolvedValueOnce(isConfirmed);
        render(<ShareWorkspaceDialogComponent />);
        fireEvent.click(screen.getByLabelText("Save workspace before sharing"));
        await act(async () => void fireEvent.click(screen.getByText("Generate link")));
        expect(MOCK_APP_STORE.alertStore.showInteractiveAlert).toHaveBeenCalledTimes(1);
        expect(MOCK_APP_STORE.saveWorkspace).toHaveBeenCalledTimes(isConfirmed ? 1 : 0);
        expect(MOCK_APP_STORE.apiService.getSharedWorkspaceKey).toHaveBeenCalledTimes(isConfirmed ? 1 : 0);
    });

    test.each([
        {reason: "fails", reply: () => Promise.reject(new Error("503"))},
        {reason: "returns no key", reply: () => Promise.resolve("")}
    ])("lets the user try again when the request $reason", async ({reply}) => {
        rs.spyOn(console, "error").mockImplementation(() => {});
        MOCK_APP_STORE.apiService.getSharedWorkspaceKey.mockImplementationOnce(reply);
        render(<ShareWorkspaceDialogComponent />);
        const clickGenerate = () => act(async () => void fireEvent.click(screen.getByText("Generate link")));

        await clickGenerate();
        expect(AppToaster.show).toHaveBeenCalledTimes(1);
        await clickGenerate();

        expect(MOCK_APP_STORE.apiService.getSharedWorkspaceKey).toHaveBeenCalledTimes(2);
        expect(screen.getByDisplayValue(/key=key/)).toBeTruthy();
    });
});
