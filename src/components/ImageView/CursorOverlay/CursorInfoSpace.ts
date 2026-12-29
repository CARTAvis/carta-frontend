import {action, makeObservable, observable} from "mobx";

import {AppStore} from "stores";

/** The space that the cursor information takes at the top of an image panel or of a channel map. The beam and the scale bar at a top corner stay below it. */
export class CursorInfoSpace {
    @observable private height: number = 0;
    private width: number = 0;

    constructor() {
        makeObservable(this);
    }

    /**
     * Sets the size of the cursor information, which is 0 by 0 when there is none. Its text gets more and fewer lines as the cursor moves.
     * So the space stays as high as it was as long as the width is the same. Otherwise, the overlays would jump.
     */
    @action setSize = (width: number, height: number) => {
        this.height = height && width === this.width ? Math.max(height, this.height) : height;
        this.width = width;
    };

    /**
     * Returns the part of the space in a panel whose top is `offset` pixels below the top of the cursor information.
     * It is 0 during an export, because a picture has no cursor information.
     */
    inPanel(offset: number = 0): number {
        return AppStore.Instance.isExportingImage ? 0 : Math.max(0, this.height - offset);
    }
}
