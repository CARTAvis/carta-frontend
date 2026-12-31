import * as React from "react";
import type {IChangeEvent} from "@rjsf/core";
import {once} from "lodash";
import {observer} from "mobx-react";

import {CustomUIStore} from "stores/CustomUI/CustomUIStore";
import {LogStore} from "stores/LogStore/LogStore";

import {CustomUIErrorBoundary} from "../Shared/ErrorBoundary/CustomUIErrorBoundary";

import {ajv8Validator, BlueprintForm} from "./BlueprintTheme";
import {Plot} from "./PlotField";

interface CustomUIContentProps {
    id: string;
}

@observer
export class CustomUIContent extends React.Component<CustomUIContentProps> {
    private readonly containerRef = React.createRef<HTMLDivElement>();
    private mountedDef: object | null = null;
    private localCleanup: (() => void) | undefined;

    componentDidMount() {
        this.mountImperative();
    }

    componentDidUpdate() {
        this.mountImperative();
    }

    componentWillUnmount() {
        this.runLocalCleanup();
    }

    private mountImperative() {
        const def = CustomUIStore.Instance.definitions.get(this.props.id);
        if (!def?.render || !this.containerRef.current) {
            return;
        }
        // Only (re)mount when the definition object identity changes.
        if (this.mountedDef === def) {
            return;
        }
        this.runLocalCleanup();
        this.containerRef.current.replaceChildren();
        try {
            const cleanup = def.render(this.containerRef.current);
            // The store runs it when the definition is replaced, and this component when it is closed
            this.localCleanup = typeof cleanup === "function" ? once(cleanup) : undefined;
            if (this.localCleanup) {
                CustomUIStore.Instance.setCleanup(this.props.id, this.localCleanup);
            }
            this.mountedDef = def;
        } catch (err) {
            console.error(`[customUI] imperative render for "${this.props.id}" threw`, err);
        }
    }

    private runLocalCleanup() {
        if (this.localCleanup) {
            try {
                this.localCleanup();
            } catch (err) {
                console.error(`[customUI] cleanup for "${this.props.id}" threw`, err);
            }
            this.localCleanup = undefined;
        }
        this.mountedDef = null;
    }

    /** Calls a handler of the snippet. Its error must not reach React, which would take the form away. */
    private callHandler(name: "onChange" | "onSubmit", formData: any) {
        try {
            CustomUIStore.Instance.definitions.get(this.props.id)?.[name]?.(formData);
        } catch (err) {
            const message = `Custom UI "${this.props.id}" ${name} failed: ${err instanceof Error ? err.message : err}`;
            console.error(message, err);
            LogStore.Instance.addError(message, ["customUI"]);
        }
    }

    render() {
        const {id} = this.props;
        const def = CustomUIStore.Instance.definitions.get(id);
        if (!def) {
            return <div className="custom-ui-empty">No definition for "{id}".</div>;
        }
        // A form takes two functions for equal, so it would not pass on a plot with only new callbacks
        if (def.isPlot) {
            return (
                <CustomUIErrorBoundary label={def.title ?? id} resetKey={def}>
                    <Plot config={def.formData?.plot} />
                </CustomUIErrorBoundary>
            );
        }
        if (def.schema) {
            return (
                <CustomUIErrorBoundary label={def.title ?? id} resetKey={def}>
                    <BlueprintForm
                        key={def.formKey}
                        schema={def.schema}
                        uiSchema={def.uiSchema}
                        formData={def.formData}
                        validator={ajv8Validator}
                        onChange={(e: IChangeEvent, fieldId?: string) => {
                            CustomUIStore.Instance.update(id, e.formData);
                            // The form gives no field when it only fills in the defaults
                            if (fieldId !== undefined) {
                                this.callHandler("onChange", e.formData);
                            }
                        }}
                        onSubmit={(e: IChangeEvent) => this.callHandler("onSubmit", e.formData)}
                    />
                </CustomUIErrorBoundary>
            );
        }
        return (
            <CustomUIErrorBoundary label={def.title ?? id} resetKey={def}>
                <div className="custom-ui-imperative" ref={this.containerRef} />
            </CustomUIErrorBoundary>
        );
    }
}
