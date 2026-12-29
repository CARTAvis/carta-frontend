import * as React from "react";
import {observer} from "mobx-react";

import {HelpType} from "enums";
import {type DefaultWidgetConfig, type WidgetProps} from "stores";
import {fromCustomUIHostId} from "stores/CustomUI/CustomUIStore";

import {CustomUIContent} from "./CustomUIContent";

@observer
export class CustomWidgetComponent extends React.Component<WidgetProps> {
    public static get WidgetConfig(): DefaultWidgetConfig {
        return {
            id: "custom",
            type: "custom",
            minWidth: 200,
            minHeight: 150,
            defaultWidth: 400,
            defaultHeight: 300,
            title: "Custom",
            isCloseable: true,
            helpType: HelpType.PLACEHOLDER
        };
    }

    render() {
        return (
            // A plot fills the widget, less the margin that the form puts under a field
            <div className="custom-widget" style={{width: "100%", height: "100%", overflow: "auto", containerType: "size", "--custom-plot-height": "calc(100cqh - 30px)"} as React.CSSProperties}>
                <CustomUIContent id={fromCustomUIHostId(this.props.id)} />
            </div>
        );
    }
}
