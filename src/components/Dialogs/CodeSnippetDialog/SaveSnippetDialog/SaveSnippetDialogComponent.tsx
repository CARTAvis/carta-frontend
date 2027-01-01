import * as React from "react";
import {AnchorButton, Classes, Dialog, FormGroup, InputGroup, Intent, TagInput} from "@blueprintjs/core";
import classNames from "classnames";
import {action, computed, makeObservable, observable} from "mobx";
import {observer} from "mobx-react";

import {AlertStore, AppStore, SnippetStore} from "stores";

import "./SaveSnippetDialogComponent.scss";

interface SaveSnippetDialogProps {
    onSaveClicked: (snippetName: string, categories: string[], canOverwrite: boolean) => void;
    onCancelClicked: () => void;
    isOpen: boolean;
}

export function overwriteQuestionOf(snippetName: string): string {
    return `Are you sure to overwrite the existing snippet ${snippetName}?`;
}

@observer
export class SaveSnippetDialogComponent extends React.Component<SaveSnippetDialogProps> {
    /** The name to save under. The active snippet, which Delete uses, keeps its name until the save succeeds. */
    @observable private snippetName: string = "";

    constructor(props: any) {
        super(props);
        makeObservable(this);
    }

    componentDidMount() {
        this.setSnippetName(SnippetStore.Instance.activeSnippetName);
    }

    componentDidUpdate(prevProps: SaveSnippetDialogProps) {
        if (this.props.isOpen && !prevProps.isOpen) {
            this.setSnippetName(SnippetStore.Instance.activeSnippetName);
        }
    }

    @action private setSnippetName = (name: string | undefined) => {
        this.snippetName = name ?? "";
    };

    private handleInput = (ev: React.ChangeEvent<HTMLInputElement>) => {
        this.setSnippetName(ev.currentTarget.value);
    };

    @action private handleCategoriesAdded = (newCategories?: string[]) => {
        if (newCategories) {
            const existingCategories = SnippetStore.Instance.activeSnippet.categories;
            for (const category of newCategories) {
                if (!existingCategories.includes(category)) {
                    existingCategories.push(category);
                }
            }
        }
    };

    @action private handleCategoryRemoved = (_value, index) => {
        const snippet = SnippetStore.Instance.activeSnippet;
        if (index >= 0 && index < snippet.categories.length) {
            const categoryToRemove = snippet.categories[index];
            snippet.categories = snippet.categories.filter(t => t !== categoryToRemove);
        }
    };

    private handleKeyDown = ev => {
        if (ev.key === "Enter" && this.snippetName.length) {
            this.saveSnippet();
        }
    };

    @computed get validInput() {
        const snippetStore = SnippetStore.Instance;
        return this.snippetName.length > 0 && snippetStore.activeSnippet?.categories;
    }

    saveSnippet = async () => {
        const snippetStore = SnippetStore.Instance;
        const name = this.snippetName;

        if (!name || !snippetStore.activeSnippet?.categories) {
            return;
        }

        const isKnown = snippetStore.snippets.has(name);
        if (isKnown && !(await AlertStore.Instance.showInteractiveAlert(overwriteQuestionOf(name)))) {
            return;
        }
        this.props.onSaveClicked(name, snippetStore.activeSnippet.categories, isKnown);
    };

    render() {
        const appStore = AppStore.Instance;
        const snippetStore = appStore.snippetStore;
        const snippet = snippetStore.activeSnippet;
        const className = classNames("snippet-save-dialog", {[Classes.DARK]: appStore.isDarkTheme});

        return (
            <Dialog
                icon="console"
                backdropClassName="minimal-dialog-backdrop"
                className={className}
                canOutsideClickClose={false}
                isOpen={this.props.isOpen}
                onClose={this.props.onCancelClicked}
                canEscapeKeyClose={true}
                portalClassName="save-dialog-portal"
                title="Save Code Snippet"
            >
                <div className={Classes.DIALOG_BODY}>
                    <FormGroup inline={true} label="Name" className="snippet-save-dialog-formgroup">
                        <InputGroup className="snippet-name-input" fill={true} placeholder="Enter snippet name" value={this.snippetName} autoFocus={true} onChange={this.handleInput} onKeyDown={this.handleKeyDown} />
                    </FormGroup>
                    <FormGroup inline={true} label="Categories" className="snippet-save-dialog-formgroup">
                        <TagInput
                            intent={Intent.PRIMARY}
                            fill={true}
                            placeholder="Enter categories as comma-separated list"
                            addOnBlur={true}
                            tagProps={{minimal: true}}
                            values={snippet.categories}
                            onAdd={this.handleCategoriesAdded}
                            onRemove={this.handleCategoryRemoved}
                        />
                    </FormGroup>
                </div>
                <div className={Classes.DIALOG_FOOTER}>
                    <div className={Classes.DIALOG_FOOTER_ACTIONS}>
                        <AnchorButton intent={Intent.PRIMARY} onClick={this.saveSnippet} text="Save" disabled={!this.validInput} />
                    </div>
                </div>
            </Dialog>
        );
    }
}
