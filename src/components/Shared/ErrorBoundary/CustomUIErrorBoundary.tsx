import * as React from "react";

import {LogStore} from "stores/LogStore/LogStore";

interface CustomUIErrorBoundaryProps {
    label?: string;
    /** A new value shows the children again after an error */
    resetKey: unknown;
    children: React.ReactNode;
}

interface CustomUIErrorBoundaryState {
    error: Error | null;
}

export class CustomUIErrorBoundary extends React.Component<CustomUIErrorBoundaryProps, CustomUIErrorBoundaryState> {
    state: CustomUIErrorBoundaryState = {error: null};

    static getDerivedStateFromError(error: Error): CustomUIErrorBoundaryState {
        return {error};
    }

    componentDidCatch(error: Error) {
        const message = `Custom UI "${this.props.label ?? "?"}" failed to render: ${error.message}`;
        console.error(message, error);
        LogStore.Instance.addError(message, ["customUI"]);
    }

    componentDidUpdate(prevProps: CustomUIErrorBoundaryProps) {
        if (this.state.error && prevProps.resetKey !== this.props.resetKey) {
            this.setState({error: null});
        }
    }

    render() {
        if (this.state.error) {
            return <div className="custom-ui-error">Custom UI "{this.props.label ?? "?"}" failed to render.</div>;
        }
        return this.props.children;
    }
}
