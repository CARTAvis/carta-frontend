/** Makes an element as wide as the next whole pixel. */
function roundUpWidth(element: HTMLElement | null) {
    if (element) {
        element.style.width = `${Math.ceil(element.getBoundingClientRect().width)}px`;
    }
}

/**
 * A text that is a whole number of pixels wide. The icons after a text of another width stand between two pixels, and the browser
 * blurs them, or not, from one time to the next.
 */
export const WholePixelText = ({text}: {text: string | undefined}) => {
    // The key makes a new element for another text, so that it is measured again.
    return (
        <span key={text} ref={roundUpWidth} style={{display: "inline-block"}}>
            {text}
        </span>
    );
};
