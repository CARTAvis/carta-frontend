import {SHAPE_CORNERS} from "components/Shared/LinePlot/PlotContainer/PlotContainerComponent";
import {PointShape} from "enums";

/** A point as the plot draws it */
export const PointShapeIcon = ({shape, color}: {shape: PointShape; color: string}) => (
    <svg className="point-shape-icon" width={12} height={12} viewBox="-6 -6 12 12" fill={color} aria-hidden={true}>
        {shape === PointShape.Circle ? <circle r={3.8} /> : <polygon points={SHAPE_CORNERS[shape].map(([x, y]) => `${3.6 * x},${3.6 * y}`).join(" ")} />}
    </svg>
);
