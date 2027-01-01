import type * as React from "react";
import {AnchorButton, Button, Classes, FormGroup, HTMLSelect, InputGroup, Intent, Position, Tooltip} from "@blueprintjs/core";
import {observer} from "mobx-react";

import {ImageSelect} from "components/Shared/ImageSelect/ImageSelect";
import {FormatIntensityUnit} from "models";
import {AppStore} from "stores";

const LIMIT_HINT = "Included in the range. Leave it empty for no limit.";

/** The Mask tab: hides pixels of an image by their value. */
export const ImageMaskPanelComponent = observer(() => {
    const appStore = AppStore.Instance;
    const {maskEditor} = appStore;
    const {frame, stokes, mask, problem} = maskEditor;
    if (!frame) {
        return null;
    }
    if (frame.isPreview) {
        return (
            <div className="panel-container">
                <p className={Classes.TEXT_MUTED}>A preview cannot have a mask. Set the mask of the image that it is made from.</p>
            </div>
        );
    }
    const unit = FormatIntensityUnit(frame.unitOf({stokes}) ?? "");
    const polarizations = frame.polarizationInfo;
    const hasLimit = !!(maskEditor.min.trim() || maskEditor.max.trim());
    const applyOnEnter = (ev: React.KeyboardEvent) => ev.key === "Enter" && maskEditor.apply();

    return (
        <div className="panel-container image-mask-panel">
            <FormGroup inline={true} label="Image">
                <ImageSelect options={appStore.frameNames} value={frame.frameInfo.fileId} onChange={ev => maskEditor.selectImage(parseInt(ev.currentTarget.value))} data-testid="image-mask-image" />
            </FormGroup>
            {polarizations.length > 1 && (
                <FormGroup inline={true} label="Polarization">
                    <HTMLSelect
                        options={polarizations.map((label, index) => ({label, value: frame.stokesNumbers[index]}))}
                        value={stokes}
                        onChange={ev => maskEditor.selectStokes(parseInt(ev.currentTarget.value))}
                        data-testid="image-mask-polarization"
                    />
                </FormGroup>
            )}
            <FormGroup inline={true} label="Mask pixels">
                <HTMLSelect
                    options={[
                        {label: "Outside the range", value: "outside"},
                        {label: "Inside the range", value: "inside"}
                    ]}
                    value={maskEditor.isInsideHidden ? "inside" : "outside"}
                    onChange={ev => maskEditor.setInsideHidden(ev.currentTarget.value === "inside")}
                    data-testid="image-mask-hides"
                />
            </FormGroup>
            <FormGroup inline={true} label="Range" labelInfo={unit ? `(${unit})` : undefined} helperText={hasLimit ? problem : undefined} intent={hasLimit && problem ? Intent.DANGER : Intent.NONE}>
                <div className="image-mask-range">
                    <span>From</span>
                    <Tooltip content={LIMIT_HINT} position={Position.BOTTOM}>
                        <InputGroup value={maskEditor.min} placeholder="No limit" onValueChange={maskEditor.setMin} onKeyDown={applyOnEnter} data-testid="image-mask-min" />
                    </Tooltip>
                    <span>To</span>
                    <Tooltip content={LIMIT_HINT} position={Position.BOTTOM}>
                        <InputGroup value={maskEditor.max} placeholder="No limit" onValueChange={maskEditor.setMax} onKeyDown={applyOnEnter} data-testid="image-mask-max" />
                    </Tooltip>
                    <Tooltip
                        content={
                            <span>
                                Use cursor to select the range in the histogram
                                <br />
                                <i>
                                    <small>
                                        Drag in Render Configuration or in a Histogram widget of this image.
                                        <br />
                                        The edge of the plot means no limit.
                                    </small>
                                </i>
                            </span>
                        }
                        position={Position.BOTTOM}
                    >
                        <AnchorButton icon="select" active={maskEditor.isSelecting} onClick={maskEditor.toggleSelecting} data-testid="image-mask-select" />
                    </Tooltip>
                </div>
            </FormGroup>
            <p className={Classes.TEXT_MUTED}>
                Masked pixels count as NaN in the image and in everything that is calculated from it, such as statistics, spectra and moments. The file does not change. Images already made from it do not change either.
            </p>
            <div className="image-mask-buttons">
                <Button text="Remove mask" disabled={!mask || maskEditor.isApplying} onClick={maskEditor.remove} data-testid="image-mask-remove" />
                <Button text="Apply" intent={Intent.PRIMARY} loading={maskEditor.isApplying} disabled={!!problem || !maskEditor.hasChanged} onClick={maskEditor.apply} data-testid="image-mask-apply" />
            </div>
        </div>
    );
});
