import * as React from "react";
import {observer} from "mobx-react";

import {HelpType} from "enums";
import {type DefaultWidgetConfig, type WidgetProps} from "stores";
import {fromCustomUIHostId} from "stores/CustomUI/CustomUIStore";

import {CustomUIContent} from "./CustomUIContent";

import "./CustomWidgetComponent.scss";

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
            <div className="custom-widget">
                <CustomUIContent id={fromCustomUIHostId(this.props.id)} />
            </div>
        );
    }
}
