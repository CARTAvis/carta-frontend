import * as React from "react";
import {Button, ButtonGroup, Classes, H6, Radio, RadioGroup} from "@blueprintjs/core";
import {observer} from "mobx-react";

import {VectorGraphicFormat} from "enums";
import {AppStore} from "stores";

export const ExportImageMenuComponent = observer(() => {
    const [imageRatio, setImageRatio] = React.useState(1);
    const appStore = AppStore.Instance;
    const vectorGraphicFormat = appStore.preferenceStore.vectorGraphicFormat;

    return (
        <React.Fragment>
            <H6 style={{padding: "2px 0 0 2px"}}> Resolution </H6>
            <RadioGroup selectedValue={String(imageRatio)} onChange={event => setImageRatio(Number(event.currentTarget.value))} style={{paddingLeft: "4px"}}>
                <Radio label="100%" value="1" />
                <Radio label="200%" value="2" />
                <Radio label="400%" value="4" />
            </RadioGroup>
            {/* An export closes the menu, as a menu item would. Choosing a resolution keeps it open. */}
            <ButtonGroup fill={true} vertical={true}>
                <Button text="PNG" className={Classes.POPOVER_DISMISS} disabled={appStore.isExportingImage} onClick={() => appStore.exportImage(imageRatio).catch(console.error)} />
                {vectorGraphicFormat === VectorGraphicFormat.SVG ? (
                    <Button text="SVG" className={Classes.POPOVER_DISMISS} disabled={appStore.isExportingImage} onClick={() => appStore.exportSvgImage(imageRatio).catch(console.error)} />
                ) : (
                    <Button text="PDF" className={Classes.POPOVER_DISMISS} disabled={appStore.isExportingImage} onClick={() => appStore.exportPdfImage(imageRatio).catch(console.error)} />
                )}
            </ButtonGroup>
        </React.Fragment>
    );
});
