import * as React from "react";
import Editor from "react-simple-code-editor";
import {AnchorButton, Classes, type DialogProps, Intent} from "@blueprintjs/core";
import classNames from "classnames";
import {action, flowResult, makeObservable, observable} from "mobx";
import {observer} from "mobx-react";
import * as prism from "prismjs";

import {DraggableDialogComponent} from "components/Dialogs";
import {AppToaster, WarningToast} from "components/Shared";
import {DialogId} from "enums";
import {Snippet, UserDataExistsError} from "models";
import {AlertStore, AppStore, SnippetStore} from "stores";

import {overwriteQuestionOf, SaveSnippetDialogComponent} from "./SaveSnippetDialog/SaveSnippetDialogComponent";
import {ThemeProvider} from "./ThemeProvider";

import "./CodeSnippetDialogComponent.scss";

@observer
export class CodeSnippetDialogComponent extends React.Component {
    @observable isSaveDialogOpen: boolean = false;
    private editorRef;

    private static readonly DefaultWidth = 700;
    private static readonly DefaultHeight = 400;
    private static readonly MinWidth = 475;
    private static readonly MinHeight = 300;

    constructor(props: any) {
        super(props);
        makeObservable(this);
    }

    @action hideSaveDialog = () => {
        this.isSaveDialogOpen = false;
        this.tryRefocusEditor();
    };

    @action showSaveDialog = () => {
        this.isSaveDialogOpen = true;
    };

    private tryRefocusEditor = () => {
        const focusFunction = this.editorRef?._input?.focus;
        if (focusFunction && typeof focusFunction === "function") {
            this.editorRef._input.focus();
        }
    };

    applyHighlight = (code: string) => {
        return prism
            .highlight(code, prism.languages.js, "js")
            .split("\n")
            .map((line, i) => `<span class='editor-line-number'>${i + 1}</span>${line}`)
            .join("\n");
    };

    /** @param canOverwrite - Whether the user has agreed to replace the snippet of the name. */
    handleSaveClicked = async (snippetName: string, categories: string[], canOverwrite: boolean) => {
        const snippetStore = SnippetStore.Instance;
        const snippet: Snippet = {
            code: snippetStore.activeSnippet?.code,
            categories,
            snippetVersion: Snippet.SNIPPET_VERSION,
            frontendVersion: Snippet.FRONTEND_VERSION
        };
        let isSaved: boolean;
        try {
            isSaved = await flowResult(snippetStore.saveSnippet(snippetName, snippet, {canOverwrite}));
        } catch (err) {
            if (!(err instanceof UserDataExistsError) || !(await AlertStore.Instance.showInteractiveAlert(overwriteQuestionOf(snippetName)))) {
                return;
            }
            // Another window has saved the name since.
            isSaved = await flowResult(snippetStore.saveSnippet(snippetName, snippet, {canOverwrite: true}));
        }
        if (isSaved) {
            this.hideSaveDialog();
            snippetStore.setActiveSnippet(snippet, snippetName);
        }
    };

    handleExecuteClicked = async () => {
        const snippetStore = SnippetStore.Instance;

        if (snippetStore.isInputValid && !snippetStore.isExecuting) {
            const success = await snippetStore.executeCurrentSnippet();
            if (!success) {
                AppToaster.show(WarningToast("Error encountered while executing snippet. See JavaScript console for details."));
            }
        }
        this.tryRefocusEditor();
    };

    handleDeleteClicked = async () => {
        const appStore = AppStore.Instance;
        const activeSnippetName = appStore.snippetStore.activeSnippetName;
        const isConfirmed = await appStore.alertStore.showInteractiveAlert("Are you sure you want to delete this snippet?");
        if (isConfirmed && activeSnippetName) {
            const isDeleted = await appStore.snippetStore.deleteSnippet(activeSnippetName);
            if (isDeleted) {
                appStore.snippetStore.clearActiveSnippet();
            }
        }
    };

    handleNewClicked = async () => {
        const appStore = AppStore.Instance;
        const isConfirmed = await appStore.alertStore.showInteractiveAlert("Are you sure you want to clear the current snippet?");
        if (isConfirmed) {
            appStore.snippetStore.clearActiveSnippet();
        }
    };

    private handleKeyDown = (ev: React.KeyboardEvent<HTMLElement>) => {
        if (ev.type === "keydown" && ev.key !== "Enter") {
            return;
        }
        // Ctrl/Cmd + Enter executes current code
        if (ev.ctrlKey || ev.metaKey) {
            this.handleExecuteClicked();
        }
    };

    public render() {
        const appStore = AppStore.Instance;
        const snippetStore = appStore.snippetStore;
        const className = classNames("code-snippet-dialog", {[Classes.DARK]: appStore.isDarkTheme});

        const dialogProps: DialogProps = {
            icon: "console",
            className: className,
            canEscapeKeyClose: !this.isSaveDialogOpen,
            canOutsideClickClose: false,
            isOpen: appStore.dialogStore.dialogVisible.get(DialogId.Snippet) ?? false,
            isCloseButtonShown: true,
            title: "Edit Code Snippet"
        };

        const editor = (
            <Editor
                className={"language-js line-numbers"}
                value={snippetStore.activeSnippet?.code}
                onValueChange={snippetStore.setSnippetString}
                onKeyDown={this.handleKeyDown}
                highlight={this.applyHighlight}
                tabSize={4}
                autoFocus={true}
                textareaId="codeArea"
                style={{
                    fontFamily: "'Fira code', 'Fira Mono', monospace",
                    fontSize: 12
                }}
                placeholder="Enter execution string"
                ref={ref => {
                    this.editorRef = ref;
                }}
            />
        );

        return (
            <DraggableDialogComponent
                dialogProps={dialogProps}
                defaultWidth={CodeSnippetDialogComponent.DefaultWidth}
                defaultHeight={CodeSnippetDialogComponent.DefaultHeight}
                minWidth={CodeSnippetDialogComponent.MinWidth}
                minHeight={CodeSnippetDialogComponent.MinHeight}
                isResizingEnabled={true}
                dialogId={DialogId.Snippet}
            >
                <div className={Classes.DIALOG_BODY}>
                    <ThemeProvider darkTheme={appStore.isDarkTheme} children={editor} />
                </div>
                <div className={Classes.DIALOG_FOOTER}>
                    <div className={Classes.DIALOG_FOOTER_ACTIONS}>
                        <AnchorButton icon="play" intent={Intent.SUCCESS} onClick={this.handleExecuteClicked} disabled={!snippetStore.isInputValid || snippetStore.isExecuting} text="Execute" />
                    </div>
                    <div className="spacer" />
                    <div className={Classes.DIALOG_FOOTER_ACTIONS}>
                        <AnchorButton icon="add" intent={Intent.SUCCESS} onClick={this.handleNewClicked} disabled={snippetStore.isExecuting} text="New" />
                        <AnchorButton icon="trash" intent={Intent.WARNING} onClick={this.handleDeleteClicked} disabled={snippetStore.isExecuting || !snippetStore.activeSnippetName} text="Delete" />
                        <AnchorButton icon="floppy-disk" intent={Intent.PRIMARY} onClick={this.showSaveDialog} disabled={snippetStore.isExecuting} text="Save" />
                    </div>
                </div>
                <SaveSnippetDialogComponent onSaveClicked={this.handleSaveClicked} onCancelClicked={this.hideSaveDialog} isOpen={this.isSaveDialogOpen} />
            </DraggableDialogComponent>
        );
    }
}
