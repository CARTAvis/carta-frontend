import {type TextAnnotationStore} from "stores/Frame";

/** Room around a text, in CSS pixels, for the parts of a letter that are outside its box. */
const PADDING = 2;

/** The box of a text annotation, in the pixels of the screen. It does not change with the zoom. */
export interface TextBox {
    width: number;
    height: number;
    /** Whether the box is too small, so that a part of the text is not drawn. */
    isTextCutOff: boolean;
}

/**
 * Measures the box of a text annotation, as `SimpleShapeRegionComponent` draws it.
 *
 * @param shouldFit - makes the box as large as the text first.
 * @param run - runs the change of the box.
 */
export async function textBoxOf(region: TextAnnotationStore, aspectRatio: number, shouldFit: boolean, run: <T>(change: () => T) => T = change => change()): Promise<TextBox> {
    const {default: konva} = await import("konva");
    const style = {text: region.text, fontSize: region.fontSize, fontFamily: region.font, fontStyle: region.fontStyle};
    if (shouldFit) {
        const text = new konva.Text(style);
        run(() => region.setControlPoint(1, {x: (Math.ceil(text.width() + PADDING) * devicePixelRatio) / aspectRatio, y: Math.ceil(text.height() + PADDING) * devicePixelRatio}, true));
        text.destroy();
    }
    const {x: width, y: height} = region.size;
    // The box breaks the lines at its width, and leaves out the lines that are below it.
    const text = new konva.Text({...style, width: (width / devicePixelRatio) * aspectRatio});
    const isTextCutOff = text.height() > height / devicePixelRatio + 0.5;
    text.destroy();
    return {width, height, isTextCutOff};
}
