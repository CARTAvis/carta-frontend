import * as React from "react";
import {AnchorButton, Button, ButtonGroup, Classes, type DialogProps, HTMLSelect, HTMLTable, Intent} from "@blueprintjs/core";
import classNames from "classnames";
import {observer} from "mobx-react";

import {DraggableDialogComponent} from "components/Dialogs";
import {SafeNumericInput} from "components/Shared";
import {DialogId, HelpType} from "enums";
import {AppStore} from "stores";
import {axisLabelOf, type AxisRole, canHaveRole, describeUses, ROLE_LABELS, valueAtPlace} from "stores/AxesDialogStore/axisSelection";

import "./AxesDialogComponent.scss";

const ROLES = Object.keys(ROLE_LABELS) as AxisRole[];

/** Chooses which axes of a file are shown, which one is stepped through, and the places on the others. */
@observer
export class AxesDialogComponent extends React.Component {
    private renderRow = (axisIndex: number) => {
        const {axesDialog} = AppStore.Instance;
        const {axes, uses} = axesDialog;
        const axis = axes[axisIndex];
        const {role, index} = uses[axisIndex];
        const length = axis.length ?? 0;
        const name = axisLabelOf(axes, axisIndex);
        const hasPlace = role === "fixed" && length > 1;
        const options = ROLES.filter(option => option === role || option !== "polarization" || canHaveRole(axes, uses, axisIndex, option)).map(option => ({
            value: option,
            label: ROLE_LABELS[option],
            disabled: !canHaveRole(axes, uses, axisIndex, option)
        }));
        return (
            <tr key={axisIndex} className={classNames({"single-place": length <= 1})} data-testid={`axes-dialog-row-${axisIndex}`}>
                <td>{name}</td>
                <td className="axis-length">{length}</td>
                <td>
                    <HTMLSelect value={role} options={options} disabled={length <= 1} onChange={ev => axesDialog.setRole(axisIndex, ev.currentTarget.value as AxisRole)} aria-label={`Use of ${name}`} />
                </td>
                <td>
                    {hasPlace && (
                        <div className="axis-place">
                            <SafeNumericInput value={index} min={0} max={length - 1} stepSize={1} intOnly={true} onValueChange={value => axesDialog.setIndex(axisIndex, value)} aria-label={`Index of ${name}`} />
                            <span>{valueAtPlace(axis, index)}</span>
                        </div>
                    )}
                </td>
            </tr>
        );
    };

    render() {
        const {axesDialog, dialogStore, isDarkTheme, isFileLoading} = AppStore.Instance;
        const {target, axes, uses, presets, activePreset} = axesDialog;
        const dialogProps: DialogProps = {
            icon: "layout-grid",
            className: classNames("axes-dialog", {[Classes.DARK]: isDarkTheme}),
            backdropClassName: "minimal-dialog-backdrop",
            canOutsideClickClose: false,
            lazy: true,
            isOpen: dialogStore.dialogVisible.get(DialogId.Axes) ?? false,
            title: `Axes of ${target?.filename ?? ""}`
        };

        return (
            <DraggableDialogComponent dialogProps={dialogProps} helpType={HelpType.AXES} minWidth={460} minHeight={360} defaultWidth={640} defaultHeight={520} isResizingEnabled={true} dialogId={DialogId.Axes}>
                <div className={Classes.DIALOG_BODY}>
                    <ButtonGroup className="axes-presets">
                        {presets.map(preset => (
                            <Button key={preset.label} text={preset.label} active={preset === activePreset} onClick={() => axesDialog.applyPreset(preset)} />
                        ))}
                    </ButtonGroup>
                    <div className="axes-table-container">
                        <HTMLTable compact={true} className="axes-table">
                            <thead>
                                <tr>
                                    <th>Axis</th>
                                    <th className="axis-length">Length</th>
                                    <th>Use</th>
                                    <th>Index (from 0)</th>
                                </tr>
                            </thead>
                            <tbody>{axes.map((_, i) => this.renderRow(i))}</tbody>
                        </HTMLTable>
                    </div>
                    <p className="axes-summary" data-testid="axes-dialog-summary">
                        {axes.length > 1 && describeUses(axes, uses)}
                    </p>
                </div>
                <div className={Classes.DIALOG_FOOTER}>
                    <div className={Classes.DIALOG_FOOTER_ACTIONS}>
                        <AnchorButton intent={Intent.PRIMARY} disabled={isFileLoading} text={target?.actionText} onClick={() => axesDialog.open()} data-testid="axes-dialog-open-button" />
                    </div>
                </div>
            </DraggableDialogComponent>
        );
    }
}
