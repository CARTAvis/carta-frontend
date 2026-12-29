import {isEqual} from "lodash";
import {runInAction} from "mobx";

import {type WorkspaceChannelMap, type WorkspaceChannelMapLabels} from "models";
import {COLOR, FONT, isValidSetting, type SettingRule, SWITCH} from "utilities/settings/settingRules";

import {ChannelMapStore} from "./ChannelMapStore";

/** What a workspace that leaves out a setting of the channel map has. It is a function, because the store is not ready yet when this file is loaded. */
function getDefaults() {
    return {
        enabled: false,
        columns: 2,
        rows: 2,
        channelStep: 1,
        labels: {channel: false, frequency: false, velocity: false, frequencyUnit: true, velocityUnit: true, font: 0, fontSize: 12, customColor: false, color: ChannelMapStore.DEFAULT_LABEL_COLOR}
    } satisfies WorkspaceChannelMap;
}

const LABEL_RULES: Readonly<Record<keyof WorkspaceChannelMapLabels, SettingRule>> = {
    channel: SWITCH,
    frequency: SWITCH,
    velocity: SWITCH,
    frequencyUnit: SWITCH,
    velocityUnit: SWITCH,
    font: FONT,
    // A script can set a size outside the limits of the control.
    fontSize: {kind: "number", min: 0, isMinExcluded: true},
    customColor: SWITCH,
    color: COLOR
};

/**
 * Returns the state of the channel map for a workspace, or undefined while the map is off and has its defaults.
 * The first channel is only saved while the map is shown. Otherwise it only follows the channel of the image.
 */
export function captureChannelMap(map: ChannelMapStore): WorkspaceChannelMap | undefined {
    const config = {
        enabled: map.isChannelMapEnabled,
        columns: map.numColumns,
        rows: map.numRows,
        channelStep: map.channelStep,
        labels: {
            channel: map.shouldShowChannelString,
            frequency: map.shouldShowFrequencyString,
            velocity: map.shouldShowVelocityString,
            frequencyUnit: map.shouldShowFrequencyStringUnit,
            velocityUnit: map.shouldShowVelocityStringUnit,
            font: map.font,
            fontSize: map.fontSize,
            customColor: map.hasCustomColor,
            color: map.color
        }
    };
    return isEqual(config, getDefaults()) ? undefined : {...config, ...(config.enabled ? {startChannel: map.startChannel} : {})};
}

/**
 * Sets the channel map as a workspace saved it. A setting that is missing or not valid gets its default. The map is only shown when there
 * is an image. That can have fewer channels than the one of the workspace, such as after the user chose another file. Then the map
 * gets the nearest first channel and step.
 *
 * @returns what is not as it was saved, for the report of the restore.
 */
export function restoreChannelMap(map: ChannelMapStore, saved: WorkspaceChannelMap | undefined): string[] {
    const problems: string[] = [];
    const defaults = getDefaults();
    const grid: SettingRule = {kind: "number", min: 1, max: ChannelMapStore.MAX_GRID_SIZE, isWhole: true};
    const valueOf = <T>(rule: SettingRule, value: T | undefined, defaultValue: T): T => (isValidSetting(rule, value) ? (value as T) : defaultValue);
    const savedLabels = saved?.labels;
    const labels = Object.fromEntries(
        (Object.keys(LABEL_RULES) as (keyof WorkspaceChannelMapLabels)[]).map(key => [key, valueOf<unknown>(LABEL_RULES[key], savedLabels?.[key], defaults.labels[key])])
    ) as unknown as Required<WorkspaceChannelMapLabels>;
    runInAction(() => {
        map.setNumColumns(valueOf(grid, saved?.columns, defaults.columns));
        map.setNumRows(valueOf(grid, saved?.rows, defaults.rows));
        const step = valueOf({kind: "number", min: 1, isWhole: true}, saved?.channelStep, defaults.channelStep);
        const nearestStep = Math.min(step, map.maxChannelStep);
        map.setChannelStep(nearestStep);
        map.setShowChannelString(labels.channel);
        map.setShowFrequencyString(labels.frequency);
        map.setShowVelocityString(labels.velocity);
        map.setShowFrequencyStringUnit(labels.frequencyUnit);
        map.setShowVelocityStringUnit(labels.velocityUnit);
        map.setFont(labels.font);
        map.setFontSize(labels.fontSize);
        map.setCustomColor(labels.customColor);
        map.setColor(labels.color);
        if (saved?.enabled === true && map.displayedFrame) {
            const {filename} = map.displayedFrame;
            if (nearestStep !== step) {
                problems.push(`The channel map of ${filename} cannot have a step of ${step} channels, so it has a step of ${nearestStep}`);
            }
            const channel = valueOf({kind: "number", min: 0, isWhole: true}, saved.startChannel, map.startChannel);
            const nearestChannel = Math.min(channel, map.totalChannelNum - 1);
            if (nearestChannel !== channel) {
                problems.push(`${filename} has no channel ${channel}, so the channel map starts at channel ${nearestChannel}`);
            }
            map.setStartChannel(nearestChannel);
            map.setChannelMapEnabled(true);
        }
    });
    return problems;
}
