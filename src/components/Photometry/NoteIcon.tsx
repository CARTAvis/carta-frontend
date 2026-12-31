import {Icon, Tooltip} from "@blueprintjs/core";

import {noteOf, type PhotometrySample} from "stores/Photometry/measurement";

/** A warning sign beside a value that the user should not trust, or in place of one that is missing */
export const NoteIcon = ({sample}: {sample: PhotometrySample}) => {
    const note = noteOf(sample);
    return note ? (
        <Tooltip content={<div className="photometry-note">{note}</div>}>
            <Icon icon="warning-sign" intent="warning" size={12} />
        </Tooltip>
    ) : null;
};
