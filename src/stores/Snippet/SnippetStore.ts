import {action, computed, flow, makeObservable, observable} from "mobx";

import {AppToaster, SuccessToast} from "components/Shared";
import {isOtherSpelling, Snippet, UserDataExistsError, UserDataWriteError} from "models";
import {ApiService} from "services";
import {AlertStore} from "stores";
import {asyncFunctionOf} from "utilities/scripting/code";

import {EXAMPLE_SNIPPETS} from "./ExampleSnippets";

export class SnippetStore {
    private static staticInstance: SnippetStore;

    public static get Instance() {
        if (!SnippetStore.staticInstance) {
            SnippetStore.staticInstance = new SnippetStore();
        }
        return SnippetStore.staticInstance;
    }

    public static readonly TOASTER_TIMEOUT = 1500;

    @observable snippets: Map<string, Snippet> = new Map<string, Snippet>();
    @observable activeSnippet: Snippet = {
        code: "",
        frontendVersion: Snippet.FRONTEND_VERSION,
        snippetVersion: Snippet.SNIPPET_VERSION,
        categories: []
    };
    @observable activeSnippetName: string | undefined = "";
    @observable isExecuting: boolean = false;

    private constructor() {
        makeObservable(this);
        this.setDefaultSnippets();
        this.clearActiveSnippet();
    }

    public snippetExists = (name: string): boolean => {
        return name.length > 0 && this.snippets.has(name);
    };

    @action setDefaultSnippets = () => {
        if (!this.snippets) {
            this.snippets = new Map<string, Snippet>();
        }
        this.snippets.clear();
        for (const example of EXAMPLE_SNIPPETS) {
            let category = "Examples";
            if (example.section) {
                category += `/${example.section}`;
            }

            const snippet: Snippet = {
                tags: ["example"],
                categories: [category],
                code: example.code,
                frontendVersion: Snippet.FRONTEND_VERSION,
                snippetVersion: Snippet.SNIPPET_VERSION
            };

            this.snippets.set(example.name, snippet);
        }
    };

    /** @param request - The snippets, if they have been asked for already */
    @flow.bound *fetchSnippets(request = ApiService.Instance.getSnippets()) {
        this.setDefaultSnippets();

        try {
            const userSnippets = yield request;
            for (const [name, snippet] of userSnippets) {
                this.snippets.set(name, snippet);
            }
            const previousSnippet = this.snippets.get("_previous");
            if (previousSnippet) {
                this.setActiveSnippet(previousSnippet, "");
            }
        } catch (err) {
            AlertStore.Instance.showAlert("Loading user-defined snippets failed!");
            console.error(err);
        }
    }

    @computed get numSavedSnippets(): number {
        return this.snippets.size;
    }

    @computed get isInputValid() {
        return this.functionToExecute !== undefined;
    }

    @computed
    private get functionToExecute() {
        if (!this.activeSnippet) {
            return undefined;
        }
        try {
            return asyncFunctionOf(this.activeSnippet.code);
        } catch (e) {
            console.error(e);
            return undefined;
        }
    }

    @action setActiveSnippet = (snippet: Snippet, name: string | undefined) => {
        this.activeSnippet = {...snippet};
        if (!this.activeSnippet.categories) {
            this.activeSnippet.categories = [];
        }

        this.activeSnippet.categories = this.activeSnippet.categories.filter(c => c !== "hidden");

        if (snippet.tags?.includes("example")) {
            this.activeSnippetName = "";
        } else {
            this.activeSnippetName = name;
        }
    };

    @action clearActiveSnippet = () => {
        this.activeSnippet = {
            code: "",
            frontendVersion: Snippet.FRONTEND_VERSION,
            snippetVersion: Snippet.SNIPPET_VERSION,
            categories: []
        };
        this.activeSnippetName = "";
    };

    @action setSnippetString = (val: string) => {
        if (!this.activeSnippet) {
            this.clearActiveSnippet();
        }
        this.activeSnippet.code = val;
    };

    /** @throws A `UserDataExistsError` when there is one with the name and `canOverwrite` is false. Another window can have saved it. */
    @flow.bound *saveSnippet(name: string, snippet: Snippet, {isSilent = false, canOverwrite = false}: {isSilent?: boolean; canOverwrite?: boolean} = {}) {
        const previousSnippet = this.snippets.get(name);
        this.snippets.set(name, snippet);

        let reason: string | undefined;
        let existsError: UserDataExistsError | undefined;
        try {
            const success = yield ApiService.Instance.setSnippet(name, snippet, canOverwrite);
            if (success) {
                // As in `LayoutStore.saveLayout`
                const other = [...this.snippets.keys()].find(known => isOtherSpelling(known, name));
                if (other) {
                    const stored = yield ApiService.Instance.getSnippets();
                    if (stored && !stored.has(other)) {
                        this.snippets.delete(other);
                    }
                }
                // Silently exit on success if silent flag is set
                if (!isSilent) {
                    AppToaster.show(SuccessToast("console", `Snippet ${name} saved successfully.`, SnippetStore.TOASTER_TIMEOUT));
                }
                return true;
            }
        } catch (err) {
            if (err instanceof UserDataExistsError) {
                existsError = err;
            } else {
                console.error(err);
                reason = err instanceof UserDataWriteError ? err.message : undefined;
            }
        }

        // Put back the snippet that was saved under the name before
        if (previousSnippet) {
            this.snippets.set(name, previousSnippet);
        } else {
            this.snippets.delete(name);
        }
        if (existsError) {
            throw existsError;
        }
        AlertStore.Instance.showAlert(reason ? `Saving snippet ${name} failed! ${reason}` : `Saving snippet ${name} failed!`);
        return false;
    }

    @flow.bound *deleteSnippet(name: string, isSilent: boolean = false) {
        try {
            const success = yield ApiService.Instance.clearSnippet(name);
            if (success) {
                this.snippets.delete(name);
                // Silently exit on success if silent flag is set
                if (!isSilent) {
                    AppToaster.show(SuccessToast("console", `Snippet ${name} deleted successfully.`, SnippetStore.TOASTER_TIMEOUT));
                }
                return true;
            } else {
                AlertStore.Instance.showAlert(`Deleting snippet ${name} failed!`);
                return false;
            }
        } catch (err) {
            AlertStore.Instance.showAlert(`Deleting snippet ${name} failed!`);
            console.error(err);
            return false;
        }
    }

    @action private setSnippetExecuting = (isExecuting: boolean) => {
        this.isExecuting = isExecuting;
    };

    @flow.bound *executeCurrentSnippet() {
        if (this.functionToExecute && !this.isExecuting) {
            this.setSnippetExecuting(true);
            try {
                yield this.functionToExecute();
                this.setSnippetExecuting(false);

                // Save current snippet as previous
                const snippet: Snippet = {
                    snippetVersion: 1,
                    frontendVersion: "v2.0.0",
                    tags: ["previous"],
                    categories: ["hidden"],
                    requires: [],
                    code: this.activeSnippet?.code
                };
                yield this.saveSnippet("_previous", snippet, {isSilent: true, canOverwrite: true});
                return true;
            } catch (err) {
                this.setSnippetExecuting(false);
                console.warn(err);
                return false;
            }
        } else {
            return false;
        }
    }
}
