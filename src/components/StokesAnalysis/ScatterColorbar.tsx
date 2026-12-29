import type * as React from "react";
import {Colors} from "@blueprintjs/core";

interface ScatterColorbarProps {
    min: number;
    max: number;
    /** Whether the first color of the colormap is that of the highest value */
    isReversed: boolean;
    label: string;
    isDarkMode?: boolean;
    getColor: (percentage: number) => string;
}

const NUM_STOPS = 64;

/** Returns four to seven round values between the limits. */
function ticksOf(min: number, max: number): {value: number; text: string}[] {
    const rough = (max - min) / 5;
    const power = Math.pow(10, Math.floor(Math.log10(rough)));
    const step = [1, 2, 5, 10].map(factor => factor * power).find(value => value >= rough) ?? rough;
    const digits = Math.max(0, -Math.floor(Math.log10(step)));
    const first = Math.ceil(min / step);
    return Array.from({length: Math.floor(max / step) - first + 1}, (_, i) => ({value: (first + i) * step, text: ((first + i) * step).toFixed(digits)}));
}

/** The colorbar of the scatter plot. It says which channel a color is. */
export const ScatterColorbar: React.FC<ScatterColorbarProps> = ({min, max, isReversed, label, isDarkMode, getColor}) => {
    if (!(max > min)) {
        return null;
    }
    const stops = Array.from({length: NUM_STOPS + 1}, (_, i) => `${getColor(isReversed ? 1 - i / NUM_STOPS : i / NUM_STOPS)} ${(100 * i) / NUM_STOPS}%`);
    const color = isDarkMode ? Colors.LIGHT_GRAY4 : Colors.GRAY1;
    return (
        <div className="scatter-colorbar" style={{color}} data-testid="stokes-scatter-colorbar">
            <div className="scatter-colorbar-bar" style={{background: `linear-gradient(to top, ${stops.join(", ")})`}}>
                {ticksOf(min, max).map(({value, text}) => (
                    <span key={text} style={{bottom: `${(100 * (value - min)) / (max - min)}%`}}>
                        {text}
                    </span>
                ))}
            </div>
            <div className="scatter-colorbar-label">{label}</div>
        </div>
    );
};
