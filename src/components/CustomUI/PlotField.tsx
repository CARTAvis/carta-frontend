import * as React from "react";
import {Chart as ChartComponent} from "react-chartjs-2";
import type {FieldProps} from "@rjsf/utils";
import {
    ArcElement,
    BarController,
    BarElement,
    BubbleController,
    CategoryScale,
    Chart,
    type ChartConfiguration,
    DoughnutController,
    Filler,
    Legend,
    LinearScale,
    LineController,
    LineElement,
    LogarithmicScale,
    PieController,
    PointElement,
    PolarAreaController,
    RadarController,
    RadialLinearScale,
    ScatterController,
    SubTitle,
    Title,
    Tooltip
} from "chart.js";

Chart.register(
    ArcElement,
    BarController,
    BarElement,
    BubbleController,
    CategoryScale,
    DoughnutController,
    Legend,
    LinearScale,
    LineController,
    LineElement,
    LogarithmicScale,
    PieController,
    PointElement,
    PolarAreaController,
    RadarController,
    RadialLinearScale,
    ScatterController
);

// Registering these would switch them on in every CARTA plot, so each custom plot gets them directly
// Chart.js calls the tooltip's default box size functions only for a registered plugin, so give it numbers
const INLINE_TOOLTIP = {...Tooltip, defaults: {...Tooltip.defaults, boxWidth: 12, boxHeight: 12}};
const PLOT_PLUGINS = [Filler, SubTitle, Title, INLINE_TOOLTIP];

/** The form field that draws a plot */
export const PlotField = (props: FieldProps) => <Plot config={props.formData} />;

/** Draws a Chart.js configuration (`type`, `data`, `options`, `plugins`). */
export function Plot({config}: {config?: Partial<ChartConfiguration>}) {
    const {type, data, options, plugins} = config ?? {};
    const chartRef = React.useRef<Chart>(null);

    // The wrapper only adds settings to the chart, so take away those that the new configuration leaves out
    React.useEffect(() => {
        const chart = chartRef.current;
        if (!chart) {
            return;
        }
        // The wrapper leaves the plugins as they were
        chart.config.plugins?.splice(0, Infinity, ...PLOT_PLUGINS, ...(plugins ?? []));
        chart.options = {maintainAspectRatio: false, ...options};
        chart.data.datasets.forEach((dataset, index) => {
            const removedKeys = Object.keys(dataset).filter(key => !(key in (data?.datasets[index] ?? {})));
            removedKeys.forEach(key => delete dataset[key]);
        });
        chart.update();
    }, [data, options, plugins]);

    return (
        // Chart.js draws dark text and grid lines by default, so keep a light background in both themes
        <div className="custom-ui-plot" style={{position: "relative", width: "100%", height: "var(--custom-plot-height, 300px)", minHeight: 200, background: "white"}}>
            <ChartComponent
                // Chart.js initialises plugins only when it makes a chart, so a plugin with a new ID needs a new chart
                key={plugins?.map(plugin => plugin.id).join()}
                ref={chartRef}
                type={type ?? "scatter"}
                data={data ?? {datasets: []}}
                options={{maintainAspectRatio: false, ...options}}
                plugins={[...PLOT_PLUGINS, ...(plugins ?? [])]}
            />
        </div>
    );
}
