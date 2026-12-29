import {type CARTA} from "carta-protobuf";
import {isEqual} from "lodash";
import {action, computed, makeObservable, observable} from "mobx";

import {DialogId} from "enums";
import {type Point2D} from "models";
import type {AppStore} from "stores/AppStore/AppStore";
import {DialogStore} from "stores/DialogStore/DialogStore";
import {type FrameStore} from "stores/Frame";

import {type AxisPreset, type AxisRole, type AxisUse, hasOtherUses, hasUnusualAxes, presetsOf, selectionOfUses, usesOfSelection, withRole} from "./axisSelection";

/** The file whose axes the dialog shows, and what its button does */
export interface AxesDialogTarget {
    filename: string;
    description: CARTA.ImageDescription.$Properties;
    /** "Load" closes the open images, and "Append" keeps them. */
    actionText: "Load" | "Append";
    /** The pixel under the cursor of an open image, for its shown axes if they get fixed */
    cursor?: Point2D;
    open: (axes: CARTA.ImageAxesSelection.$Properties) => Promise<unknown>;
}

/** The dialog that chooses what the axes of a file are used for. */
export class AxesDialogStore {
    @observable.ref target: AxesDialogTarget | undefined = undefined;
    @observable.ref uses: AxisUse[] = [];

    constructor(private readonly appStore: AppStore) {
        makeObservable(this);
    }

    /** What the dialog shows for the file that is selected in the file browser. Undefined for several files, and for one with only the usual axes. */
    @computed get selectedFile(): AxesDialogTarget | undefined {
        const {fileBrowserStore, frames} = this.appStore;
        const {selectedFile, selectedFiles, selectedHDU, fileInfoExtended, fileList, isComplexImage, isLoadingInfo, isAppendingFrame} = fileBrowserStore;
        const description = fileInfoExtended?.description;
        const directory = fileList?.directory;
        const filename = selectedFile?.name;
        if (!filename || directory == null || isLoadingInfo || isComplexImage || selectedFiles.length > 1 || !description?.selectedAxes || !hasUnusualAxes(description.axes ?? [])) {
            return undefined;
        }
        const isAppending = isAppendingFrame && frames.length > 0;
        return {
            filename,
            description,
            actionText: isAppending ? "Append" : "Load",
            open: async axes => {
                await (isAppending ? this.appStore.appendFile(directory, filename, selectedHDU ?? "", false, true, true, axes) : this.appStore.openFile(directory, filename, selectedHDU ?? "", false, true, axes));
                fileBrowserStore.saveStartingDirectory();
            }
        };
    }

    /** Whether the file of an open image can be opened again with other axes. */
    canShowImage({frameInfo, stokesFiles}: FrameStore): boolean {
        const description = frameInfo.fileInfoExtended.description;
        return !!description?.selectedAxes && !frameInfo.generated && !frameInfo.preview && !stokesFiles?.length && hasOtherUses(description.axes ?? []);
    }

    /** Shows the axes of an open image, at the places that it has now. The image stays open beside the new one. */
    showImage({frameInfo, axisPlaces, filename, cursorInfo}: FrameStore) {
        const {directory, openedFilename, fileInfo, hdu, fileInfoExtended} = frameInfo;
        const description = fileInfoExtended.description!;
        this.show({
            filename,
            description: {...description, selectedAxes: axisPlaces.selection ?? description.selectedAxes},
            actionText: "Append",
            cursor: cursorInfo?.posImageSpace,
            open: async axes => {
                await this.appStore.appendFile(directory, openedFilename ?? fileInfo.name, hdu, frameInfo.lelExpr, true, false, axes);
            }
        });
    }

    @action show(target: AxesDialogTarget) {
        this.target = target;
        this.uses = usesOfSelection(this.axes, target.description.selectedAxes);
        const {cursor} = target;
        if (cursor) {
            this.uses.forEach(({role}, axis) => (role === "x" || role === "y") && this.setIndex(axis, Math.round(cursor[role])));
        }
        DialogStore.Instance.showDialog(DialogId.Axes);
    }

    @computed get axes(): CARTA.ImageAxis.$Properties[] {
        return this.target?.description.axes ?? [];
    }

    @computed get presets(): AxisPreset[] {
        return presetsOf(this.axes);
    }

    /** The preset with the uses that are chosen now. The places on the fixed axes do not matter. */
    @computed get activePreset(): AxisPreset | undefined {
        const roles = this.uses.map(({role}) => role);
        return this.presets.find(({uses}) =>
            isEqual(
                uses.map(({role}) => role),
                roles
            )
        );
    }

    @action applyPreset({uses}: AxisPreset) {
        this.uses = uses.map(({role}, i) => ({role, index: this.uses[i].index}));
    }

    @action setRole(axis: number, role: AxisRole) {
        this.uses = withRole(this.axes, this.uses, axis, role);
    }

    @action setIndex(axis: number, index: number) {
        const length = this.axes[axis]?.length ?? 0;
        if (Number.isInteger(index) && index >= 0 && index < length) {
            this.uses = this.uses.map((use, i) => (i === axis ? {...use, index} : use));
        }
    }

    /** Opens the file with the chosen axes, and closes the dialog. An error is shown by the function that opens the file. */
    async open() {
        const {target} = this;
        DialogStore.Instance.hideDialog(DialogId.Axes);
        try {
            await target?.open(selectionOfUses(this.axes, this.uses));
        } catch (error) {
            console.error(error);
        }
    }
}
