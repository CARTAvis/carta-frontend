import * as React from "react";
import {Clipboard} from "@blueprintjs/table";

import {copyToClipboard} from "utilities/export/export";
import {connectPopoutWindow} from "utilities/popout/popout";

import {forwardPopoutKeyboardEvents, forwardPopoutPointingEvents} from "./PopoutEventForwarder";

// A Blueprint table copies with the clipboard of the main window, which refuses while a popout window has the focus.
Clipboard.copyString = async (value: string) => {
    if (!(await copyToClipboard(value))) {
        throw new Error("The clipboard is not available");
    }
};
Clipboard.copyCells = (cells: string[][]) => Clipboard.copyString(cells.map(row => row.join("\t")).join("\n"));

function connect(popoutWindow: Window): () => void {
    const stopKeyboardEvents = forwardPopoutKeyboardEvents(popoutWindow);
    const stopPointingEvents = forwardPopoutPointingEvents(popoutWindow);
    return () => {
        stopKeyboardEvents();
        stopPointingEvents();
    };
}

/** Connects the events of a popout window to the main window while a widget is shown in it. */
export const PopoutConnection = ({popoutWindow, onConnected}: {popoutWindow: Window; onConnected?: () => void}) => {
    React.useEffect(() => {
        const disconnect = connectPopoutWindow(popoutWindow, connect);
        onConnected?.();
        return disconnect;
        // `onConnected` is for a new window only, and is another function in each render.
    }, [popoutWindow]);
    return null;
};
