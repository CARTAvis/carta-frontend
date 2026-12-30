import type React from "react";
import {Button, Classes, Icon, MenuItem, PopoverPosition} from "@blueprintjs/core";
import {type ItemRendererProps, Select} from "@blueprintjs/select";
import {CARTA} from "carta-protobuf";
import {observer} from "mobx-react";

import {AppStore} from "stores";
import {crosshairLines, DEFAULT_CROSSHAIR_GAP, hasCrosshairCorner} from "utilities/region/pointShapes";

/** The crosshairs with two lines have one item. The corner is a setting of its own. */
const SHAPES = Object.values(CARTA.PointAnnotationShape).filter(shape => !hasCrosshairCorner(shape as CARTA.PointAnnotationShape) || shape === CARTA.PointAnnotationShape.CROSSHAIR_UPPER_RIGHT);

const TITLES = new Map([
    [CARTA.PointAnnotationShape.CROSSHAIR, "Crosshair"],
    [CARTA.PointAnnotationShape.CROSSHAIR_UPPER_RIGHT, "Crosshair (two lines)"]
]);

export const PointShapeSelectComponent = observer((props: {handleChange: (pointShape: CARTA.PointAnnotationShape) => void; pointShape: CARTA.PointAnnotationShape; "data-testid"?: string}) => {
    const appStore = AppStore.Instance;
    const preference = appStore.preferenceStore;

    const iconWrapper = (path: React.ReactNode, color: string, shouldFill: boolean, strokeWidth = 2, viewboxDefault = 16) => {
        let fillColor = color;
        if (!shouldFill) {
            fillColor = "none";
        }
        return (
            <span className={Classes.ICON}>
                <svg data-icon="triangle-up-open" width="16" height="16" viewBox={`0 0 ${viewboxDefault} ${viewboxDefault}`} style={{stroke: color, fill: fillColor, strokeWidth: strokeWidth}}>
                    {path}
                </svg>
            </span>
        );
    };

    const renderShapePopOver = (shape: CARTA.PointAnnotationShape, itemProps: ItemRendererProps) => {
        const shapeItem = getPointShape(shape);
        return (
            <MenuItem
                data-testid={props["data-testid"] ? `${props["data-testid"]}-option-${shape}` : undefined}
                icon={shapeItem}
                text={TITLES.get(shape) ?? ""}
                key={shape}
                onClick={itemProps.handleClick}
                active={itemProps.modifiers.active}
            />
        );
    };

    const getPointShape = (shape: CARTA.PointAnnotationShape) => {
        const square = <path d="M 2 2 L 14 2 L 14 14 L 2 14 Z" />;
        const rhomb = <path d="M 8 14 L 14 8 L 8 2 L 2 8 Z" />;
        const color = preference.annotationColor;
        switch (shape) {
            case CARTA.PointAnnotationShape.SQUARE:
                return iconWrapper(square, color, true);
            case CARTA.PointAnnotationShape.BOX:
                return <Icon icon="square" color={color} />;
            case CARTA.PointAnnotationShape.CIRCLE:
                return <Icon icon="full-circle" color={color} />;
            case CARTA.PointAnnotationShape.CIRCLE_LINED:
                return <Icon icon="circle" color={color} />;
            case CARTA.PointAnnotationShape.DIAMOND:
                return iconWrapper(rhomb, color, true);
            case CARTA.PointAnnotationShape.DIAMOND_LINED:
                return iconWrapper(rhomb, color, false);
            case CARTA.PointAnnotationShape.CROSS:
                return <Icon icon="plus" color={color} />;
            case CARTA.PointAnnotationShape.X:
                return <Icon icon="cross" color={color} />;
            default: {
                const lines = crosshairLines(shape, 16, DEFAULT_CROSSHAIR_GAP).map(({start, end}) => `M ${8 + start.x} ${8 + start.y} L ${8 + end.x} ${8 + end.y}`);
                return lines.length ? iconWrapper(<path d={lines.join(" ")} />, color, false) : <Icon icon="square" color={color} />;
            }
        }
    };

    return (
        <Select
            className={Classes.FILL}
            filterable={false}
            items={SHAPES}
            activeItem={preference.pointAnnotationShape}
            onItemSelect={item => props.handleChange(item as CARTA.PointAnnotationShape)}
            itemRenderer={renderShapePopOver}
            popoverProps={{popoverClassName: "catalog-select", minimal: true, position: PopoverPosition.AUTO_END}}
        >
            <Button data-testid={props["data-testid"]} icon={getPointShape(props.pointShape)} endIcon="double-caret-vertical" />
        </Select>
    );
});
