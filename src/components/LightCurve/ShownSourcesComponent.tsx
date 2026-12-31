import {Button, Menu, MenuItem, PopoverNext} from "@blueprintjs/core";
import {observer} from "mobx-react";

import {PointShapeIcon} from "components/Shared/LinePlot/PointShapeIcon";
import {PointShape} from "enums";
import type {LightCurveWidgetStore} from "stores/Widgets";
import {getColorForTheme} from "utilities";

/** Chooses the sources whose curves are shown. At least one of them stays. */
export const ShownSourcesComponent = observer(({widgetStore}: {widgetStore: LightCurveWidgetStore}) => {
    const {photometry, curves} = widgetStore;
    const {sources} = photometry;
    const text = curves.length === 1 ? curves[0].name : curves.length === sources.length ? `All ${sources.length}` : `${curves.length} of ${sources.length}`;
    const menu = (
        <Menu className="light-curve-sources-menu">
            {sources.map(source => {
                const isShown = widgetStore.isShown(source);
                return (
                    <MenuItem
                        key={source.id}
                        roleStructure="listoption"
                        selected={isShown}
                        disabled={isShown && curves.length === 1}
                        shouldDismissPopover={false}
                        text={
                            <>
                                <PointShapeIcon shape={PointShape.Circle} color={getColorForTheme(source.color)} /> {source.name}
                            </>
                        }
                        onClick={() => widgetStore.toggleSource(source)}
                    />
                );
            })}
        </Menu>
    );
    return (
        <PopoverNext content={menu} placement="bottom-start" animation="minimal" arrow={false}>
            <Button className="light-curve-sources" alignText="start" endIcon="double-caret-vertical" text={text} title={text} ellipsizeText={true} data-testid="light-curve-sources" />
        </PopoverNext>
    );
});
